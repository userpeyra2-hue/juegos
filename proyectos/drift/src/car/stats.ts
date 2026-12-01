// Del auto que tiene el jugador (motor, mejoras, neumáticos, tuning) a los parámetros de la física,
// y las barras de stats y el PI (índice de rendimiento) que se ven en el garage.
import { carDef, engineDef, PARTS } from '../data/index.ts';
import type { CarDef, EngineId, OwnedCar, Tuning, UpgradeId, Visual } from '../types.ts';
import { UPGRADES } from '../types.ts';
import { curveTorque, type VehicleParams } from '../physics/vehicle.ts';

const DEG = Math.PI / 180;

export function defaultTuning(car: CarDef): Tuning {
  return {
    pressureF: 30, pressureR: 30, camberF: -2, camberR: -1, toeF: 0, toeR: 0.1,
    springF: 5, springR: 5, damperF: 5, damperR: 5, arbF: 5, arbR: 5,
    finalDrive: car.finalDrive, gearSpread: 1, diffType: 'lsd', diffLock: 0.5,
    steerAngle: car.steerAngle, brakeBias: 0.62,
  };
}

export function defaultVisual(car: CarDef): Visual {
  return {
    color1: car.color, color2: '#22262e', finish: 'gloss',
    frontBumper: 0, rearBumper: 0, skirts: 0, spoiler: 0, hood: 0,
    wheel: 0, wheelColor: '#c9ced6', wheelSize: 17, rideHeight: 0, camber: 0, tint: 0.35,
    headlight: '#fff6e0', underglow: '', decals: [],
  };
}

export function newOwnedCar(carId: string): OwnedCar {
  const car = carDef(carId);
  const upgrades = Object.fromEntries(UPGRADES.map(u => [u, 0])) as Record<UpgradeId, number>;
  return { carId, engine: car.engine, upgrades, tires: 'street', tuning: defaultTuning(car), visual: defaultVisual(car), setups: [] };
}

/** Rango permitido de cada ajuste de tuning. */
export const TUNING_RANGES: Record<Exclude<keyof Tuning, 'diffType'>, [number, number, number]> = {
  pressureF: [20, 40, 0.5], pressureR: [20, 40, 0.5],
  camberF: [-6, 1, 0.1], camberR: [-5, 1, 0.1],
  toeF: [-1, 1, 0.05], toeR: [-1, 1, 0.05],
  springF: [1, 10, 0.5], springR: [1, 10, 0.5], damperF: [1, 10, 0.5], damperR: [1, 10, 0.5],
  arbF: [1, 10, 0.5], arbR: [1, 10, 0.5],
  finalDrive: [2.6, 5.5, 0.05], gearSpread: [0.8, 1.2, 0.01], diffLock: [0, 1, 0.05],
  steerAngle: [30, 70, 1], brakeBias: [0.4, 0.75, 0.01],
};

function totalMass(owned: OwnedCar) {
  const car = carDef(owned.carId);
  const eng = engineDef(owned.engine);
  return (car.mass + eng.mass) * (1 - 0.04 * owned.upgrades.weight);
}

