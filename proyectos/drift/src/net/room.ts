// Salas online con PeerJS: el host crea la sala (su id de PeerJS sale del código) y es el servidor
// autoritativo; los demás se conectan con el código. Sin servidores propios ni puertos: WebRTC directo.
import Peer, { type DataConnection } from 'peerjs';
import type { OwnedCar, GameMode } from '../types.ts';
import type { GameMsg } from '../game/race.ts';

const PREFIX = 'derrape-v1-';
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const newCode = () => { let s = ''; for (let i = 0; i < 6; i++) s += ALPHA[Math.floor(Math.random() * ALPHA.length)]; return s; };
export const formatCode = (c: string) => c.slice(0, 3) + '-' + c.slice(3);
export const cleanCode = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);

export interface RoomSettings {
  name: string;
  trackId: string;
  reversed: boolean;
  mode: GameMode; // free | battle | tandem | race
  laps: number;
  collisions: boolean;
  maxClass: string; // D..S
  maxPlayers: number;
  password: string;
}
export interface LobbyPlayer { id: string; name: string; car: OwnedCar; ready: boolean; host: boolean; ping: number }

export type LobbyMsg =
  | { t: 'hello'; name: string; car: OwnedCar; password: string }
  | { t: 'denied'; reason: string }
  | { t: 'welcome'; id: string; settings: RoomSettings; players: LobbyPlayer[] }
  | { t: 'players'; players: LobbyPlayer[] }
  | { t: 'settings'; settings: RoomSettings }
  | { t: 'car'; car: OwnedCar }
  | { t: 'ready'; ready: boolean }
  | { t: 'chat'; from: string; text: string; sys?: boolean }
  | { t: 'kick' }
  | { t: 'start'; slots: Record<string, number>; settings: RoomSettings; players: LobbyPlayer[] }
  | { t: 'back' }
  | { t: 'ping'; at: number }
  | { t: 'pings'; p: Record<string, number> }
  | { t: 'pong'; at: number }
  | { t: 'g'; from?: string; m: GameMsg };

function openPeer(id?: string): Promise<Peer> {
  return new Promise((resolve, reject) => {
    const peer = id ? new Peer(id, { debug: 0 }) : new Peer({ debug: 0 });
    let done = false;
    const timer = setTimeout(() => { if (!done) { done = true; peer.destroy(); reject(new Error('timeout')); } }, 12000);
    peer.on('open', () => { if (!done) { done = true; clearTimeout(timer); resolve(peer); } });
    peer.on('error', (e: Error & { type?: string }) => { if (!done) { done = true; clearTimeout(timer); peer.destroy(); reject(e); } });
  });
}

export function friendlyError(e: unknown): string {
  const type = (e as { type?: string })?.type;
  if (type === 'peer-unavailable') return 'No existe una sala con ese código (o el host la cerró).';
  if (type === 'unavailable-id') return 'No se pudo crear la sala. Probá de nuevo.';
  if (type === 'browser-incompatible') return 'Este navegador no permite jugar online.';
  if ((e as Error)?.message === 'timeout' || type === 'network' || type === 'server-error' || type === 'socket-error') return 'No se pudo conectar al servicio online. Revisá tu conexión a internet.';
  return (e as Error)?.message || 'Error de conexión.';
}

/** Conexión con un par: canal confiable ("rel") y canal rápido sin reintentos ("st"). */
class Link {
  rel: DataConnection | null = null;
  st: DataConnection | null = null;
  readonly id: string;
  constructor(id: string) { this.id = id; }
  send(m: LobbyMsg, fast = false) {
    const c = fast && this.st?.open ? this.st : this.rel;
    if (c?.open) c.send(m);
  }
  close() { try { this.rel?.close(); this.st?.close(); } catch { /* ya cerrada */ } }
}

export class Room {
  peer!: Peer;
  code = '';
  myId = '';
  isHost = false;
  settings!: RoomSettings;
  players: LobbyPlayer[] = [];
  private links = new Map<string, Link>();
  private hostLink: Link | null = null;
  onChange: (() => void) | null = null;
  onChat: ((from: string, text: string, sys: boolean) => void) | null = null;
  onStart: ((slots: Record<string, number>) => void) | null = null;
  onBack: (() => void) | null = null;
  onClosed: ((reason: string) => void) | null = null;
  onGame: ((from: string, m: GameMsg) => void) | null = null;
  onLeave: ((id: string) => void) | null = null;
  onPings: (() => void) | null = null;
  private pingTimer = 0;
  private closed = false;

