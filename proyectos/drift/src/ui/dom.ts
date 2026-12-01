// Pantallas, avisos y ventanas. Cada pantalla se registra con un nombre y devuelve su limpieza.
import { sfx, unlockAudio } from '../audio/audio.ts';
import { pollDevices, pressed, getLastDevice } from '../input/input.ts';

type Cleanup = (() => void) | void;
type ScreenFn = (root: HTMLElement, params: Record<string, unknown>) => Cleanup;
const screens = new Map<string, ScreenFn>();
let app: HTMLElement;
let cleanup: Cleanup = undefined;
let current = '';

export function initApp(root: HTMLElement) {
  app = root;
  document.addEventListener('pointerdown', unlockAudio, { once: false });
  document.addEventListener('keydown', unlockAudio, { once: false });
  requestAnimationFrame(padNav);
}
export function registerScreen(name: string, fn: ScreenFn) { screens.set(name, fn); }
export const currentScreen = () => current;

export function go(name: string, params: Record<string, unknown> = {}) {
  if (typeof cleanup === 'function') cleanup();
  cleanup = undefined;
  closeModal();
  app.innerHTML = '';
  current = name;
  const fn = screens.get(name);
  if (!fn) throw new Error('Pantalla desconocida: ' + name);
  cleanup = fn(app, params);
  screenLock = performance.now() + 250;
  focusFirst();
}

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}
export const esc = (s: unknown) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
export const money = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');

export function toast(text: string, kind: 'ok' | 'bad' | 'info' = 'info') {
  let box = document.querySelector('.avisos');
  if (!box) { box = el('div', 'avisos'); document.body.appendChild(box); }
  const t = el('div', 'aviso ' + kind);
  t.textContent = text;
  box.appendChild(t);
  setTimeout(() => t.classList.add('fuera'), 2600);
  setTimeout(() => t.remove(), 3100);
}

let modalEl: HTMLElement | null = null;
export function closeModal() { modalEl?.remove(); modalEl = null; }
export function modal(html: string, buttons: { text: string; cls?: string; action?: () => void | boolean }[]): HTMLElement {
  closeModal();
  const m = el('div', 'modal-fondo');
  const box = el('div', 'modal', html);
  const row = el('div', 'modal-botones');
  for (const b of buttons) {
    const btn = el('button', 'btn ' + (b.cls ?? ''), esc(b.text));
    btn.addEventListener('click', () => {
      clickSound();
      const keep = b.action?.();
      if (keep !== true) closeModal();
    });
    row.appendChild(btn);
  }
  box.appendChild(row);
  m.appendChild(box);
  document.body.appendChild(m);
  modalEl = m;
  screenLock = performance.now() + 250;
  focusFirst(box);
  return box;
}

export function clickSound() { sfx('click'); }

// ---------- Navegación de menús con el mando ----------
function focusables(root: ParentNode = modalEl ?? app): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>('button:not([disabled]), [data-nav], input, select, a[href]')]
    .filter(e => e.offsetParent !== null && !e.closest('[data-nonav]'));
}
function focusFirst(root?: ParentNode) {
  if (getLastDevice() !== 'gamepad') return;
  setTimeout(() => focusables(root)[0]?.focus(), 30);
}
let navCooldown = 0;
function padNav(now: number) {
  requestAnimationFrame(padNav);
  const ingame = document.body.dataset.ingame === '1';
  // en carrera solo se navega con el mando dentro de una ventana (pausa, resultados); la carrera lee los botones sola
  if (!ingame) pollDevices();
  const pads = navigator.getGamepads?.() ?? [];
  const p = [...pads].find(x => x && x.connected);
  if (!p) return;
  // A y B actúan solo al apretarlos (no mientras se mantienen), y al cambiar de pantalla hay una
  // pequeña espera: así no se entra y se sale de golpe.
  const a = !!p.buttons[0]?.pressed, b = !!p.buttons[1]?.pressed;
  const aDown = a && !prevA, bDown = b && !prevB;
  prevA = a; prevB = b;
  if (ingame && !modalEl) return;
  const list = focusables();
  if (!list.length) return;
  const active = document.activeElement as HTMLElement;
  let idx = list.indexOf(active);
  const ax = p.axes[0] ?? 0, ay = p.axes[1] ?? 0;
  const up = p.buttons[12]?.pressed || ay < -0.6, down = p.buttons[13]?.pressed || ay > 0.6;
  const left = p.buttons[14]?.pressed || ax < -0.6, right = p.buttons[15]?.pressed || ax > 0.6;
  if ((up || down || left || right) && now > navCooldown) {
    navCooldown = now + 170;
    if (active?.tagName === 'INPUT' && (active as HTMLInputElement).type === 'range' && (left || right)) {
      const r = active as HTMLInputElement;
      const step = Number(r.step) || 1;
      r.value = String(Number(r.value) + (right ? step : -step));
      r.dispatchEvent(new Event('input', { bubbles: true }));
      r.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    if (idx < 0) idx = 0;
    else idx = (idx + (down || right ? 1 : -1) + list.length) % list.length;
    list[idx].focus();
    list[idx].scrollIntoView({ block: 'nearest' });
  } else if (!(up || down || left || right)) navCooldown = 0;
  if (now < screenLock) return;
  if (aDown && active && list.includes(active)) {
    screenLock = now + 200;
    active.click();
    return;
  }
  if ((!ingame && pressed('pause')) || bDown) {
    screenLock = now + 200;
    (document.querySelector('.modal [data-back], [data-back]') as HTMLElement | null)?.click();
  }
}
let prevA = true, prevB = true;
let screenLock = 0;
