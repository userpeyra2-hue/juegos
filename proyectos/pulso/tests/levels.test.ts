import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseLevel } from '../src/level/schema.ts';
import { World } from '../src/engine/world.ts';
import { replay, solve } from '../src/engine/solver.ts';
import type { Difficulty } from '../src/engine/types.ts';

const dir = join(__dirname, '..', 'levels', 'official');
const files = readdirSync(dir).filter(f => f.endsWith('.json')).sort();
const REACTION: Record<Difficulty, number> = { facil: 15, normal: 12, dificil: 10, 'mas-dificil': 8, insano: 7, demon: 6 };

describe('niveles oficiales', () => {
  it('hay 12 niveles', () => expect(files.length).toBe(12));

  for (const f of files) {
    it(`${f} cumple el schema y el bot lo completa`, () => {
      const r = parseLevel(readFileSync(join(dir, f), 'utf8'));
      if (!r.ok) throw new Error(r.error);
      const world = new World(r.level);
      expect(world.coinCount).toBe(3);
      const D = REACTION[r.level.meta.difficulty ?? 'normal'];
      const sol = solve(world, { decisionTicks: D });
      expect(sol.ok).toBe(true);
      // La solución reproducida da exactamente el mismo resultado (determinismo)
      const end = replay(world, sol.inputs, D);
      expect(end.won).toBe(true);
    });
  }

  it('el schema rechaza objetos desconocidos y JSON roto', () => {
    expect(parseLevel('{').ok).toBe(false);
    const bad = { version: 1, meta: { name: 'x', author: 'y', songId: 'pulso-01', speed: 'normal', mode: 'cube', colors: { bg: '#000', ground: '#fff' } }, objects: [{ id: 1, type: 'cosa-rara', x: 0, y: 0 }] };
    const r = parseLevel(bad);
    expect(r.ok).toBe(false);
  });
});
