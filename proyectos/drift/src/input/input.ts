// Entrada: teclado y mando (Gamepad API, XInput y DualShock/DualSense con el mapeo estándar).
// Perfiles separados para teclado y mando, con remapeo, zona muerta, curva, sensibilidad de gatillos,
// dirección lineal o progresiva, velocidad de giro con teclado y vibración.
// Se guarda en localStorage ("controls.cfg" del navegador).
import type { Controls } from '../physics/vehicle.ts';

export type Action = 'throttle' | 'brake' | 'left' | 'right' | 'drift' | 'handbrake' | 'shiftUp' | 'shiftDown' | 'clutch' | 'camera' | 'lookBack' | 'reset' | 'pause' | 'chat';
export const ACTIONS: Action[] = ['throttle', 'brake', 'left', 'right', 'drift', 'handbrake', 'shiftUp', 'shiftDown', 'clutch', 'camera', 'lookBack', 'reset', 'pause', 'chat'];
export const ACTION_NAMES: Record<Action, string> = {
  throttle: 'Acelerar', brake: 'Frenar / reversa', left: 'Girar a la izquierda', right: 'Girar a la derecha',
  drift: 'Derrapar', handbrake: 'Freno de mano', shiftUp: 'Subir cambio', shiftDown: 'Bajar cambio', clutch: 'Embrague',
  camera: 'Cambiar cámara', lookBack: 'Mirar atrás (mantener)', reset: 'Volver al último checkpoint', pause: 'Pausa', chat: 'Chat (online)',
};

export type Device = 'keyboard' | 'gamepad';

export interface ControlConfig {
  keyboard: Record<Action, string[]>; // KeyboardEvent.code
  gamepad: Record<Action, string[]>; // "b7" botón, "a0+" / "a0-" eje
  deadzone: number;
  curve: number; // exponente del stick
  triggerSens: number;
  steerMode: 'linear' | 'progressive';
  keySteerSpeed: number; // 1..10
  vibration: number; // 0..1
}

export const DEFAULT_CONTROLS: ControlConfig = {
  keyboard: {
    throttle: ['KeyW', 'ArrowUp'], brake: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],
    drift: ['ShiftLeft', 'ShiftRight'], handbrake: ['Space'], shiftUp: ['KeyE'], shiftDown: ['KeyQ'], clutch: ['KeyF'],
    camera: ['KeyC'], lookBack: ['ControlLeft', 'ControlRight'], reset: ['KeyR'], pause: ['Escape', 'KeyP'], chat: ['KeyT'],
  },
  gamepad: {
    throttle: ['b7'], brake: ['b6'], left: ['a0-'], right: ['a0+'], drift: ['b4'], handbrake: ['b0'],
    shiftUp: ['b5'], shiftDown: ['b2'], clutch: ['b1'], camera: ['b3'], lookBack: ['b10'], reset: ['b8'], pause: ['b9'], chat: [],
  },
  deadzone: 0.12, curve: 1.6, triggerSens: 1, steerMode: 'progressive', keySteerSpeed: 5, vibration: 0.7,
};

const KEY = 'derrape.controls';
function loadConfig(): ControlConfig {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT_CONTROLS);
    const c = JSON.parse(raw);
    // controles guardados antes de una acción nueva: se liberan sus teclas por defecto para que no choquen
    const free = (keys: string[], pads: string[]) => {
      const d = DEFAULT_CONTROLS;
      const fixes: [Record<string, string[]>, Record<Action, string[]>, string[]][] = [[c.keyboard, d.keyboard, keys], [c.gamepad ?? {}, d.gamepad, pads]];
      for (const [map, def, taken] of fixes) {
        for (const a of Object.keys(map) as Action[]) {
          map[a] = (map[a] as string[]).filter(b => !taken.includes(b));
          if (!map[a].length && def[a]) map[a] = [...def[a]].filter(b => !taken.includes(b));
        }
      }
    };
    if (c.keyboard && !c.keyboard.drift) { // Shift y LB pasan a ser "Derrapar"
      if (c.gamepad?.handbrake) c.gamepad.handbrake = (c.gamepad.handbrake as string[]).filter(b => b !== 'b2');
      free(['ShiftLeft', 'ShiftRight'], ['b4']);
    }
    if (c.keyboard && !c.keyboard.lookBack) free(['ControlLeft', 'ControlRight'], ['b10']); // Ctrl y L3: "Mirar atrás"
    return {
      ...structuredClone(DEFAULT_CONTROLS), ...c,
      keyboard: { ...DEFAULT_CONTROLS.keyboard, ...c.keyboard },
      gamepad: { ...DEFAULT_CONTROLS.gamepad, ...c.gamepad },
    };
  } catch { return structuredClone(DEFAULT_CONTROLS); }
}
export let controls: ControlConfig = loadConfig();
export function saveControls(c: ControlConfig) {
  controls = c;
  localStorage.setItem(KEY, JSON.stringify(c));
}
export function resetControls(device: Device | 'all') {
  const c = structuredClone(controls);
  const d = structuredClone(DEFAULT_CONTROLS);
  if (device === 'keyboard' || device === 'all') c.keyboard = d.keyboard;
  if (device === 'gamepad' || device === 'all') {
    c.gamepad = d.gamepad;
    c.deadzone = d.deadzone; c.curve = d.curve; c.triggerSens = d.triggerSens; c.vibration = d.vibration;
  }
  if (device === 'all') { c.steerMode = d.steerMode; c.keySteerSpeed = d.keySteerSpeed; }
  saveControls(c);
}

