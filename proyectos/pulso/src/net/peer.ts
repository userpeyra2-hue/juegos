// Conexión P2P con PeerJS. El servicio público y gratuito de PeerJS solo presenta a los
// jugadores entre sí (intercambio SDP/ICE); la partida va directa entre navegadores.
// No hace falta montar ningún servidor propio.
import Peer, { type DataConnection } from 'peerjs';
import type { Msg } from './protocol.ts';

/** Prefijo para que el código de sala sea el id del host en PeerJS. */
const PREFIX = 'pulsoneon-v1-';
export const roomPeerId = (code: string) => PREFIX + code.toUpperCase();

export interface PeerError extends Error { type?: string }

/** Abre la conexión con el servicio de PeerJS (con id fijo para el host, al azar para los demás). */
export function openPeer(id?: string): Promise<Peer> {
  return new Promise((resolve, reject) => {
    const peer = id ? new Peer(id, { debug: 0 }) : new Peer({ debug: 0 });
    let done = false;
    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      peer.destroy();
      reject(new Error('No se pudo conectar al servicio online. Revisa tu conexión a internet.'));
    }, 12000);
    peer.on('open', () => { if (!done) { done = true; clearTimeout(timer); resolve(peer); } });
    peer.on('error', (e: PeerError) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      peer.destroy();
      reject(e);
    });
  });
}

/**
 * Enlace con otro jugador: dos conexiones de datos,
 * "rel" (confiable y ordenada) para eventos y "st" (sin reintentos) para la posición.
 */
export class PeerLink {
  readonly peerId: string;
  private rel: DataConnection | null = null;
  private st: DataConnection | null = null;
  onMessage: ((m: Msg) => void) | null = null;
  onOpen: (() => void) | null = null;
  onClose: (() => void) | null = null;
  private opened = false;
  private closed = false;

  constructor(peerId: string) {
    this.peerId = peerId;
  }

  /** Lado del jugador: abre las dos conexiones hacia el host. */
  static connect(peer: Peer, hostId: string): PeerLink {
    const link = new PeerLink(hostId);
    link.attach(peer.connect(hostId, { label: 'rel', reliable: true, serialization: 'json' }));
    link.attach(peer.connect(hostId, { label: 'st', reliable: false, serialization: 'json' }));
    return link;
  }

  /** Lado del host: recibe cada conexión entrante. */
  attach(conn: DataConnection) {
    if (conn.label === 'st') this.st = conn;
    else this.rel = conn;
    conn.on('data', data => {
      if (data && typeof data === 'object') this.onMessage?.(data as Msg);
    });
    if (conn.label !== 'st') {
      conn.on('open', () => { if (!this.opened) { this.opened = true; this.onOpen?.(); } });
      conn.on('close', () => this.handleClose());
      conn.on('error', () => this.handleClose());
    }
  }

  get isOpen() { return !!this.rel?.open; }

  /** Mensaje confiable (eventos, chat, nivel). */
  send(m: Msg) {
    if (this.rel?.open) this.rel.send(m);
  }

  /** Mensaje rápido sin reintentos (posición). */
  sendFast(m: Msg) {
    if (this.st?.open) this.st.send(m);
  }

  private handleClose() {
    if (this.closed) return;
    this.closed = true;
    this.onClose?.();
  }

  close() {
    this.onClose = null;
    this.handleClose();
    try { this.rel?.close(); this.st?.close(); } catch { /* ya cerrada */ }
  }
}
