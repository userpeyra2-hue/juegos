// Conexión WebSocket con el servidor de lobby/señalización.
import { settings } from '../storage.ts';

type Handler = (msg: Record<string, unknown>) => void;

export function defaultServerUrl(): string {
  if (settings.signalingUrl.trim()) return settings.signalingUrl.trim();
  const env = (import.meta.env.VITE_SIGNALING_URL as string | undefined) ?? '';
  if (env) return env;
  const host = location.hostname || 'localhost';
  if (host === 'localhost' || host === '127.0.0.1' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return `ws://${host}:8787`;
  return '';
}

export class Signaling {
  private ws: WebSocket | null = null;
  private handlers = new Map<string, Set<Handler>>();
  id = '';
  onClose: (() => void) | null = null;

  connect(url: string, name: string): Promise<string> {
    return new Promise((resolve, reject) => {
      let settled = false;
      try {
        this.ws = new WebSocket(url);
      } catch (e) {
        reject(new Error('Dirección de servidor inválida.'));
        return;
      }
      const timer = setTimeout(() => { if (!settled) { settled = true; reject(new Error('El servidor no responde.')); this.ws?.close(); } }, 6000);
      this.ws.onopen = () => this.send({ t: 'hello', name });
      this.ws.onerror = () => { if (!settled) { settled = true; clearTimeout(timer); reject(new Error('No se pudo conectar al servidor de lobby.')); } };
      this.ws.onclose = () => { this.onClose?.(); };
      this.ws.onmessage = ev => {
        let msg: Record<string, unknown>;
        try { msg = JSON.parse(String(ev.data)); } catch { return; }
        if (msg.t === 'welcome' && !settled) {
          settled = true;
          clearTimeout(timer);
          this.id = String(msg.id);
          resolve(this.id);
        }
        this.handlers.get(String(msg.t))?.forEach(h => h(msg));
        this.handlers.get('*')?.forEach(h => h(msg));
      };
    });
  }

  on(type: string, h: Handler) {
    if (!this.handlers.has(type)) this.handlers.set(type, new Set());
    this.handlers.get(type)!.add(h);
    return () => this.handlers.get(type)?.delete(h);
  }

  /** Espera un mensaje de un tipo (o un error). */
  wait(type: string, ms = 6000): Promise<Record<string, unknown>> {
    return new Promise((resolve, reject) => {
      const offOk = this.on(type, m => { cleanup(); resolve(m); });
      const offErr = this.on('error', m => { cleanup(); reject(Object.assign(new Error(String(m.msg)), { data: m })); });
      const timer = setTimeout(() => { cleanup(); reject(new Error('Tiempo de espera agotado.')); }, ms);
      const cleanup = () => { offOk(); offErr(); clearTimeout(timer); };
    });
  }

  send(msg: object) {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(msg));
  }

  async ping(): Promise<number> {
    const n = performance.now();
    this.send({ t: 'ping', n });
    try {
      await this.wait('pong', 3000);
      return Math.round(performance.now() - n);
    } catch { return -1; }
  }

  close() {
    this.onClose = null;
    this.ws?.close();
    this.ws = null;
  }
}