// ---------- Nombres legibles ----------
const PAD_NAMES = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'Back', 'Start', 'LS', 'RS', '↑ cruceta', '↓ cruceta', '← cruceta', '→ cruceta', 'Guía'];
const PS_NAMES = ['✕', '○', '□', '△', 'L1', 'R1', 'L2', 'R2', 'Share', 'Options', 'L3', 'R3', '↑', '↓', '←', '→', 'PS'];
export function bindingLabel(b: string, device: Device): string {
  if (!b) return '—';
  if (device === 'gamepad') {
    const ps = /playstation|dualshock|dualsense|054c/i.test(padId);
    if (b.startsWith('b')) return (ps ? PS_NAMES : PAD_NAMES)[Number(b.slice(1))] ?? `Botón ${b.slice(1)}`;
    const axis = Number(b.slice(1, -1)), dir = b.slice(-1);
    const names = ['Stick izq. ←→', 'Stick izq. ↑↓', 'Stick der. ←→', 'Stick der. ↑↓'];
    return `${names[axis] ?? 'Eje ' + axis} ${dir === '+' ? '+' : '−'}`;
  }
  const map: Record<string, string> = {
    Space: 'Espacio', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Escape: 'Esc', Enter: 'Enter',
    ShiftLeft: 'Shift', ShiftRight: 'Shift der.', ControlLeft: 'Ctrl', ControlRight: 'Ctrl der.', AltLeft: 'Alt', AltRight: 'AltGr',
    Tab: 'Tab', Backspace: '⌫', CapsLock: 'Bloq Mayús',
  };
  if (map[b]) return map[b];
  if (b.startsWith('Key')) return b.slice(3);
  if (b.startsWith('Digit')) return b.slice(5);
  if (b.startsWith('Numpad')) return 'Num ' + b.slice(6);
  return b;
}
/** La tecla o botón principal de una acción, según el último dispositivo usado (para los carteles del HUD). */
export function promptFor(a: Action): string {
  const list = (lastDevice === 'gamepad' ? controls.gamepad : controls.keyboard)[a];
  return bindingLabel(list.find(Boolean) ?? '', lastDevice);
}

// ---------- Estado ----------
const keys = new Set<string>();
let lastDevice: Device = 'keyboard';
let padId = '';
const deviceListeners = new Set<(d: Device) => void>();
export const getLastDevice = () => lastDevice;
export function onDeviceChange(fn: (d: Device) => void) { deviceListeners.add(fn); return () => deviceListeners.delete(fn); }
function setDevice(d: Device) {
  if (d === lastDevice) return;
  lastDevice = d;
  document.body.dataset.device = d;
  deviceListeners.forEach(f => f(d));
}

let capture: ((b: string) => void) | null = null;
let captureDevice: Device = 'keyboard';
/** Espera la próxima tecla o botón ("presioná una tecla..."). Esc cancela (devuelve ''). */
export function captureBinding(device: Device): Promise<string | null> {
  captureDevice = device;
  return new Promise(resolve => {
    capture = b => { capture = null; resolve(b === '\u0000' ? null : b); };
  });
}
export const isCapturing = () => capture !== null;
export function cancelCapture() { if (capture) capture('\u0000'); }

window.addEventListener('keydown', e => {
  setDevice('keyboard');
  if (capture) {
    e.preventDefault();
    e.stopPropagation();
    if (captureDevice !== 'keyboard') { if (e.code === 'Escape') capture('\u0000'); return; }
    capture(e.code === 'Escape' ? '\u0000' : e.code === 'Delete' || e.code === 'Backspace' ? '' : e.code);
    return;
  }
  const target = e.target as HTMLElement;
  if (target?.closest?.('input, textarea, select')) return;
  keys.add(e.code);
  if (inGame && isBound(e.code)) e.preventDefault();
}, true);
window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('blur', () => keys.clear());
window.addEventListener('mousemove', () => setDevice('keyboard'));
window.addEventListener('gamepadconnected', e => { padId = e.gamepad.id; });

let inGame = false;
export function setInGame(v: boolean) { inGame = v; if (!v) keys.clear(); }
function isBound(code: string) {
  return ACTIONS.some(a => controls.keyboard[a].includes(code)) || code === 'Space' || code.startsWith('Arrow');
}

function pad(): Gamepad | null {
  const pads = navigator.getGamepads?.() ?? [];
  for (const p of pads) if (p && p.connected) { padId = p.id; return p; }
  return null;
}

let prevPad: number[] = [];
let prevAxes: number[] = [];
function padValue(p: Gamepad, b: string): number {
  if (b.startsWith('b')) {
    const btn = p.buttons[Number(b.slice(1))];
    return btn ? Math.max(btn.value, btn.pressed ? 1 : 0) : 0;
  }
  const axis = p.axes[Number(b.slice(1, -1))] ?? 0;
  const dir = b.endsWith('+') ? 1 : -1;
  return Math.max(0, axis * dir);
}

