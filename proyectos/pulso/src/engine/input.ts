// Entrada de un solo botón (Espacio / clic / flecha arriba / W, configurable).
// Guarda los toques muy cortos (presionar y soltar en el mismo frame) para no perderlos.
import { settings } from '../storage.ts';

export class Input {
  private keys = new Set<string>();
  private mouse = false;
  private touch = false;
  private tapped = false;
  enabled = true;
  /** Teclas extra (Z, X, Escape...) que el juego quiere escuchar. */
  onKey: ((key: string, e: KeyboardEvent) => void) | null = null;

  private target: HTMLElement;

  constructor(target: HTMLElement) {
    this.target = target;
    window.addEventListener('keydown', this.down);
    window.addEventListener('keyup', this.up);
    target.addEventListener('mousedown', this.mdown);
    window.addEventListener('mouseup', this.mup);
    target.addEventListener('touchstart', this.tstart, { passive: false });
    window.addEventListener('touchend', this.tend);
    window.addEventListener('blur', this.reset);
  }

  private isJumpKey(code: string) {
    return (settings.keySpace && code === 'Space') || (settings.keyUp && code === 'ArrowUp') || (settings.keyW && code === 'KeyW');
  }

  private down = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement)?.closest?.('input, textarea, select')) return;
    if (this.enabled && this.isJumpKey(e.code)) {
      e.preventDefault();
      if (!e.repeat) { this.keys.add(e.code); this.tapped = true; }
    }
    this.onKey?.(e.code, e);
  };
  private up = (e: KeyboardEvent) => { this.keys.delete(e.code); };
  private mdown = (e: MouseEvent) => {
    if (!this.enabled || !settings.keyClick || e.button !== 0) return;
    this.mouse = true;
    this.tapped = true;
  };
  private mup = () => { this.mouse = false; };
  private tstart = (e: TouchEvent) => {
    if (!this.enabled) return;
    e.preventDefault();
    this.touch = true;
    this.tapped = true;
  };
  private tend = (e: TouchEvent) => { if (e.touches.length === 0) this.touch = false; };

  reset = () => {
    this.keys.clear();
    this.mouse = false;
    this.touch = false;
    this.tapped = false;
  };

  get held() { return this.keys.size > 0 || this.mouse || this.touch; }

  /** Lee el estado para el primer tick del frame: un toque corto cuenta como "mantenido". */
  consume(): boolean {
    const v = this.held || this.tapped;
    this.tapped = false;
    return v;
  }

  dispose() {
    window.removeEventListener('keydown', this.down);
    window.removeEventListener('keyup', this.up);
    this.target.removeEventListener('mousedown', this.mdown);
    window.removeEventListener('mouseup', this.mup);
    this.target.removeEventListener('touchstart', this.tstart);
    window.removeEventListener('touchend', this.tend);
    window.removeEventListener('blur', this.reset);
  }
}
