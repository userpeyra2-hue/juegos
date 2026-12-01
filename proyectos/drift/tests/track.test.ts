import { describe, expect, it } from 'vitest';
import { Track, SHOULDER } from '../src/track/track.ts';
import tracks from '../src/data/tracks.json';
import type { TrackDef } from '../src/types.ts';
import { buildParams, newOwnedCar } from '../src/car/stats.ts';
import { createState, NO_CONTROLS, stepCar, TPS } from '../src/physics/vehicle.ts';

const defs = tracks as unknown as TrackDef[];

describe('pistas', () => {
  it('hay 10 países, cada uno con su pista icónica, + la pista de prueba', () => {
    const main = defs.filter(d => d.id !== 'test' && !d.parent);
    expect(main.length).toBe(10);
    for (const m of main) expect(defs.filter(d => d.parent === m.id).length, m.id).toBe(1);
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

  for (const def of defs.filter(d => d.props?.length)) {
    it(`${def.id}: los obstáculos están sobre la calzada, dejan paso y la línea de la IA los esquiva`, () => {
      for (const rev of [false, true]) {
        const t = new Track(def, rev);
        for (const o of t.obstacles) {
          const q = t.query(o.x, o.z);
          expect(Math.abs(q.d), `${def.id}: ${o.type} fuera de la calle`).toBeLessThan(q.half);
          // la línea ideal pasa lejos del obstáculo en todo su largo
          for (let k = -12; k <= 12; k++) {
            const i = (q.i + k + t.n) % t.n;
            const p = t.point(i, t.lineOff[i]);
            const gap = o.round ? Math.hypot(p.x - o.x, p.z - o.z) - o.r
              : Math.hypot(Math.max(0, Math.abs(p.x - o.x) - o.hw), Math.max(0, Math.abs(p.z - o.z) - o.hd));
            expect(gap, `${def.id}${rev ? ' inv' : ''}: la línea pasa a ${gap.toFixed(2)} m del ${o.type}`).toBeGreaterThan(1);
          }
        }
      }
    });
  }

  it('un auto que va derecho contra el obelisco rebota y no lo atraviesa', () => {
    const def = defs.find(d => d.id === 'ar2')!;
    const t = new Track(def);
    const o = t.obstacles[0];
    const i = t.nearest(o.x, o.z - 0);
    const start = (i - 70 + t.n) % t.n;
    const p = buildParams(newOwnedCar('hibiki'));
    const s = createState(t, { ...t.point(start, 0), heading: t.headingAt(start), i: start });
    let minGap = Infinity, hit = 0;
    for (let k = 0; k < 8 * TPS; k++) {
      stepCar(s, p, { ...NO_CONTROLS, throttle: 1 }, { autoGear: true, countersteer: 0.5 }, t);
      minGap = Math.min(minGap, Math.hypot(s.x - o.x, s.z - o.z) - o.r);
      hit = Math.max(hit, s.wallHit);
    }
    expect(hit).toBeGreaterThan(3);
    expect(minGap).toBeGreaterThan(0.5);
  });

  it('la consulta de posición devuelve el desvío lateral correcto', () => {
    const t = new Track(defs.find(d => d.id === 'test')!);
    const p = t.point(100, 5);
    const q = t.query(p.x, p.z);
    expect(Math.abs(q.d - 5)).toBeLessThan(0.3);
    expect(q.onRoad).toBe(true);
  });
});
