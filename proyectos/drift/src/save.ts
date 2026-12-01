// Guardado local (equivalente web de user://save.json): dinero, autos, carrera, récords y fantasmas.
import type { OwnedCar } from './types.ts';
import type { Grade } from './game/scoring.ts';
import { newOwnedCar } from './car/stats.ts';
import { CARS } from './data/index.ts';

const PREFIX = 'derrape.';

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}
function store(key: string, value: unknown) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* sin espacio */ }
}

// ---------- Partida ----------
export interface RecordEntry { lap?: number; score?: number; grade?: Grade; time?: number }
export interface SaveData {
  v: number;
  money: number;
  cars: Record<string, OwnedCar>;
  current: string;
  career: Record<string, Record<number, Grade>>;
  records: Record<string, RecordEntry>;
  name: string;
}

const START_MONEY = 5000;

function fresh(): SaveData {
  const first = CARS[0].id;
  return {
    v: 1, money: START_MONEY, cars: { [first]: newOwnedCar(first) }, current: first, career: {}, records: {},
    name: 'Piloto' + Math.floor(Math.random() * 900 + 100),
  };
}

export let save: SaveData = load('save', fresh());
// reparar partidas viejas o incompletas
if (!save.cars[save.current]) save.current = Object.keys(save.cars)[0] ?? CARS[0].id;
if (!save.cars[save.current]) save.cars[save.current] = newOwnedCar(save.current);
for (const id of Object.keys(save.cars)) {
  const base = newOwnedCar(save.cars[id].carId);
  const o = save.cars[id];
  save.cars[id] = {
    ...base, ...o,
    upgrades: { ...base.upgrades, ...o.upgrades },
    tuning: { ...base.tuning, ...o.tuning },
    visual: { ...base.visual, ...o.visual },
    setups: o.setups ?? [],
  };
}

export function persist() { store('save', save); }
export function updateSave(fn: (s: SaveData) => void) { fn(save); persist(); }
export const currentCar = (): OwnedCar => save.cars[save.current];
export function resetSave() { save = fresh(); persist(); }

export const recordKey = (track: string, reversed: boolean, mode: string) => `${track}:${reversed ? 'inv' : 'nor'}:${mode}`;

// ---------- Fantasmas (uno por pista y variante: tu mejor vuelta) ----------
export interface Ghost { lap: number; carId: string; color: string; frames: number[] } // x, y, z, heading cada 1/20 s
export const GHOST_HZ = 20;
export function loadGhost(track: string, reversed: boolean): Ghost | null {
  try {
    const raw = localStorage.getItem(`${PREFIX}ghost.${track}.${reversed ? 'inv' : 'nor'}`);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
export function saveGhost(track: string, reversed: boolean, g: Ghost) {
  try {
    localStorage.setItem(`${PREFIX}ghost.${track}.${reversed ? 'inv' : 'nor'}`,
      JSON.stringify({ ...g, frames: g.frames.map(v => Math.round(v * 100) / 100) }));
  } catch { /* sin espacio */ }
}

// ---------- Ajustes ----------
export type Quality = 'low' | 'medium' | 'high';
export interface Settings {
  quality: Quality;
  resScale: number; // 0.5..1
  shadows: boolean;
  fpsMax: number; // 0 = sin límite
  volMaster: number; volMusic: number; volEngine: number; volSfx: number;
  autoGear: boolean;
  countersteer: number; // 0..1
  arcade: boolean; // manejo arcade (estilo juego de mundo abierto) o simulación
  camera: 'chase' | 'hood' | 'free';
  showMinimap: boolean;
  showGhost: boolean;
}
const DEFAULT_SETTINGS: Settings = {
  quality: 'medium', resScale: 1, shadows: true, fpsMax: 0,
  volMaster: 0.8, volMusic: 0.5, volEngine: 0.8, volSfx: 0.8,
  autoGear: true, countersteer: 0.5, arcade: true, camera: 'chase', showMinimap: true, showGhost: true,
};
export let settings: Settings = { ...DEFAULT_SETTINGS, ...load<Partial<Settings>>('settings', {}) };
export function saveSettings(s: Partial<Settings>) {
  settings = { ...settings, ...s };
  store('settings', settings);
}

export { load as loadKey, store as storeKey };