  // ---------- host ----------
  static async host(settings: RoomSettings, name: string, car: OwnedCar): Promise<Room> {
    const r = new Room();
    r.isHost = true;
    r.settings = settings;
    let lastErr: unknown;
    for (let tries = 0; tries < 4; tries++) {
      r.code = newCode();
      try { r.peer = await openPeer(PREFIX + r.code); break; } catch (e) { lastErr = e; if ((e as { type?: string }).type !== 'unavailable-id') throw e; }
    }
    if (!r.peer) throw lastErr;
    r.myId = 'host';
    r.players = [{ id: 'host', name, car, ready: true, host: true, ping: 0 }];
    r.peer.on('connection', conn => r.accept(conn));
    r.peer.on('disconnected', () => { if (!r.closed) r.peer.reconnect(); });
    r.pingTimer = window.setInterval(() => {
      r.broadcast({ t: 'ping', at: performance.now() });
      const p: Record<string, number> = {};
      for (const x of r.players) p[x.id] = x.ping;
      r.broadcast({ t: 'pings', p });
      r.onPings?.();
    }, 2000);
    return r;
  }

  private accept(conn: DataConnection) {
    const id = conn.peer;
    let link = this.links.get(id);
    if (!link) { link = new Link(id); this.links.set(id, link); }
    if (conn.label === 'st') link.st = conn; else link.rel = conn;
    conn.on('data', d => this.hostReceive(id, d as LobbyMsg));
    if (conn.label !== 'st') conn.on('close', () => this.dropPlayer(id, 'salió de la sala'));
  }

  private hostReceive(id: string, m: LobbyMsg) {
    const link = this.links.get(id);
    if (!link) return;
    const p = this.players.find(x => x.id === id);
    if (m.t === 'hello') {
      if (this.settings.password && m.password !== this.settings.password) { link.send({ t: 'denied', reason: 'Contraseña incorrecta.' }); setTimeout(() => link.close(), 300); return; }
      if (this.players.length >= this.settings.maxPlayers) { link.send({ t: 'denied', reason: 'La sala está llena.' }); setTimeout(() => link.close(), 300); return; }
      const name = (m.name || 'Piloto').slice(0, 16);
      this.players.push({ id, name, car: m.car, ready: false, host: false, ping: 0 });
      link.send({ t: 'welcome', id, settings: this.settings, players: this.players });
      this.broadcastPlayers();
      this.sysChat(`${name} entró a la sala.`);
      return;
    }
    if (!p) return;
    switch (m.t) {
      case 'car': p.car = m.car; p.ready = false; this.broadcastPlayers(); break;
      case 'ready': p.ready = m.ready; this.broadcastPlayers(); break;
      case 'chat': this.chat(p.name, m.text.slice(0, 200)); break;
      case 'pong': p.ping = Math.round(performance.now() - m.at); break;
      case 'g':
        // el host recibe la partida y la reenvía a los demás si hace falta (estado de puntaje)
        this.onGame?.(id, m.m);
        if (m.m.t === 'st') this.broadcast({ t: 'g', from: id, m: m.m }, false, id);
        break;
    }
  }

  private dropPlayer(id: string, why: string) {
    const p = this.players.find(x => x.id === id);
    this.links.get(id)?.close();
    this.links.delete(id);
    if (!p) return;
    this.players = this.players.filter(x => x.id !== id);
    this.broadcastPlayers();
    this.sysChat(`${p.name} ${why}.`);
    this.onLeave?.(id);
  }

  kick(id: string) {
    const link = this.links.get(id);
    link?.send({ t: 'kick' });
    setTimeout(() => this.dropPlayer(id, 'fue expulsado'), 200);
  }

  updateSettings(s: RoomSettings) {
    this.settings = s;
    for (const p of this.players) if (!p.host) p.ready = false;
    this.broadcast({ t: 'settings', settings: s });
    this.broadcastPlayers();
  }

  start() {
    const slots: Record<string, number> = {};
    this.players.forEach((p, i) => { slots[p.id] = i; });
    this.broadcast({ t: 'start', slots, settings: this.settings, players: this.players });
    this.onStart?.(slots);
  }
  backToLobby() {
    for (const p of this.players) if (!p.host) p.ready = false;
    this.broadcast({ t: 'back' });
    this.broadcastPlayers();
    this.onBack?.();
  }

