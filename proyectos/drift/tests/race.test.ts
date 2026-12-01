import { describe, expect, it } from 'vitest';
import { Track } from '../src/track/track.ts';
import { COUNTRY_TRACKS } from '../src/data/index.ts';
import { buildParams } from '../src/car/stats.ts';
import { createState, DT, stepCar } from '../src/physics/vehicle.ts';
import { collideCars, hitCircles } from '../src/physics/collide.ts';
import { AIDriver, makeRivals } from '../src/game/racers.ts';
import { referenceLap } from '../src/game/scoring.ts';

describe('carrera de 8 autos de la IA con choques', () => {
  for (const def of COUNTRY_TRACKS) {
    it(`todos completan una vuelta en ${def.id} sin atravesarse`, () => {
      const t = new Track(def);
      const cars = makeRivals(8, 0.5).map((r, k) => ({ s: createState(t, t.gridSlot(k)), p: buildParams(r.car), ai: new AIDriver(r.skill), dist: 0, resets: 0 }));
      const bodies = cars.map(c => ({ s: c.s, p: c.p }));
      const states = cars.map(c => c.s);
      let deepest = 0;
      const limit = referenceLap(t) * 2.6;
      for (let k = 0; k < limit / DT; k++) {
        for (const c of cars) {
          const before = c.s.hint;
          const ctl = c.ai.drive(c.s, t, states, DT);
          if (c.ai.needsReset) { c.ai.needsReset = false; c.resets++; Object.assign(c.s, createState(t, { ...t.point(c.s.hint), heading: t.headingAt(c.s.hint), i: c.s.hint })); }
          stepCar(c.s, c.p, ctl, { autoGear: true, countersteer: 0.5, arcade: true }, t);
          const adv = t.ahead(before, c.s.hint);
          if (adv < t.n / 2) c.dist += adv;
        }
        collideCars(bodies);
        // ¿quedó algún auto metido dentro de otro?
        if (k % 12 === 0) for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++)
          for (const [ax, az, ar] of hitCircles(cars[i].s, cars[i].p)) for (const [bx, bz, br] of hitCircles(cars[j].s, cars[j].p))
            deepest = Math.max(deepest, ar + br - Math.hypot(ax - bx, az - bz));
        if (cars.every(c => c.dist > t.length + 15)) break;
      }
      for (const c of cars) expect(c.dist, `${def.id}: ${c.dist.toFixed(0)} de ${t.length.toFixed(0)} m (reubicado ${c.resets} veces)`).toBeGreaterThan(t.length);
      expect(cars.reduce((a, c) => a + c.resets, 0), def.id).toBeLessThanOrEqual(3);
      expect(deepest, 'autos que se atraviesan').toBeLessThan(0.6);
    });
  }
});
