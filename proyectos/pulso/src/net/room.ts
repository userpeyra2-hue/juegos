// Lógica de una sala online. El host es la autoridad: recibe los eventos de todos
// y los retransmite. Cada jugador simula su propia física localmente.
import type { LevelData, Mode, PlayerState } from '../engine/types.ts';
import { OFFICIAL } from '../level/official.ts';
import { parseLevel, sha256 } from '../level/schema.ts';
import { profile } from '../storage.ts';
import Peer, { type DataConnection } from 'peerjs';
import { openPeer, PeerLink, roomPeerId, type PeerError } from './peer.ts';
import { DEFAULT_ROOM, MODE_CODE, type LevelOffer, type Msg, type NetState, type PlayerInfo, type RoomSettings } from './protocol.ts';
import type { Ghost } from '../game/session.ts';

const CHUNK = 12000;
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => ALPHABET[b % ALPHABET.length]).join('');

export interface RoomLevel { data: LevelData; official: string | null; json: string; hash: string }

interface GhostBuf { ghost: Ghost; prev: NetState | null; cur: NetState | null; tPrev: number; tCur: number }

export class Room {
  readonly isHost: boolean;
  readonly peer: Peer;
  readonly me: string;
  readonly code: string;
  hostId = '';
  settings: RoomSettings = { ...DEFAULT_ROOM };
  players = new Map<string, PlayerInfo>();
  level: RoomLevel | null = null;
  status: 'lobby' | 'playing' = 'lobby';
  winner: { id: string; name: string; reason: string } | null = null;
  private links = new Map<string, PeerLink>();
  private ghosts = new Map<string, GhostBuf>();
  private chunks: string[] = [];
  private offer: LevelOffer | null = null;
  private pingTimer = 0;
  private closed = false;

  // Eventos para la interfaz
  onChange: (() => void) | null = null;
  onChat: ((from: string, text: string, system: boolean) => void) | null = null;
  onStart: ((countdown: boolean) => void) | null = null;
  onReset: (() => void) | null = null;
  onLobby: (() => void) | null = null;
  onClosed: ((reason: string) => void) | null = null;

  private constructor(peer: Peer, isHost: boolean, code: string) {
    this.peer = peer;
    this.isHost = isHost;
    this.me = peer.id;
    this.code = code;
  }

  private myInfo(): PlayerInfo {
    return {
      id: this.me, name: profile.name, c1: profile.color1, c2: profile.color2, icons: { ...profile.icons },
      ping: 0, host: this.isHost, best: 0, attempts: 0, done: false, out: false,
    };
  }

  // =================== HOST ===================
  /** Crea la sala: el código de 6 letras es la dirección del host en PeerJS. */
  static async host(settings: RoomSettings, level: RoomLevel): Promise<Room> {
    let peer: Peer | null = null;
    let code = '';
    for (let i = 0; i < 5 && !peer; i++) {
      code = newCode();
      try {
        peer = await openPeer(roomPeerId(code));
      } catch (e) {
        if ((e as PeerError).type !== 'unavailable-id') throw friendlyError(e);
      }
    }
    if (!peer) throw new Error('No se pudo crear la sala. Inténtalo de nuevo.');
    const r = new Room(peer, true, code);
    r.settings = { ...settings };
    r.level = level;
    r.hostId = peer.id;
    r.players.set(r.me, r.myInfo());
    peer.on('connection', conn => r.acceptConnection(conn));
    // Si se corta la conexión con el servicio, reconectar para que puedan seguir entrando
    peer.on('disconnected', () => { if (!r.closed) peer!.reconnect(); });
    r.pingTimer = window.setInterval(() => r.pingAll(), 2000);
    await r.prepareOffer();
    return r;
  }

  private async prepareOffer() {
    const lv = this.level!;
    this.chunks = [];
    if (!lv.official) for (let i = 0; i < lv.json.length; i += CHUNK) this.chunks.push(lv.json.slice(i, i + CHUNK));
    this.offer = { official: lv.official ?? undefined, hash: lv.hash, size: lv.json.length, chunks: this.chunks.length, name: lv.data.meta.name };
  }