  private broadcastPlayers() { this.broadcast({ t: 'players', players: this.players }); this.onChange?.(); }
  private broadcast(m: LobbyMsg, fast = false, except?: string) {
    for (const [id, l] of this.links) if (id !== except && this.players.some(p => p.id === id)) l.send(m, fast);
  }
  private sysChat(text: string) { this.broadcast({ t: 'chat', from: '', text, sys: true }); this.onChat?.('', text, true); }
  private chat(from: string, text: string) { this.broadcast({ t: 'chat', from, text }); this.onChat?.(from, text, false); }

  // ---------- cliente ----------
  static async join(code: string, password: string, name: string, car: OwnedCar): Promise<Room> {
    const r = new Room();
    r.code = cleanCode(code);
    r.peer = await openPeer();
    const hostId = PREFIX + r.code;
    const link = new Link(hostId);
    r.hostLink = link;
    return new Promise((resolve, reject) => {
      let settled = false;
      const fail = (e: unknown) => { if (!settled) { settled = true; r.close(); reject(e); } };
      r.peer.on('error', fail);
      const rel = r.peer.connect(hostId, { label: 'rel', reliable: true, serialization: 'json' });
      const st = r.peer.connect(hostId, { label: 'st', reliable: false, serialization: 'json' });
      link.rel = rel; link.st = st;
      const timer = setTimeout(() => fail(new Error('No se pudo conectar con el host. Revisá el código o probá de nuevo.')), 15000);
      const onData = (d: unknown) => {
        const m = d as LobbyMsg;
        if (m.t === 'welcome' && !settled) {
          settled = true;
          clearTimeout(timer);
          r.myId = m.id; r.settings = m.settings; r.players = m.players;
          resolve(r);
          return;
        }
        if (m.t === 'denied') { clearTimeout(timer); fail(new Error(m.reason)); return; }
        r.clientReceive(m);
      };
      rel.on('data', onData);
      st.on('data', onData);
      rel.on('open', () => link.send({ t: 'hello', name, car, password }));
      rel.on('close', () => { if (settled) r.onClosed?.('El host cerró la sala o se perdió la conexión.'); else fail(new Error('El host rechazó la conexión.')); });
    });
  }

  private clientReceive(m: LobbyMsg) {
    switch (m.t) {
      case 'players': this.players = m.players; this.onChange?.(); break;
      case 'settings': this.settings = m.settings; this.onChange?.(); break;
      case 'chat': this.onChat?.(m.from, m.text, !!m.sys); break;
      case 'kick': this.onClosed?.('El host te echó de la sala.'); this.close(); break;
      case 'start': this.settings = m.settings; this.players = m.players; this.onStart?.(m.slots); break;
      case 'back': this.onBack?.(); break;
      case 'ping': this.hostLink?.send({ t: 'pong', at: m.at }); break;
      case 'pings': for (const p of this.players) p.ping = m.p[p.id] ?? p.ping; this.onPings?.(); break;
      case 'g': this.onGame?.(m.from ?? 'host', m.m); break;
    }
  }

  // ---------- común ----------
  sendChat(text: string) {
    text = text.trim().slice(0, 200);
    if (!text) return;
    const me = this.players.find(p => p.id === this.myId);
    if (this.isHost) this.chat(me?.name ?? 'Host', text);
    else this.hostLink?.send({ t: 'chat', from: '', text });
  }
  setCar(car: OwnedCar) {
    const me = this.players.find(p => p.id === this.myId);
    if (me) me.car = car;
    if (this.isHost) this.broadcastPlayers(); else this.hostLink?.send({ t: 'car', car });
  }
  setReady(ready: boolean) { if (!this.isHost) this.hostLink?.send({ t: 'ready', ready }); }

  /** Mensajes de la partida (los usa RaceSession a través de NetAdapter). */
  sendGame(m: GameMsg, fast: boolean) {
    if (this.isHost) this.broadcast({ t: 'g', from: 'host', m }, fast);
    else this.hostLink?.send({ t: 'g', m }, fast);
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    clearInterval(this.pingTimer);
    for (const l of this.links.values()) l.close();
    this.hostLink?.close();
    try { this.peer?.destroy(); } catch { /* ya cerrado */ }
  }
}
