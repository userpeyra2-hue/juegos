import { describe, expect, it } from 'vitest';
import { Track, SHOULDER } from '../src/track/track.ts';
import tracks from '../src/data/tracks.json';
import type { TrackDef } from '../src/types.ts';

const defs = tracks as unknown as TrackDef[];

describe('pistas', () => {
  it('hay 10 países + la pista de prueba', () => {
    expect(defs.filter(d => d.id !== 'test').length).toBe(10);
  });

  for (const def of defs) {
    for (const rev of [false, true]) {
      it(`${def.id}${rev ? ' (invertida)' : ''}: no se cruza consigo misma y las curvas se pueden tomar`, () => {
        const t = new Track(def, rev);
        expect(t.length).toBeGreaterThan(700);
        // ningún tramo lejano en recorrido puede estar pegado (muros superpuestos)
        let worst = Infinity, wi = 0, wj = 0;
        for (let i = 0; i < t.n; i += 2) {
          for (let j = i + 2; j < t.n; j += 2) {
            const along = Math.min(t.ahead(i, j), t.ahead(j, i));
            if (along < 60) continue;
            const d = Math.hypot(t.x[i] - t.x[j], t.z[i] - t.z[j]) - (t.half[i] + t.half[j] + 2 * SHOULDER);
            if (d < worst) { worst = d; wi = i; wj = j; }
          }
        }
        expect(worst, `muros pegados cerca de (${t.x[wi].toFixed(0)},${t.z[wi].toFixed(0)}) y (${t.x[wj].toFixed(0)},${t.z[wj].toFixed(0)})`).toBeGreaterThan(4);
        // radio mínimo razonable para un auto
        let maxK = 0;
        for (let i = 0; i < t.n; i++) maxK = Math.max(maxK, Math.abs(t.curv[i]));
        expect(1 / maxK).toBeGreaterThan(8);
        // pendiente máxima
        let grade = 0;
        for (let i = 0; i < t.n; i++) grade = Math.max(grade, Math.abs(t.y[(i + 1) % t.n] - t.y[i]));
        expect(grade).toBeLessThan(0.2);
        expect(t.zones.length).toBeGreaterThan(def.id === 'test' ? 1 : 2);
      });
    }
  }

  it('la consulta de posición devuelve el desvío lateral correcto', () => {
    const t = new Track(defs.find(d => d.id === 'test')!);
    const p = t.point(100, 5);
    const q = t.query(p.x, p.z);
    expect(Math.abs(q.d - 5)).toBeLessThan(0.3);
    expect(q.onRoad).toBe(true);
  });
});