  private acceptConnection(conn: DataConnection) {
    const peerId = conn.peer;
    let link = this.links.get(peerId);
    if (!link) {
      link = new PeerLink(peerId);
      this.links.set(peerId, link);
      link.onMessage = m => this.hostHandle(peerId, m);
      link.onClose = () => this.dropPeer(peerId);
    }
    link.attach(conn);
  }

  private dropPeer(peer: string) {
    const link = this.links.get(peer);
    if (!link) return;
    this.links.delete(peer);
    link.close();
    const p = this.players.get(peer);
    this.players.delete(peer);
    this.ghosts.delete(peer);
    if (p) this.broadcastSys(`${p.name} salió de la sala.`);
    this.syncPlayers();
  }
  private sendLevel(link: PeerLink) {
    if (!this.offer) return;
    link.send({ t: 'level', offer: this.offer });
    this.chunks.forEach((data, i) => link.send({ t: 'chunk', i, data }));
  }

  private hostHandle(from: string, m: Msg) {
    const p = this.players.get(from);
    switch (m.t) {
      case 'hello': {
        if (p) return;
        const link0 = this.links.get(from)!;
        const deny = (reason: string) => { link0.send({ t: 'denied', reason }); setTimeout(() => this.dropPeer(from), 500); };
        if (this.settings.password && String(m.password ?? '') !== this.settings.password) { deny('Contraseña incorrecta.'); return; }
        if (this.players.size >= this.settings.maxPlayers) { deny('La sala está llena.'); return; }
        const info: PlayerInfo = {
          id: from, name: String(m.name).slice(0, 16) || 'Jugador', c1: String(m.c1), c2: String(m.c2),
          icons: m.icons, ping: 0, host: false, best: 0, attempts: 0, done: false, out: this.status === 'playing',
        };
        this.players.set(from, info);
        const link = this.links.get(from)!;
        link.send({ t: 'welcome', you: from, settings: this.publicSettings(), players: [...this.players.values()] });
        this.sendLevel(link);
        this.broadcastSys(`${info.name} entró a la sala.`);
        this.syncPlayers();
        break;
      }
      case 'pong':
        if (p) p.ping = Math.round(performance.now() - m.n);
        break;
      case 'chat':
        if (p) this.broadcast({ t: 'chat', from: p.name, text: String(m.text).slice(0, 200) });
        break;
      case 'st':
        if (p && Array.isArray(m.s)) this.relayState(from, m.s);
        break;
      case 'lvl-bad':
        this.broadcastSys(`${p?.name ?? 'Alguien'} no pudo cargar el nivel (${m.reason}).`);
        break;
      default:
        if (p) this.gameEvent(from, m);
    }
  }

  /** Eventos de partida (de un jugador remoto o del propio host). */
  private gameEvent(from: string, m: Msg) {
    const p = this.players.get(from);
    if (!p || this.status !== 'playing') return;
    if (m.t === 'attempt') p.attempts = m.n;
    else if (m.t === 'death') {
      p.best = Math.max(p.best, m.pct);
      this.broadcast({ t: 'death', tick: m.tick, pct: m.pct, id: from }, from);
      if (this.settings.race === 'farthest' && p.attempts >= this.settings.raceAttempts) p.out = true;
      if (this.settings.deathlink) {
        // Deathlink: muere uno, reinician todos juntos
        this.broadcastSys(`☠ ${p.name} murió (${m.pct}%). ¡Todos reinician!`);
        this.broadcast({ t: 'reset' });
        this.onReset?.();
      }
      this.checkRaceEnd();
    } else if (m.t === 'cp') {
      this.broadcast({ t: 'cp', tick: m.tick, id: from }, from);
    } else if (m.t === 'done') {
      p.done = true;
      p.best = 100;
      this.broadcastSys(`🏁 ${p.name} completó el nivel en ${m.attempts} intentos.`);
      if (this.settings.race === 'first' && !this.winner) this.declareWinner(p, 'fue el primero en terminar');
      this.checkRaceEnd();
    }
    this.syncPlayers();
  }

