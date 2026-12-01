import { describe, expect, it } from 'vitest';
import { Track } from '../src/track/track.ts';
import { trackDef, CARS } from '../src/data/index.ts';
import { buildParams, computeStats, newOwnedCar } from '../src/car/stats.ts';
import { cloneState, createState, stepCar, TPS, type Controls, NO_CONTROLS } from '../src/physics/vehicle.ts';

// óvalo largo para pruebas en recta
const track = new Track({ ...trackDef('test'), points: [[0, 0, 0, 40, 'asphalt'], [400, 0, 0], [1200, 0, 0], [1600, 0, 0], [1700, -150, 0], [1600, -300, 0], [0, -300, 0], [-100, -150, 0]] });
const gridAt = (i: number) => ({ ...track.point(i), heading: track.headingAt(i), i });
const assist = { autoGear: true, countersteer: 0.6 };

function run(carId: string, seconds: number, ctl: (t: number, s: ReturnType<typeof createState>) => Partial<Controls>, as: typeof assist & { arcade?: boolean } = assist) {
  const p = buildParams(newOwnedCar(carId));
  const s = createState(track, gridAt(150));
  const log: { t: number; kmh: number; slip: number; gear: number; rpm: number }[] = [];
  for (let k = 0; k < seconds * TPS; k++) {
    const t = k / TPS;
    stepCar(s, p, { ...NO_CONTROLS, ...ctl(t, s) }, as, track);
    if (k % 12 === 0) log.push({ t, kmh: s.speed * 3.6, slip: s.slipAngle * 57.3, gear: s.gear, rpm: s.engineW * 9.549 });
  }
  return { s, log };
}

