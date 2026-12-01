import { describe, expect, it } from 'vitest';
import { Track } from '../src/track/track.ts';
import { COUNTRY_TRACKS } from '../src/data/index.ts';
import { buildParams } from '../src/car/stats.ts';
import { createState, DT, stepCar } from '../src/physics/vehicle.ts';
import { AIDriver, makeRivals } from '../src/game/racers.ts';
import { referenceLap } from '../src/game/scoring.ts';

describe('pilotos de la IA', () => {
  for (const def of COUNTRY_TRACKS) for (const reversed of [false, true]) {
    it(`completan una vuelta en ${def.id}${reversed ? ' (invertida)' : ''}`, () => {
      const t = new Track(def, reversed);
      const rivals = makeRivals(3, 0.5);
      const cars = rivals.map((r, k) => ({ s: createState(t, t.gridSlot(k)), p: buildParams(r.car), ai: new AIDriver(r.skill), dist: 0, resets: 0 }));
      const ref = referenceLap(t);
      const states = cars.map(c => c.s);
      const limit = Math.ceil(ref * 2.4);
      for (let k = 0; k < limit / DT; k++) {
        for (const c of cars) {
          const before = c.s.hint;
          const ctl = c.ai.drive(c.s, t, states, DT);
          if (c.ai.needsReset) { c.ai.needsReset = false; c.resets++; Object.assign(c.s, createState(t, { ...t.point(c.s.hint), heading: t.headingAt(c.s.hint), i: c.s.hint })); }
          stepCar(c.s, c.p, ctl, { autoGear: true, countersteer: 0.5, arcade: true }, t);
          const adv = t.ahead(before, c.s.hint);
          if (adv < t.n / 2) c.dist += adv;
        }
        if (cars.every(c => c.dist > t.length + 15)) break;
      }
      for (const c of cars) {
        expect(c.dist, `${def.id}: recorrió ${c.dist.toFixed(0)} de ${t.length.toFixed(0)} m`).toBeGreaterThan(t.length);
        expect(c.resets, def.id).toBeLessThanOrEqual(1);
      }
    });
  }
});