  private checkRaceEnd() {
    if (this.settings.race !== 'farthest' || this.winner) return;
    const all = [...this.players.values()];
    if (all.every(x => x.out || x.done)) {
      const best = all.sort((a, b) => b.best - a.best)[0];
      this.declareWinner(best, `llegó más lejos (${best.best}%)`);
    }
  }

  private declareWinner(p: PlayerInfo, reason: string) {
    this.winner = { id: p.id, name: p.name, reason };
    this.broadcast({ t: 'winner', id: p.id, name: p.name, reason });
    this.onChange?.();
  }

  private relayState(from: string, s: NetState) {
    for (const [id, link] of this.links) if (id !== from) link.sendFast({ t: 'st', s, id: from });
    if (from !== this.me) this.pushGhost(from, s);
  }

  private pingAll() {
    for (const link of this.links.values()) link.send({ t: 'ping', n: performance.now() });
    this.syncPlayers();
  }

  private syncPlayers() {
    if (!this.isHost) return;
    this.broadcast({ t: 'players', list: [...this.players.values()] });
    this.onChange?.();
  }

  private broadcast(m: Msg, except?: string) {
    for (const [id, link] of this.links) if (id !== except) link.send(m);
    // el host también "recibe" los mensajes que difunde
    if (m.t === 'chat') this.onChat?.(m.from ?? '', m.text, false);
    if (m.t === 'sys') this.onChat?.('', m.text, true);
  }
  private broadcastSys(text: string) { this.broadcast({ t: 'sys', text }); }

  private publicSettings(): RoomSettings { return { ...this.settings, password: '' }; }

  // ----- acciones del host -----
  async setLevel(level: RoomLevel) {
    if (!this.isHost) return;
    this.level = level;
    await this.prepareOffer();
    for (const link of this.links.values()) this.sendLevel(link);
    this.broadcastSys(`Nivel: ${level.data.meta.name}`);
    this.onChange?.();
  }

  updateSettings(s: Partial<RoomSettings>) {
    if (!this.isHost) return;
    this.settings = { ...this.settings, ...s };
    this.broadcast({ t: 'settings', settings: this.publicSettings() });
    this.onChange?.();
  }

  startGame() {
    if (!this.isHost) return;
    this.status = 'playing';
    this.winner = null;
    for (const p of this.players.values()) { p.best = 0; p.attempts = 0; p.done = false; p.out = false; }
    this.ghosts.clear();
    this.broadcast({ t: 'start', countdown: this.settings.syncStart });
    this.syncPlayers();
    this.onStart?.(this.settings.syncStart);
  }

  backToLobby() {
    if (!this.isHost) return;
    this.status = 'lobby';
    this.broadcast({ t: 'lobby' });
    this.onLobby?.();
    this.syncPlayers();
  }

  kick(peer: string) {
    if (!this.isHost || peer === this.me) return;
    this.links.get(peer)?.send({ t: 'kicked' });
    const name = this.players.get(peer)?.name;
    setTimeout(() => this.dropPeer(peer), 300);
    if (name) this.broadcastSys(`${name} fue expulsado.`);
  }