describe('física', () => {
  it('acelera de 0 a 100 km/h en un tiempo razonable con todos los autos', () => {
    for (const car of CARS) {
      const { log } = run(car.id, 14, () => ({ throttle: 1 }));
      const hit = log.find(l => l.kmh >= 100);
      expect(hit, `${car.id} nunca llegó a 100 (max ${Math.max(...log.map(l => l.kmh)).toFixed(0)})`).toBeTruthy();
      expect(hit!.t, car.id).toBeLessThan(11);
      expect(hit!.t, car.id).toBeGreaterThan(2.5);
    }
  });

  it('frena hasta detenerse', () => {
    let min = 99;
    run('hibiki', 10, (t, s) => { if (t > 5) min = Math.min(min, s.speed); return t < 5 ? { throttle: 1 } : { brake: 1 }; });
    expect(min).toBeLessThan(0.5);
  });

  it('el freno de mano con volante inicia un derrape', () => {
    let maxSlip = 0;
    run('hibiki', 9, (t, s) => {
      if (t > 4.5) maxSlip = Math.max(maxSlip, Math.abs(s.slipAngle) * 57.3);
      if (t < 4) return { throttle: 1 };
      if (t < 4.6) return { throttle: 0.6, steer: -1, handbrake: 1 };
      return { throttle: 0.8, steer: -0.3 };
    });
    expect(maxSlip).toBeGreaterThan(20);
  });

  it('se puede sostener un derrape con acelerador', () => {
    // conductor simple: apunta a ~30° de derrape dosificando acelerador y volante
    let drifting = 0;
    run('hibiki', 14, (t, s) => {
      const slip = s.slipAngle * 57.3;
      if (t < 4) return { throttle: 1 };
      if (t < 4.5) return { throttle: 1, steer: -1, handbrake: 1 };
      if (Math.abs(slip) > 15 && s.speed > 6) drifting += 1 / TPS;
      const e = 30 + slip; // derrape a la izquierda: el ángulo es negativo
      return { throttle: Math.max(0.3, Math.min(1, 0.65 + e * 0.03 - s.yawRate * 0.2)), steer: Math.max(-1, Math.min(1, -0.35 - e * 0.025 + (s.yawRate - 0.9) * 0.6)) };
    });
    expect(drifting).toBeGreaterThan(3);
  });

  const arcade = { ...assist, arcade: true };
  it('arcade: a fondo con volante entero el auto dobla sin cruzarse', () => {
    for (const car of CARS) {
      let maxSlip = 0;
      run(car.id, 9, (t, s) => {
        if (t > 4.2 && s.wallGap > 3) maxSlip = Math.max(maxSlip, Math.abs(s.slipAngle) * 57.3);
        return t < 4 ? { throttle: 1 } : { throttle: 1, steer: -1 };
      }, arcade);
      expect(maxSlip, car.id).toBeLessThan(14);
    }
  });

  it('arcade: derrape tipo kart que dobla sin perder velocidad, carga turbo y al soltar se endereza', () => {
    let drifting = 0, vIn = 0, vOut = 0, boost = 0, after = 99;
    run('hibiki', 9, (t, s) => {
      const slip = Math.abs(s.slipAngle) * 57.3;
      if (t < 4) { vIn = s.speed; return { throttle: 1 }; }
      if (t < 6.2) {
        if (t > 4.5 && slip > 12) drifting += 1 / TPS;
        vOut = s.speed;
        return { throttle: 1, drift: 1, steer: -0.4 };
      }
      boost = Math.max(boost, s.boostTime);
      if (t > 6.55 && t < 6.65) after = Math.min(after, slip);
      return { throttle: 1 };
    }, arcade);
    expect(drifting).toBeGreaterThan(1.2);
    expect(vOut).toBeGreaterThan(vIn * 0.85);
    expect(boost).toBeGreaterThan(0.5);
    expect(after).toBeLessThan(8);
  });

  it('arcade: el derrape no hace saltar el auto y entra de a poco', () => {
    let maxLift = 0, slipEarly = 0, slipLate = 0, maxYawJump = 0, prevYaw = 0;
    run('hibiki', 7, (t, s) => {
      if (t < 4) { prevYaw = s.yawRate; return { throttle: 1 }; }
      maxLift = Math.max(maxLift, s.vy);
      if (t < 5.5) maxYawJump = Math.max(maxYawJump, Math.abs(s.yawRate - prevYaw)); // (después choca contra el muro de la pista de prueba)
      prevYaw = s.yawRate;
      const slip = Math.abs(s.slipAngle) * 57.3;
      if (t > 4.18 && t < 4.22) slipEarly = slip;
      if (t > 5.4 && t < 5.45) slipLate = slip;
      return { throttle: 1, drift: 1, steer: -0.6 };
    }, arcade);
    expect(maxLift).toBeLessThan(0.5); // sin salto
    expect(slipEarly).toBeLessThan(10); // a los 0.2 s todavía no está cruzado
    expect(slipLate).toBeGreaterThan(15); // después sí derrapa
    expect(maxYawJump).toBeLessThan(0.06); // sin tirones de un paso a otro
  });

  it('es determinista', () => {
    const p = buildParams(newOwnedCar('kumo'));
    const a = createState(track, gridAt(150));
    const ctl = (k: number): Controls => ({ ...NO_CONTROLS, throttle: 1, steer: Math.sin(k / 50), handbrake: k % 300 < 30 ? 1 : 0 });
    for (let k = 0; k < 600; k++) stepCar(a, p, ctl(k), assist, track);
    const b = cloneState(a), c = cloneState(a);
    for (let k = 600; k < 1200; k++) { stepCar(b, p, ctl(k), assist, track); stepCar(c, p, ctl(k), assist, track); }
    expect(b.x).toBe(c.x);
    expect(b.heading).toBe(c.heading);
    expect(b.engineW).toBe(c.engineW);
  });

  it('los stats y el PI cambian con las mejoras', () => {
    const o = newOwnedCar('hibiki');
    const before = computeStats(o);
    o.upgrades.turbo = 4; o.upgrades.ecu = 4; o.upgrades.weight = 4;
    const after = computeStats(o);
    expect(after.kw).toBeGreaterThan(before.kw * 1.2);
    expect(after.pi).toBeGreaterThan(before.pi);
    for (const car of CARS) {
      const st = computeStats(newOwnedCar(car.id));
      console.log(car.id, st.cls, st.pi, Math.round(st.hp) + 'hp', Math.round(st.topSpeed) + 'km/h', Math.round(st.mass) + 'kg');
    }
  });
});
