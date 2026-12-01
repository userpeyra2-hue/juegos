// Utilidades de interfaz: navegación entre pantallas, avisos, modales y fondo animado.
import { drawBackground, drawPlayer, type Camera } from '../game/render.ts';
import { profile } from '../storage.ts';
import { music } from '../audio/music.ts';
import { MODES } from '../engine/types.ts';

type ScreenFn = (root: HTMLElement, params?: unknown) => (() => void) | void;
const screens = new Map<string, ScreenFn>();
let cleanup: (() => void) | null = null;
let app: HTMLElement;

export function registerScreen(name: string, fn: ScreenFn) { screens.set(name, fn); }
export function initApp(el: HTMLElement) { app = el; }
export function go(name: string, params?: unknown) {
  cleanup?.();
  cleanup = null;
  app.innerHTML = '';
  const fn = screens.get(name);
  if (!fn) throw new Error('Pantalla desconocida: ' + name);
  cleanup = fn(app, params) ?? null;
}

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

export const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

export function toast(msg: string, error = false, ms = 3200) {
  const t = el('div', 'aviso' + (error ? ' error' : ''));
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

/** Muestra un modal; `onAction` recibe el data-a del botón pulsado. Devuelve una función para cerrarlo. */
export function modal(html: string, onAction: (action: string, root: HTMLElement) => boolean | void) {
  const bg = el('div', 'modal-fondo');
  const box = el('div', 'modal', html);
  bg.appendChild(box);
  document.body.appendChild(bg);
  const close = () => bg.remove();
  bg.addEventListener('click', e => {
    if (e.target === bg) { close(); return; }
    const a = (e.target as HTMLElement).closest('[data-a]')?.getAttribute('data-a');
    if (a && onAction(a, box) !== false) close();
  });
  box.querySelector<HTMLElement>('input, select, textarea')?.focus();
  return close;
}

export function clickSound() { music.sfx('click'); }

/** Fondo animado neón para los menús. Devuelve la función para detenerlo. */
export function animatedBackground(container: HTMLElement, getColors: () => [string, string] = () => ['#1a2a6c', '#2d5bd7']) {
  const canvas = el('canvas', 'fondo-anim');
  container.prepend(canvas);
  const ctx = canvas.getContext('2d')!;
  let raf = 0;
  let bg = getColors()[0], ground = getColors()[1];
  const start = performance.now();
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dpr = Math.min(2, devicePixelRatio || 1);
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const t = (now - start) / 1000;
    const [tb, tg] = getColors();
    bg = mix(bg, tb, 0.05);
    ground = mix(ground, tg, 0.05);
    const cam: Camera = { x: t * 4, y: -2, scale: h / 11.5, w, h, mirror: false };
    const beat = Math.max(0, Math.sin(t * Math.PI * 4)) ** 8;
    drawBackground(ctx, cam, bg, ground, beat, t, false);
    // íconos del jugador saltando por el suelo
    MODES.forEach((m, i) => {
      const x = cam.x + ((i * 3.3 + t * 1.5) % 22) - 1;
      const jump = Math.abs(Math.sin(t * 3 + i)) * 1.6;
      drawPlayer(ctx, cam, { x, y: m === 'cube' || m === 'robot' || m === 'ball' ? jump : 2 + Math.sin(t * 2 + i) * 1.2, rot: m === 'cube' ? t * 300 : 0, mode: m, mini: false, gravity: 1 }, profile.icons[m] ?? 0, profile.color1, profile.color2, t, 0.35);
    });
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

function mix(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => {
    const x = (pa >> s) & 255, y = (pb >> s) & 255;
    return Math.round(x + (y - x) * t);
  };
  return '#' + [16, 8, 0].map(s => ch(s).toString(16).padStart(2, '0')).join('');
}

/** Descarga un texto como archivo. */
export function downloadText(name: string, text: string) {
  const a = el('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Pide un archivo al usuario y devuelve su texto. */
export function pickFile(accept = '.json'): Promise<string | null> {
  return new Promise(resolve => {
    const input = el('input');
    input.type = 'file';
    input.accept = accept;
    input.onchange = async () => resolve(input.files?.[0] ? await input.files[0].text() : null);
    input.click();
  });
}
