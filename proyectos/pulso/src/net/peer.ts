// Enlace WebRTC con otro jugador: dos DataChannels negociados,
// "rel" (confiable y ordenado) para eventos y "st" (sin reintentos) para el estado.
import { settings } from '../storage.ts';
import type { Signaling } from './signaling.ts';
import type { Msg } from './protocol.ts';

export function iceServers(): RTCIceServer[] {
  const list: RTCIceServer[] = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }];
  if (settings.turnUrl.trim()) {
    list.push({ urls: settings.turnUrl.trim(), username: settings.turnUser || undefined, credential: settings.turnPass || undefined });
  }
  return list;
}

export class PeerLink {
  readonly peerId: string;
  private pc: RTCPeerConnection;
  private rel: RTCDataChannel;
  private st: RTCDataChannel;
  private sig: Signaling;
  private offSignal: () => void;
  private pendingIce: RTCIceCandidateInit[] = [];
  onMessage: ((m: Msg) => void) | null = null;
  onOpen: (() => void) | null = null;
  onClose: (() => void) | null = null;
  private opened = false;
  private closed = false;

  constructor(sig: Signaling, peerId: string, initiator: boolean) {
    this.sig = sig;
    this.peerId = peerId;
    this.pc = new RTCPeerConnection({ iceServers: iceServers() });
    // Canales negociados de antemano (mismo id en ambos lados)
    this.rel = this.pc.createDataChannel('rel', { negotiated: true, id: 0, ordered: true });
    this.st = this.pc.createDataChannel('st', { negotiated: true, id: 1, ordered: false, maxRetransmits: 0 });
    for (const ch of [this.rel, this.st]) {
      ch.onmessage = ev => {
        try { this.onMessage?.(JSON.parse(String(ev.data))); } catch { /* ignorar */ }
      };
    }
    this.rel.onopen = () => { if (!this.opened) { this.opened = true; this.onOpen?.(); } };
    this.rel.onclose = () => this.handleClose();
    this.pc.onconnectionstatechange = () => {
      if (this.pc.connectionState === 'failed' || this.pc.connectionState === 'closed') this.handleClose();
    };
    this.pc.onicecandidate = ev => {
      if (ev.candidate) this.sig.send({ t: 'signal', to: peerId, data: { ice: ev.candidate.toJSON() } });
    };
    this.offSignal = sig.on('signal', m => {
      if (m.from !== peerId) return;
      void this.onSignal(m.data as { sdp?: RTCSessionDescriptionInit; ice?: RTCIceCandidateInit });
    });
    if (initiator) void this.makeOffer();
  }

  private async makeOffer() {
    const offer = await this.pc.createOffer();
    await this.pc.setLocalDescription(offer);
    this.sig.send({ t: 'signal', to: this.peerId, data: { sdp: this.pc.localDescription } });
  }

  private async onSignal(data: { sdp?: RTCSessionDescriptionInit; ice?: RTCIceCandidateInit }) {
    try {
      if (data.sdp) {
        await this.pc.setRemoteDescription(data.sdp);
        for (const c of this.pendingIce.splice(0)) await this.pc.addIceCandidate(c);
        if (data.sdp.type === 'offer') {
          await this.pc.setLocalDescription(await this.pc.createAnswer());
          this.sig.send({ t: 'signal', to: this.peerId, data: { sdp: this.pc.localDescription } });
        }
      } else if (data.ice) {
        if (this.pc.remoteDescription) await this.pc.addIceCandidate(data.ice);
        else this.pendingIce.push(data.ice);
      }
    } catch (e) {
      console.warn('Error de señalización WebRTC', e);
    }
  }

  get isOpen() { return this.rel.readyState === 'open'; }

  /** Mensaje confiable (eventos, chat, nivel). */
  send(m: Msg) {
    if (this.rel.readyState === 'open') this.rel.send(JSON.stringify(m));
  }

  /** Mensaje rápido sin reintentos (posición). */
  sendFast(m: Msg) {
    if (this.st.readyState === 'open' && this.st.bufferedAmount < 64 * 1024) this.st.send(JSON.stringify(m));
  }

  private handleClose() {
    if (this.closed) return;
    this.closed = true;
    this.offSignal();
    this.onClose?.();
  }

  close() {
    this.onClose = null;
    this.handleClose();
    try { this.pc.close(); } catch { /* ya cerrada */ }
  }
}