  // =================== JUGADOR ===================
  /** Entra a una sala con su código. Si tiene contraseña y no es correcta, lanza un error con `needPassword`. */
  static async join(code: string, password: string): Promise<Room> {
    code = code.trim().toUpperCase();
    let peer: Peer;
    try { peer = await openPeer(); } catch (e) { throw friendlyError(e); }
    const r = new Room(peer, false, code);
    r.hostId = roomPeerId(code);
    const link = PeerLink.connect(peer, r.hostId);
    r.links.set(r.hostId, link);
    link.onOpen = () => link.send({ t: 'hello', name: profile.name, c1: profile.color1, c2: profile.color2, icons: profile.icons, password });
    link.onMessage = m => void r.clientHandle(m);
    try {
      // Esperar la bienvenida y el nivel (o un rechazo)
      await new Promise<void>((resolve, reject) => {
        const fail = (err: Error) => { clearTimeout(timer); reject(err); };
        const timer = setTimeout(() => fail(new Error('No se pudo conectar con el host. Revisa el código o inténtalo de nuevo.')), 15000);
        peer.on('error', (e: PeerError) => fail(friendlyError(e)));
        link.onClose = () => fail(new Error('El host rechazó la conexión.'));
        r.denied = reason => fail(Object.assign(new Error(reason), { needPassword: reason.includes('Contraseña') }));
        r.onChange = () => { if (r.level) { clearTimeout(timer); r.onChange = null; resolve(); } };
      });
    } catch (e) {
      r.onClosed = null;
      r.close();
      throw e;
    }
    r.denied = null;
    link.onClose = () => r.close('El host cerró la sala o se perdió la conexión.');
    return r;
  }

  private denied: ((reason: string) => void) | null = null;

  private async clientHandle(m: Msg) {
    const host = this.links.get(this.hostId)!;
    switch (m.t) {
      case 'welcome':
        this.settings = m.settings;
        this.players = new Map(m.players.map(p => [p.id, p]));
        this.onChange?.();
        break;
      case 'level':
        this.offer = m.offer;
        this.chunks = new Array(m.offer.chunks);
        if (m.offer.official) await this.finishLevel();
        break;
      case 'chunk':
        if (!this.offer) return;
        this.chunks[m.i] = m.data;
        if (this.chunks.filter(c => c !== undefined).length === this.offer.chunks) await this.finishLevel();
        break;
      case 'players':
        this.players = new Map(m.list.map(p => [p.id, p]));
        this.onChange?.();
        break;
      case 'settings':
        this.settings = m.settings;
        this.onChange?.();
        break;
      case 'chat': this.onChat?.(m.from ?? '', m.text, false); break;
      case 'sys': this.onChat?.('', m.text, true); break;
      case 'st': if (m.id) this.pushGhost(m.id, m.s); break;
      case 'death': { const g = m.id ? this.ghosts.get(m.id) : undefined; if (g) g.ghost.dead = true; break; }
      case 'start':
        this.status = 'playing';
        this.winner = null;
        this.ghosts.clear();
        this.onStart?.(m.countdown);
        break;
      case 'reset': this.onReset?.(); break;
      case 'winner': this.winner = { id: m.id, name: m.name, reason: m.reason }; this.onChange?.(); break;
      case 'lobby': this.status = 'lobby'; this.onLobby?.(); break;
      case 'ping': host.send({ t: 'pong', n: m.n }); break;
      case 'kicked': this.close('El host te echó de la sala.'); break;
      case 'denied': this.denied?.(m.reason); break;
    }
  }

  private async finishLevel() {
    const offer = this.offer!;
    const host = this.links.get(this.hostId)!;
    if (offer.official) {
      const o = OFFICIAL.find(x => x.key === offer.official);
      if (!o) { host.send({ t: 'lvl-bad', reason: 'nivel oficial desconocido' }); return; }
      this.level = { data: o.level, official: o.key, json: '', hash: offer.hash };
    } else {
      const json = this.chunks.join('');
      const hash = await sha256(json);
      if (hash !== offer.hash) { host.send({ t: 'lvl-bad', reason: 'el hash SHA-256 no coincide' }); return; }
      const r = parseLevel(json);
      if (!r.ok) { host.send({ t: 'lvl-bad', reason: r.error }); return; }
      this.level = { data: r.level, official: null, json, hash };
    }
    host.send({ t: 'lvl-ok' });
    this.onChange?.();
  }

