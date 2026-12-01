// Persistencia en localStorage: récords, ajustes, perfil y niveles propios.
import type { LevelData, Mode } from './engine/types.ts';

const PREFIX = 'pulso.';

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}
export function save(key: string, value: unknown) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* sin espacio */ }
}

// ---------- Ajustes ----------
export interface Settings {
  musicVolume: number;
  sfxVolume: number;
  audioOffsetMs: number;
  showHitboxes: boolean;
  showFps: boolean;
  keyClick: boolean;
  keys: KeyBinds;
}
/** Teclas configurables (KeyboardEvent.code; '' = sin asignar). */
export interface KeyBinds {
  jump: string[]; // hasta 3
  pause: string;
  checkpoint: string;
  removeCheckpoint: string;
  restart: string;
}
export const DEFAULT_KEYS: KeyBinds = {
  jump: ['Space', 'ArrowUp', 'KeyW'], pause: 'KeyP', checkpoint: 'KeyZ', removeCheckpoint: 'KeyX', restart: 'KeyR',
};
const DEFAULT_SETTINGS: Settings = {
  musicVolume: 0.7, sfxVolume: 0.8, audioOffsetMs: 0, showHitboxes: false, showFps: false,
  keyClick: true, keys: DEFAULT_KEYS,
};
export let settings: Settings = load('settings', DEFAULT_SETTINGS);
{
  // Migración desde los ajustes viejos (keySpace/keyUp/keyW) y teclas incompletas.
  const old = settings as unknown as Record<string, unknown>;
  const k = { ...DEFAULT_KEYS, ...(settings.keys ?? {}) };
  if (!old.keys && ('keySpace' in old || 'keyUp' in old || 'keyW' in old)) {
    k.jump = [old.keySpace !== false ? 'Space' : '', old.keyUp !== false ? 'ArrowUp' : '', old.keyW !== false ? 'KeyW' : ''];
  }
  k.jump = [0, 1, 2].map(i => (Array.isArray(k.jump) ? k.jump[i] : '') ?? '');
  delete old.keySpace; delete old.keyUp; delete old.keyW;
  settings = { ...settings, keys: k };
}
export function saveSettings(s: Partial<Settings>) {
  settings = { ...settings, ...s };
  save('settings', settings);
}

// ---------- Perfil (íconos y colores) ----------
export interface Profile {
  name: string;
  icons: Record<Mode, number>;
  color1: string;
  color2: string;
}
const DEFAULT_PROFILE: Profile = {
  name: 'Jugador' + Math.floor(Math.random() * 900 + 100),
  icons: { cube: 0, ship: 0, ball: 0, ufo: 0, wave: 0, robot: 0 },
  color1: '#5dff8a',
  color2: '#4dc3ff',
};
export let profile: Profile = load('profile', DEFAULT_PROFILE);
if (!localStorage.getItem(PREFIX + 'profile')) save('profile', profile);
export function saveProfile(p: Partial<Profile>) {
  profile = { ...profile, ...p };
  save('profile', profile);
}

// ---------- Récords ----------
export interface LevelRecord {
  best: number; // % máximo en modo normal
  practiceBest: number;
  attempts: number;
  coins: number; // máscara de bits
  completed: boolean;
}
const EMPTY_RECORD: LevelRecord = { best: 0, practiceBest: 0, attempts: 0, coins: 0, completed: false };
let records: Record<string, LevelRecord> = load('records', {});
export const getRecord = (key: string): LevelRecord => ({ ...EMPTY_RECORD, ...records[key] });
export function updateRecord(key: string, fn: (r: LevelRecord) => void) {
  const r = getRecord(key);
  fn(r);
  records = { ...records, [key]: r };
  save('records', records);
}

// ---------- Niveles propios (editor) ----------
export interface SavedLevel { key: string; updated: number; data: LevelData }
export function listMyLevels(): SavedLevel[] {
  const all = load<Record<string, SavedLevel>>('mylevels', {});
  return Object.values(all).sort((a, b) => b.updated - a.updated);
}
export function saveMyLevel(key: string, data: LevelData) {
  const all = load<Record<string, SavedLevel>>('mylevels', {});
  all[key] = { key, updated: Date.now(), data };
  save('mylevels', all);
}
export function deleteMyLevel(key: string) {
  const all = load<Record<string, SavedLevel>>('mylevels', {});
  delete all[key];
  save('mylevels', all);
}
export const newLevelKey = () => 'custom:' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