export function buildParams(owned: OwnedCar): VehicleParams {
  const car = carDef(owned.carId);
  const eng = engineDef(owned.engine);
  const stock = engineDef(car.engine);
  const up = owned.upgrades;
  const t = owned.tuning;
  // reparto de peso con el motor nuevo
  const mStock = car.mass + stock.mass;
  const dM = eng.mass - stock.mass;
  const engFront = car.enginePos < 0 ? 0.85 : 0.25;
  const wf = Math.min(0.62, Math.max(0.36, (car.weightFront * mStock + dM * engFront) / (mStock + dM)));
  const mass = totalMass(owned);
  const L = car.wheelbase;
  const a = L * (1 - wf), b = L * wf;
  // motor con mejoras
  const isElectric = !!eng.electric;
  let powerMul = car.engineTune * (1 + 0.03 * up.exhaust + 0.03 * up.intake + 0.04 * up.ecu);
  let boost = eng.turbo?.boost ?? 0, lag = eng.turbo?.lag ?? 0.6;
  if (isElectric) powerMul *= 1 + 0.05 * up.turbo;
  else if (eng.turbo) { boost += 0.12 * up.turbo; lag += 0.04 * up.turbo; }
  else if (up.turbo > 0) { boost = 0.1 * up.turbo; lag = 0.65; }
  const redline = eng.redline + (isElectric ? 0 : 150 * up.ecu);
  const curve = eng.curve.map(([r, tq]) => [r, tq * powerMul] as [number, number]);
  if (!isElectric && up.ecu > 0) curve.push([redline, curve[curve.length - 1][1] * 0.92]);
  // neumáticos y tuning
  const tire = PARTS.tires[owned.tires];
  const susp = 1 + 0.02 * up.suspension;
  const pressureGrip = (pr: number) => 1 - ((pr - 30) / 10) ** 2 * 0.08;
  const camberGrip = (cb: number) => 1 + 0.025 * Math.min(-cb, 3) - 0.035 * Math.max(0, -cb - 3) - 0.05 * Math.max(0, cb);
  const base = 1.05 * car.grip * susp;
  const gears = isElectric ? [1] : car.gears.map((g, i, arr) => {
    const mid = arr[Math.floor(arr.length / 2)];
    return mid * Math.pow(g / mid, t.gearSpread);
  });
  const final = isElectric ? 7.6 * (t.finalDrive / car.finalDrive) : t.finalDrive;
  const steerMax = Math.min(t.steerAngle, car.steerAngle + 18) * DEG;
  const lockMax = 0.45 + 0.14 * up.diff;
  const spring = (t.springF + t.springR) / 2, damper = (t.damperF + t.damperR) / 2;
  return {
    mass, iz: mass * ((a * a + b * b) / 2 + 0.35), a, b,
    track: car.track, cgh: car.cgHeight * (1 - 0.02 * up.suspension), radius: car.wheelRadius,
    steerMax, gears, reverse: 3.3, final,
    shiftTime: 0.24 - 0.04 * up.gearbox,
    engine: {
      curve, idle: eng.idle, redline, inertia: eng.inertia, turboBoost: isElectric ? 0 : boost, turboLag: lag,
      electric: eng.electric, surface: eng.surface,
    },
    diff: t.diffType, diffLock: Math.min(lockMax, t.diffLock),
    brakeTorque: mass * 3.3 * (1 + 0.12 * up.brakes), brakeBias: t.brakeBias, handbrakeTorque: 3200,
    muF: base * pressureGrip(t.pressureF) * camberGrip(t.camberF),
    muR: base * pressureGrip(t.pressureR) * camberGrip(t.camberR),
    surfaceGrip: tire.grip, falloff: tire.falloff,
    alphaPeakF: 7.5 * DEG * (1 - (t.pressureF - 30) * 0.01), alphaPeakR: 8.5 * DEG * (1 - (t.pressureR - 30) * 0.01),
    kappaPeak: 0.1,
    toeF: t.toeF * DEG, toeR: t.toeR * DEG,
    rollFront: Math.min(0.72, Math.max(0.28, 0.5 + (t.arbF - t.arbR) * 0.03 + (t.springF - t.springR) * 0.012)),
    transferRate: 5 + spring * 0.9 + damper * 0.6 + up.suspension,
    rollGain: Math.max(0.02, 0.085 - spring * 0.005 - up.suspension * 0.006),
    dragK: 0.5 * 1.2 * car.dragCoef * 2.0 * (1 + (owned.visual.spoiler > 0 ? 0.05 : 0)),
    length: car.body.length, width: car.body.width,
  };
}

// ---------- Stats para mostrar ----------
export interface CarStats {
  kw: number; hp: number; torque: number; mass: number; weightFront: number;
  topSpeed: number; // km/h
  bars: { power: number; weight: number; grip: number; accel: number; speed: number; drift: number };
  pi: number;
  cls: 'D' | 'C' | 'B' | 'A' | 'S';
}

export function computeStats(owned: OwnedCar): CarStats {
  const p = buildParams(owned);
  const e = p.engine;
  let kw = 0, torque = 0;
  for (let rpm = Math.max(500, e.idle); rpm <= e.redline; rpm += 100) {
    const tq = curveTorque(e, rpm) * (1 + e.turboBoost);
    torque = Math.max(torque, tq);
    kw = Math.max(kw, (tq * rpm) / 9549);
  }
  const vDrag = Math.cbrt((kw * 1000 * 0.85) / p.dragK);
  const topRatio = p.gears[p.gears.length - 1] * p.final;
  const vGear = ((e.redline / 60) * 2 * Math.PI / topRatio) * p.radius;
  const top = Math.min(vDrag, vGear) * 3.6;
  const kwPerTon = kw / (p.mass / 1000);
  const mu = (p.muF + p.muR) / 2;
  const clamp = (v: number) => Math.max(0.3, Math.min(10, v));
  const drift = clamp((PARTS.tires[owned.tires].falloff - 0.6) * 18 + (p.steerMax / DEG - 35) * 0.12 + Math.min(4, kwPerTon / 45) + (p.diff === 'open' ? -1 : p.diff === 'locked' ? 1 : 0.5));
  const bars = {
    power: clamp(kw / 42),
    weight: clamp(10 - (p.mass - 850) / 110),
    grip: clamp((mu - 0.85) * 22 + 2),
    accel: clamp(kwPerTon / 32),
    speed: clamp((top - 150) / 16),
    drift,
  };
  const pi = Math.round(Math.max(100, Math.min(999, 100 + kwPerTon * 1.5 + (mu - 1.0) * 500 + (top - 200) * 0.8 + bars.drift * 5)));
  const cls = pi < 400 ? 'D' : pi < 500 ? 'C' : pi < 600 ? 'B' : pi < 700 ? 'A' : 'S';
  return { kw, hp: kw * 1.341, torque, mass: p.mass, weightFront: p.b / (p.a + p.b), topSpeed: top, bars, pi, cls };
}

export const CLASS_ORDER = ['D', 'C', 'B', 'A', 'S'] as const;
export const classAllowed = (cls: string, max: string) => CLASS_ORDER.indexOf(cls as never) <= CLASS_ORDER.indexOf(max as never);

export function engineSwapCost(id: EngineId, current: EngineId) {
  return id === current ? 0 : engineDef(id).price;
}