  // =================== AMBOS ===================
  /** Llamar desde la partida local. */
  sendState(s: PlayerState) {
    const st: NetState = [round3(s.x), round3(s.y), Math.round(s.rot), MODE_CODE.indexOf(s.mode), s.gravity, s.mini ? 1 : 0, s.tick];
    if (this.isHost) this.relayState(this.me, st);
    else this.links.get(this.hostId)?.sendFast({ t: 'st', s: st });
  }

  sendEvent(m: Msg) {
    if (this.isHost) this.gameEvent(this.me, m);
    else this.links.get(this.hostId)?.send(m);
    if (m.t === 'attempt' || m.t === 'death' || m.t === 'done') {
      const me = this.players.get(this.me);
      if (me && m.t === 'attempt') me.attempts = m.n;
    }
  }

  chat(text: string) {
    text = text.trim().slice(0, 200);
    if (!text) return;
    if (this.isHost) this.broadcast({ t: 'chat', from: profile.name, text });
    else this.links.get(this.hostId)?.send({ t: 'chat', text });
  }

  private pushGhost(id: string, s: NetState) {
    let g = this.ghosts.get(id);
    const p = this.players.get(id);
    if (!g) {
      g = {
        ghost: { id, name: p?.name ?? '?', c1: p?.c1 ?? '#fff', c2: p?.c2 ?? '#888', icons: p?.icons ?? ({} as Record<Mode, number>), visual: null },
        prev: null, cur: null, tPrev: 0, tCur: 0,
      };
      this.ghosts.set(id, g);
    }
    if (g.cur && s[6] < g.cur[6]) g.prev = null; // nuevo intento: no interpolar desde el anterior
    else g.prev = g.cur;
    g.tPrev = g.tCur;
    g.cur = s;
    g.tCur = performance.now();
    g.ghost.dead = false;
  }

  /** Fantasmas interpolados para dibujar ahora. */
  ghostList(): Ghost[] {
    const now = performance.now() - 60;
    const out: Ghost[] = [];
    for (const g of this.ghosts.values()) {
      if (!g.cur) continue;
      const a = g.prev && g.tCur > g.tPrev ? Math.max(0, Math.min(1.5, (now - g.tPrev) / (g.tCur - g.tPrev))) : 1;
      const p = g.prev ?? g.cur, c = g.cur;
      g.ghost.visual = {
        x: p[0] + (c[0] - p[0]) * a, y: p[1] + (c[1] - p[1]) * Math.min(1, a), rot: c[2],
        mode: MODE_CODE[c[3]] ?? 'cube', gravity: c[4] < 0 ? -1 : 1, mini: !!c[5],
      };
      out.push(g.ghost);
    }
    return out;
  }

  close(reason = '') {
    if (this.closed) return;
    this.closed = true;
    clearInterval(this.pingTimer);
    for (const l of this.links.values()) l.close();
    this.links.clear();
    // Al destruir el peer del host, su código deja de existir y la sala se cierra para todos
    setTimeout(() => { try { this.peer.destroy(); } catch { /* ya cerrado */ } }, 200);
    this.onClosed?.(reason);
  }
}

/** Traduce los errores de PeerJS a mensajes claros. */
function friendlyError(e: unknown): Error {
  const type = (e as PeerError)?.type;
  switch (type) {
    case 'peer-unavailable': return new Error('No existe una sala con ese código (o el host la cerró).');
    case 'network': case 'server-error': case 'socket-error': case 'socket-closed':
      return new Error('No se pudo conectar al servicio online. Revisa tu conexión a internet.');
    case 'browser-incompatible': return new Error('Este navegador no permite jugar online.');
    default: return e instanceof Error ? e : new Error(String(e));
  }
}

const round3 = (n: number) => Math.round(n * 1000) / 1000;

/** Prepara un nivel para la sala (calcula el hash). */
export async function roomLevel(data: LevelData, official: string | null): Promise<RoomLevel> {
  const json = JSON.stringify(data);
  return { data, official, json, hash: await sha256(json) };
}
