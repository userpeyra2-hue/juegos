// Niveles oficiales: se cargan desde levels/official/*.json (mismo formato que el editor).
import type { Difficulty, LevelData } from '../engine/types.ts';
import { parseLevel } from './schema.ts';

const files = import.meta.glob('../../levels/official/*.json', { eager: true, import: 'default' }) as Record<string, unknown>;

export interface OfficialLevel { key: string; num: number; level: LevelData }

export const OFFICIAL: OfficialLevel[] = Object.entries(files)
  .map(([path, json]) => {
    const num = Number(path.match(/(\d+)\.json$/)?.[1] ?? 0);
    const r = parseLevel(json);
    if (!r.ok) throw new Error(`Nivel oficial ${num} inválido: ${r.error}`);
    return { key: `official:${String(num).padStart(2, '0')}`, num, level: r.level };
  })
  .sort((a, b) => a.num - b.num);

export const DIFFICULTY: Record<Difficulty, { label: string; color: string; face: string }> = {
  facil: { label: 'Fácil', color: '#5dff8a', face: '◡' },
  normal: { label: 'Normal', color: '#4dc3ff', face: '‿' },
  dificil: { label: 'Difícil', color: '#ffe14d', face: '︵' },
  'mas-dificil': { label: 'Más difícil', color: '#ff9a3d', face: '︿' },
  insano: { label: 'Insano', color: '#ff6bd6', face: '✕' },
  demon: { label: 'Demon', color: '#ff3b3b', face: '▼' },
};
