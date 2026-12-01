// Modo carrera: escalera de eventos por país. Cada país tiene 4 eventos (el último en su pista
// icónica); aprobar 2 (nota B o mejor)
// desbloquea el siguiente país. Los premios en dinero dependen de la nota (solo se cobra la mejora).
import type { GameMode } from '../types.ts';
import type { Grade } from './scoring.ts';
import { save, updateSave } from '../save.ts';
import { finalTrack, trackDef } from '../data/index.ts';

export const CAREER_ORDER = ['ar', 'br', 'mx', 'la', 'ca', 'es', 'pt', 'it', 'ng', 'au'];

/** `track`: pista donde se corre (si no es la principal del país) */
export interface CareerEvent { mode: GameMode; reversed: boolean; laps: number; name: string; track?: string }
export function careerEvents(countryId: string): CareerEvent[] {
  const def = trackDef(countryId);
  const fin = finalTrack(countryId);
  // las carreras son contra 5 pilotos de la IA: 1º = S, 2º = A, 3º = B (aprueba), 4º o peor = C
  const list: CareerEvent[] = [
    { mode: 'race', reversed: false, laps: def.laps, name: 'Carrera' },
    { mode: 'race', reversed: true, laps: def.laps, name: 'Carrera (invertida)' },
    { mode: 'tandem', reversed: false, laps: 1, name: 'Tándem contra la IA' },
  ];
  // la última carrera del país es en su lugar icónico
  if (fin) list.push({ mode: 'race', reversed: false, laps: fin.laps, name: 'Gran final', track: fin.id });
  return list;
}

/** País al que pertenece una pista (la icónica cuenta como su país). */
export const countryOf = (trackId: string) => trackDef(trackId).parent ?? trackId;

/** Dificultad de la IA en cada país de la carrera (va subiendo; la final es un poco más difícil). */
export const careerDifficulty = (countryId: string, event = 0) =>
  0.15 + Math.max(0, CAREER_ORDER.indexOf(countryId)) * 0.085 + (careerEvents(countryId)[event]?.track ? 0.04 : 0);

const GRADE_MUL: Record<Grade, number> = { S: 1.6, A: 1.25, B: 1, C: 0.15 };
const GRADE_RANK: Record<Grade, number> = { C: 0, B: 1, A: 2, S: 3 };
export const passes = (g?: Grade) => !!g && GRADE_RANK[g] >= 1;

export const baseReward = (trackId: string) => 2200 + CAREER_ORDER.indexOf(trackId) * 900;
export const rewardFor = (trackId: string, g: Grade) => Math.round(baseReward(trackId) * GRADE_MUL[g] / 50) * 50;

export function passedCount(trackId: string) {
  const r = save.career[trackId] ?? {};
  return Object.values(r).filter(g => passes(g)).length;
}

export function isUnlocked(trackId: string) {
  if (trackId === 'test') return true;
  const k = CAREER_ORDER.indexOf(countryOf(trackId));
  if (k <= 0) return true;
  return passedCount(CAREER_ORDER[k - 1]) >= 2;
}

/** Registra el resultado y devuelve el dinero ganado (0 si no mejoraste la nota). */
export function recordCareer(trackId: string, event: number, g: Grade): { money: number; unlocked: string | null; improved: boolean } {
  const prev = save.career[trackId]?.[event];
  const improved = !prev || GRADE_RANK[g] > GRADE_RANK[prev];
  if (!improved) return { money: 0, unlocked: null, improved };
  const wasUnlocked = CAREER_ORDER.map(isUnlocked);
  const money = rewardFor(trackId, g) - (prev ? rewardFor(trackId, prev) : 0);
  updateSave(s => {
    s.career[trackId] = { ...(s.career[trackId] ?? {}), [event]: g };
    s.money += money;
  });
  const nowUnlocked = CAREER_ORDER.findIndex((id, i) => !wasUnlocked[i] && isUnlocked(id));
  return { money, unlocked: nowUnlocked >= 0 ? CAREER_ORDER[nowUnlocked] : null, improved };
}

/** Premio chico por correr fuera de la carrera. */
export const freeReward = (g: Grade) => ({ S: 900, A: 600, B: 350, C: 100 })[g];