/** Valor analógico (0..1) de una acción, combinando teclado y mando. */
function actionValue(a: Action, p: Gamepad | null): { key: number; pad: number } {
  let key = 0, padV = 0;
  for (const k of controls.keyboard[a]) if (k && keys.has(k)) key = 1;
  if (p) for (const b of controls.gamepad[a]) if (b) padV = Math.max(padV, padValue(p, b));
  return { key, pad: padV };
}

const edges: Partial<Record<Action, boolean>> = {};
const held: Partial<Record<Action, boolean>> = {};

/** Se llama una vez por frame: detecta el mando y los botones recién apretados. */
export function pollDevices() {
  const p = pad();
  if (p) {
    // ¿se tocó algo del mando?
    const now = p.buttons.map(b => (b.pressed || b.value > 0.4 ? 1 : 0));
    const moved = p.axes.some((v, i) => Math.abs(v - (prevAxes[i] ?? 0)) > 0.35 && Math.abs(v) > 0.5);
    if (now.some((v, i) => v && !prevPad[i]) || moved) setDevice('gamepad');
    if (capture && captureDevice === 'gamepad') {
      const bi = now.findIndex((v, i) => v && !prevPad[i]);
      if (bi >= 0) capture('b' + bi);
      else {
        const ai = p.axes.findIndex((v, i) => Math.abs(v) > 0.7 && Math.abs(prevAxes[i] ?? 0) <= 0.7);
        if (ai >= 0) capture(`a${ai}${p.axes[ai] > 0 ? '+' : '-'}`);
      }
    }
    prevPad = now;
    prevAxes = [...p.axes];
  }
  for (const a of ACTIONS) {
    const v = actionValue(a, capture ? null : p);
    const on = (v.key || v.pad > 0.5) && !capture ? true : false;
    edges[a] = on && !held[a];
    held[a] = on;
  }
}
/** true solo en el frame en que se apretó. */
export const pressed = (a: Action) => !!edges[a];
export const isHeld = (a: Action) => !!held[a];

let kbSteer = 0;
/** Controles del auto para este frame. */
export function readControls(dt: number, speed: number): Controls {
  const p = pad();
  const thr = actionValue('throttle', p), brk = actionValue('brake', p);
  const l = actionValue('left', p), r = actionValue('right', p);
  const hb = actionValue('handbrake', p), cl = actionValue('clutch', p), dr = actionValue('drift', p);
  const trig = (v: number) => Math.min(1, Math.pow(v, 1 / controls.triggerSens));
  // dirección: stick con zona muerta y curva, o teclado con rampa
  const stick = r.pad - l.pad;
  let steer = 0;
  if (Math.abs(stick) > 0.001 && !l.key && !r.key) {
    const a = Math.abs(stick);
    const v = a <= controls.deadzone ? 0 : Math.pow((a - controls.deadzone) / (1 - controls.deadzone), controls.curve);
    steer = Math.sign(stick) * v;
    kbSteer = steer;
  } else {
    const target = r.key - l.key;
    const rate = controls.keySteerSpeed * (target === 0 || Math.sign(target) !== Math.sign(kbSteer) ? 1.6 : 1);
    kbSteer += Math.max(-rate * dt, Math.min(rate * dt, target - kbSteer));
    steer = kbSteer;
  }
  if (controls.steerMode === 'progressive') steer *= 1 / (1 + Math.max(0, speed - 15) * 0.012);
  return {
    throttle: Math.max(thr.key, trig(thr.pad)),
    brake: Math.max(brk.key, trig(brk.pad)),
    steer: Math.max(-1, Math.min(1, steer)),
    handbrake: Math.max(hb.key, hb.pad > 0.3 ? 1 : 0),
    clutch: Math.max(cl.key, cl.pad > 0.3 ? 1 : 0),
    drift: Math.max(dr.key, dr.pad > 0.3 ? 1 : 0),
    shiftUp: pressed('shiftUp'),
    shiftDown: pressed('shiftDown'),
  };
}

/** Vibración del mando (si tiene). */
export function rumble(strong: number, weak: number, ms: number) {
  const p = pad() as (Gamepad & { vibrationActuator?: { playEffect: (t: string, o: object) => Promise<unknown> } }) | null;
  const k = controls.vibration;
  if (!p?.vibrationActuator || k <= 0) return;
  p.vibrationActuator.playEffect('dual-rumble', {
    duration: ms, strongMagnitude: Math.min(1, strong * k), weakMagnitude: Math.min(1, weak * k),
  }).catch(() => { /* sin vibración */ });
}

/** Busca si una tecla/botón ya está asignado a otra acción (detección de conflictos). */
export function findConflict(device: Device, binding: string, except: Action): Action | null {
  if (!binding) return null;
  const map = device === 'keyboard' ? controls.keyboard : controls.gamepad;
  for (const a of ACTIONS) if (a !== except && map[a].includes(binding)) return a;
  return null;
}
