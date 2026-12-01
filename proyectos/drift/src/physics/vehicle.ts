// Física del auto: cuerpo rígido en el plano + altura sobre la pista, a 120 Hz fijos.
// - 4 ruedas con su propia velocidad de giro y neumático combinado (tire.ts)
// - transferencia de peso longitudinal y lateral (con la rapidez que dan muelles y amortiguadores)
// - tracción trasera con diferencial abierto, autoblocante (LSD) o bloqueado
// - motor con curva de torque, turbo con lag, eléctrico que se recalienta, embrague y caja manual/automática
// - freno de mano trasero, contravolante asistido, muros y superficies.
// Todo es determinista: mismo estado + mismas entradas = mismo resultado (lo usa el online).
import type { Surface } from '../types.ts';
import { SURFACE_DRAG, SURFACE_MU, type Track } from '../track/track.ts';
import { tireForce, tireShape, type TireResult, type TireShape } from './tire.ts';
import { collideObstacles } from './collide.ts';

export const TPS = 120;
export const DT = 1 / TPS;
const G = 9.81;

export interface EngineParams {
  curve: [number, number][]; // rpm, Nm (ya multiplicado por mejoras)
  idle: number;
  redline: number;
  inertia: number;
  turboBoost: number; // 0 = sin turbo
  turboLag: number;
  electric: { heatPerKw: number; cool: number; maxTemp: number } | null;
  surface: Record<Surface, number>;
}

export interface VehicleParams {
  mass: number;
  iz: number;
  a: number; // CG → eje delantero
  b: number; // CG → eje trasero
  track: number;
  cgh: number;
  radius: number;
  steerMax: number; // rad
  gears: number[];
  reverse: number;
  final: number;
  shiftTime: number;
  engine: EngineParams;
  diff: 'open' | 'lsd' | 'locked';
  diffLock: number; // 0..1
  brakeTorque: number;
  brakeBias: number;
  handbrakeTorque: number;
  muF: number; muR: number;
  surfaceGrip: Record<Surface, number>;
  falloff: number;
  alphaPeakF: number; alphaPeakR: number;
  kappaPeak: number;
  toeF: number; toeR: number;
  rollFront: number; // fracción de la transferencia lateral que va adelante
  transferRate: number;
  rollGain: number; // ángulo visual por g lateral
  dragK: number;
  length: number; width: number;
}

export interface Controls {
  throttle: number; // 0..1
  brake: number;
  steer: number; // -1..1 (+ = derecha)
  handbrake: number;
  clutch: number; // 0..1 (1 = apretado)
  shiftUp: boolean; // flanco
  shiftDown: boolean;
  drift?: number; // 0..1 botón de derrapar: suelta la cola y apaga la estabilidad
}
export const NO_CONTROLS: Controls = { throttle: 0, brake: 0, steer: 0, handbrake: 0, clutch: 0, shiftUp: false, shiftDown: false, drift: 0 };

export interface DriveAssist {
  autoGear: boolean;
  countersteer: number; // 0..1
  /** Manejo arcade: más agarre, dirección rápida, control de estabilidad y de tracción (se apagan al derrapar). */
  arcade?: boolean;
}

export interface Wheel {
  w: number; // rad/s
  angle: number; // giro acumulado (visual)
  load: number;
  slide: number; // m/s de deslizamiento
  surface: Surface;
  fx: number; fy: number;
  onRoad: boolean;
}

export interface CarState {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  heading: number; // rad; adelante = (sin h, cos h); + = gira a la izquierda
  yawRate: number;
  steer: number; // ángulo de las ruedas delanteras (rad, + = izquierda)
  wheels: Wheel[]; // FL, FR, RL, RR
  engineW: number; // rad/s
  gear: number; // -1 R, 0 N, 1..n
  shiftTimer: number;
  pendingGear: number;
  clutchIn: boolean; // embrague acoplado el paso anterior
  boost: number;
  temp: number;
  axS: number; ayS: number; // aceleraciones suavizadas (transferencia de peso)
  grounded: boolean;
  lastGroundY: number;
  hint: number;
  reverseTimer: number;
  shiftCool: number;
  driftOn: boolean; // el botón de derrapar estaba apretado el paso anterior
  stab: number; // 0..1 cuánto actúa el control de estabilidad (vuelve de a poco al soltar el derrape)
  driftDir: number; // derrape tipo kart: 0 no, +1 hacia la izquierda, -1 hacia la derecha
  driftCharge: number; // segundos de derrape acumulados (turbo al soltar)
  boostTime: number; // turbo activo (s)
  driftT: number; // tiempo desde que empezó el derrape (entrada suave)
  // salidas útiles
  speed: number;
  slipAngle: number; // ángulo de derrape (rad)
  wallHit: number; // velocidad del último golpe contra el muro (m/s), 0 si no hubo
  wallGap: number; // distancia al muro más cercano
  trackD: number;
  limiter: boolean;
}

const WHEEL_I = 1.1; // inercia de cada rueda (kg·m²)

/** Nivel de carga del derrape tipo kart: 0 nada, 1 azul, 2 naranja, 3 violeta. */
export const driftLevel = (charge: number) => (charge >= 2.6 ? 3 : charge >= 1.6 ? 2 : charge >= 0.8 ? 1 : 0);
const BOOST_TIME = [0, 0.7, 1.2, 1.8];
const BOOST_ACCEL = 7; // m/s²

export function createState(track: Track, slot: { x: number; z: number; y: number; heading: number; i: number }): CarState {
  const wheel = (): Wheel => ({ w: 0, angle: 0, load: 0, slide: 0, surface: 'asphalt', fx: 0, fy: 0, onRoad: true });
  void track;
  return {
    x: slot.x, y: slot.y, z: slot.z, vx: 0, vy: 0, vz: 0, heading: slot.heading, yawRate: 0, steer: 0,
    wheels: [wheel(), wheel(), wheel(), wheel()],
    engineW: 0, gear: 1, shiftTimer: 0, pendingGear: 1, clutchIn: true, boost: 0, temp: 20,
    axS: 0, ayS: 0, grounded: true, lastGroundY: slot.y, hint: slot.i, reverseTimer: 0, shiftCool: 0, driftOn: false, stab: 1, driftDir: 0, driftCharge: 0, boostTime: 0, driftT: 0,
    speed: 0, slipAngle: 0, wallHit: 0, wallGap: 99, trackD: 0, limiter: false,
  };
}

export function cloneState(s: CarState): CarState {
  return { ...s, wheels: s.wheels.map(w => ({ ...w })) };
}

/** Torque del motor (Nm) a cierto rpm con la curva del motor. */
export function curveTorque(e: EngineParams, rpm: number): number {
  const c = e.curve;
  if (rpm <= c[0][0]) return c[0][1];
  for (let i = 1; i < c.length; i++) {
    if (rpm <= c[i][0]) {
      const f = (rpm - c[i - 1][0]) / (c[i][0] - c[i - 1][0]);
      return c[i - 1][1] + (c[i][1] - c[i - 1][1]) * f;
    }
  }
  return c[c.length - 1][1];
}

const RPM = 60 / (2 * Math.PI);
const shapeCache = new Map<number, TireShape>();
const tr: TireResult = { fx: 0, fy: 0, slide: 0 };

/** Un paso de 1/120 s. Modifica `s`. */
export function stepCar(s: CarState, p: VehicleParams, c: Controls, assist: DriveAssist, track: Track) {
  const dt = DT;
  let shape = shapeCache.get(p.falloff);
  if (!shape) shapeCache.set(p.falloff, shape = tireShape(p.falloff));
  const sinH = Math.sin(s.heading), cosH = Math.cos(s.heading);
  // adelante f = (sin, cos), izquierda l = (cos, -sin)
  let u = s.vx * sinH + s.vz * cosH;
  let w = s.vx * cosH - s.vz * sinH;
  const speed = Math.hypot(u, w);

  // ---------- botón de derrapar y estabilidad ----------
  const arcade = !!assist.arcade;
  const drift = c.drift ?? 0;
  const held = drift > 0.5;
  if (arcade) {
    // derrape tipo kart: el lado se elige con el volante y se sostiene mientras mantenés el botón;
    // cuanto más largo, más turbo al soltar
    if (held && s.driftDir === 0 && Math.abs(c.steer) > 0.3 && speed > 9 && s.grounded) { s.driftDir = c.steer > 0 ? -1 : 1; s.driftCharge = 0; s.driftT = 0; }
    if (s.driftDir !== 0 && (!held || speed < 6)) {
      const lvl = driftLevel(s.driftCharge);
      if (!held && lvl > 0) s.boostTime = BOOST_TIME[lvl];
      s.driftDir = 0;
      s.driftCharge = 0;
    }
  }
  const sliding = arcade ? s.driftDir !== 0 || c.handbrake > 0.1 : held || c.handbrake > 0.1;
  // la estabilidad se apaga mientras derrapás y vuelve enseguida al soltar (el auto se endereza solo)
  s.stab = sliding ? 0 : Math.min(1, s.stab + dt / (arcade ? 0.35 : 0.7));
  // simulación: al apretar derrapar, un golpe de cola hacia donde estás girando
  if (!arcade && held && !s.driftOn && speed > 6 && s.grounded) s.yawRate += -c.steer * 0.8;
  s.driftOn = held;

  // ---------- pista: altura, superficie, pendiente ----------
  const q = track.query(s.x, s.z, s.hint);
  s.hint = q.i;
  s.trackD = q.d;
  const groundY = q.y;
  s.vy -= G * dt;
  s.y += s.vy * dt;
  if (s.y <= groundY + 0.001) {
    const rate = (groundY - s.lastGroundY) / dt;
    s.y = groundY;
    s.vy = Math.max(s.vy, Math.min(rate, 30));
    s.grounded = true;
  } else {
    s.grounded = s.y - groundY < 0.05;
  }
  s.lastGroundY = groundY;
  const ti = q.i, tn = track.n;
  const grade = (track.y[(ti + 2) % tn] - track.y[(ti - 2 + tn) % tn]) / 4;
  const gradeF = grade * (track.tx[ti] * sinH + track.tz[ti] * cosH); // pendiente en la dirección del auto

  // ---------- cambios ----------
  const nGears = p.gears.length;
  if (s.shiftTimer > 0) {
    s.shiftTimer -= dt;
    if (s.shiftTimer <= 0) s.gear = s.pendingGear;
  }
  const requestShift = (g: number) => {
    if (g === s.gear || s.shiftTimer > 0) return;
    s.pendingGear = g;
    s.shiftTimer = p.shiftTime;
    if (g <= 0) { s.gear = g; s.shiftTimer = 0; }
    s.shiftCool = 0.8;
  };
  let throttle = c.throttle, brake = c.brake;
  if (s.shiftCool > 0) s.shiftCool -= dt;
  if (assist.autoGear && s.shiftCool <= 0) {
    // en reversa, el freno acelera hacia atrás
    if (s.gear === -1) {
      throttle = c.brake; brake = c.throttle;
      if (c.throttle > 0.1 && u > -1) requestShift(1);
    } else {
      const ratio = p.gears[s.gear - 1] * p.final;
      const rpmGround = (Math.max(0, u) / p.radius) * ratio * RPM;
      const rpmNow = s.engineW * RPM;
      if (s.gear < nGears && (rpmGround > p.engine.redline * 0.92 || (rpmNow > p.engine.redline * 0.97 && rpmGround > p.engine.redline * 0.74)) && c.clutch < 0.5) requestShift(s.gear + 1);
      else if (s.gear > 1) {
        const lower = p.gears[s.gear - 2] * p.final;
        const rpmLower = (Math.max(0, u) / p.radius) * lower * RPM;
        if (rpmGround < p.engine.redline * 0.45 && rpmLower < p.engine.redline * 0.85) requestShift(s.gear - 1);
      }
      if (c.brake > 0.3 && c.throttle < 0.1 && u < 0.6) {
        s.reverseTimer += dt;
        if (s.reverseTimer > 0.35) { requestShift(-1); s.reverseTimer = 0; }
      } else s.reverseTimer = 0;
    }
  } else if (!assist.autoGear) {
    if (c.shiftUp) requestShift(s.gear === -1 ? 0 : Math.min(nGears, (s.shiftTimer > 0 ? s.pendingGear : s.gear) + 1));
    if (c.shiftDown) {
      const g = s.shiftTimer > 0 ? s.pendingGear : s.gear;
      if (g > 1) requestShift(g - 1);
      else if (g === 1) requestShift(0);
      else if (g === 0 && Math.abs(u) < 3) requestShift(-1);
    }
  }
  const gear = s.shiftTimer > 0 ? 0 : s.gear;
  const ratio = gear > 0 ? p.gears[gear - 1] * p.final : gear < 0 ? -p.reverse * p.final : 0;

  // ---------- motor ----------
  const e = p.engine;
  const idleW = e.idle / RPM, redW = e.redline / RPM;
  const rpm = s.engineW * RPM;
  // turbo
  if (e.turboBoost > 0) {
    const target = throttle * Math.min(1, Math.max(0, (rpm - 2200) / 2600));
    s.boost += (target - s.boost) * Math.min(1, dt / (target > s.boost ? e.turboLag : 0.25));
  }
  let derate = 1;
  if (e.electric) {
    derate = 1 - Math.min(0.6, Math.max(0, (s.temp - e.electric.maxTemp * 0.7) / (e.electric.maxTemp * 0.3)) * 0.6);
  }
  const surfaceMul = e.surface[s.wheels[2].surface] * 0.5 + e.surface[s.wheels[3].surface] * 0.5;
  s.limiter = s.engineW >= redW;
  // control de tracción (arcade): no deja patinar las ruedas traseras salvo que estés derrapando
  if (arcade && s.stab > 0.5 && throttle > 0 && s.gear > 0 && u > 6) {
    const rw = ((s.wheels[2].w + s.wheels[3].w) / 2) * p.radius;
    const sr = (rw - u) / Math.max(4, Math.abs(u));
    if (sr > 0.12) throttle *= Math.max(0.4, 1 - (sr - 0.12) * 4 * s.stab);
  }
  if (s.shiftTimer > 0) throttle = 0; // al cambiar se levanta el pie
  let te = curveTorque(e, rpm) * (1 + e.turboBoost * s.boost) * derate * surfaceMul * throttle;
  if (s.limiter) te = 0;
  const peak = e.curve.reduce((m, k) => Math.max(m, k[1]), 0);
  // ralentí: el motor nunca baja del ralentí (salvo el eléctrico)
  const clutchPedal = Math.max(c.clutch, s.shiftTimer > 0 ? 1 : 0);
  const engaged = ratio !== 0 && clutchPedal < 0.5;

  // ---------- cargas (transferencia de peso) ----------
  const L = p.a + p.b;
  const rate = Math.min(1, dt * p.transferRate);
  const m = p.mass;
  const fzF = (m * G * p.b) / L - (m * s.axS * p.cgh) / L;
  const fzR = (m * G * p.a) / L + (m * s.axS * p.cgh) / L;
  const dLat = (m * s.ayS * p.cgh) / p.track;
  const loads = [
    fzF / 2 - dLat * p.rollFront, fzF / 2 + dLat * p.rollFront,
    fzR / 2 - dLat * (1 - p.rollFront), fzR / 2 + dLat * (1 - p.rollFront),
  ];

  // ---------- dirección ----------
  const beta = speed > 2 ? Math.atan2(w, Math.abs(u)) : 0;
  let target = -c.steer * p.steerMax + assist.countersteer * beta * (1 - Math.abs(c.steer) * 0.35);
  target = Math.max(-p.steerMax, Math.min(p.steerMax, target));
  const steerRate = arcade ? 9 : 5.5; // rad/s
  s.steer += Math.max(-steerRate * dt, Math.min(steerRate * dt, target - s.steer));

  // ---------- ruedas ----------
  const half = p.track / 2;
  const pos = [[p.a, half], [p.a, -half], [-p.b, half], [-p.b, -half]];
  const angles = [s.steer - p.toeF, s.steer + p.toeF, -p.toeR, p.toeR];
  let Fx = 0, Fy = 0, Tz = 0;
  const R = p.radius;
  const vl: number[] = [0, 0, 0, 0], vt: number[] = [0, 0, 0, 0], D: number[] = [0, 0, 0, 0];
  for (let i = 0; i < 4; i++) {
    const wh = s.wheels[i];
    const [px, py] = pos[i];
    const bx = u - s.yawRate * py, by = w + s.yawRate * px;
    const ca = Math.cos(angles[i]), sa = Math.sin(angles[i]);
    vl[i] = bx * ca + by * sa;
    vt[i] = -bx * sa + by * ca;
    // superficie bajo esta rueda
    const ox = px * sinH + py * cosH, oz = px * cosH - py * sinH;
    const wheelD = q.d + ox * track.tz[ti] - oz * track.tx[ti];
    wh.onRoad = Math.abs(wheelD) <= q.half;
    wh.surface = wh.onRoad ? track.surfaceAt(ti) : track.def.shoulder;
    const load = s.grounded ? Math.max(30, loads[i]) : 0;
    wh.load = load;
    let mu = (i < 2 ? p.muF : p.muR) * SURFACE_MU[wh.surface] * p.surfaceGrip[wh.surface];
    if (arcade) mu *= i < 2 ? 1.3 : 1.18;
    if (!arcade && i >= 2 && drift > 0) mu *= 1 - 0.4 * drift; // derrapar (simulación): la cola pierde agarre
    const Fz0 = (m * G) / 4;
    const sens = 1 - 0.12 * (load / Fz0 - 1); // sensibilidad a la carga
    D[i] = mu * load * Math.max(0.6, sens);
  }

  // drive torque (Nm en el eje trasero) y el motor
  const shapeR = shape, shapeF = shape;
  const wheelForce = (i: number, ws: number) => {
    tireForce(i < 2 ? shapeF : shapeR, vl[i], vt[i], ws * R, D[i], i < 2 ? p.alphaPeakF : p.alphaPeakR, p.kappaPeak, tr);
    return tr.fx;
  };
  /**
   * Euler implícito para la velocidad de giro de una o más ruedas unidas (bisección):
   * J (ω' - ω) = dt (T - R·Fx(ω') - Tfreno·signo(ω')). Estable aunque el neumático sea muy rígido.
   */
  const solveWheels = (idx: number[], wNow: number, torque: number, brakeT: number, J: number) => {
    const g = (wn: number) => {
      let f = 0;
      for (const i of idx) f += wheelForce(i, wn);
      return J * (wn - wNow) - dt * (torque - R * f - brakeT * Math.sign(wn));
    };
    let span = (dt * (Math.abs(torque) + brakeT + R * idx.reduce((acc, i) => acc + D[i], 0))) / J + 1;
    let lo = wNow - span, hi = wNow + span;
    while (g(lo) > 0 && span < 1e4) { span *= 2; lo = wNow - span; }
    while (g(hi) < 0 && span < 1e4) { span *= 2; hi = wNow + span; }
    for (let it = 0; it < 22; it++) {
      const mid = (lo + hi) / 2;
      if (g(mid) > 0) hi = mid; else lo = mid;
    }
    const r = (lo + hi) / 2;
    return Math.abs(r) < 1e-3 ? 0 : r;
  };
  const brakeT = brake * p.brakeTorque;
  // ABS: el freno de pedal nunca pasa lo que el neumático aguanta (no se bloquean); el de mano sí bloquea
  const brakeFor = (i: number) => {
    const pedal = Math.min((i < 2 ? brakeT * p.brakeBias : brakeT * (1 - p.brakeBias)) / 2, R * D[i] * 0.9);
    return pedal + (i >= 2 && c.handbrake > 0.1 ? (c.handbrake * p.handbrakeTorque) / 2 : 0);
  };
  // delanteras: libres
  for (let i = 0; i < 2; i++) {
    const wh = s.wheels[i];
    wh.w = solveWheels([i], wh.w, 0, brakeFor(i), WHEEL_I);
  }
  // traseras: motor + diferencial
  const rl = s.wheels[2], rr = s.wheels[3];
  const axleW = (rl.w + rr.w) / 2;
  const boostMul = (1 + e.turboBoost * s.boost) * derate * surfaceMul;
  const clutchCap = peak * (1 + e.turboBoost) * 1.3;
  const solveRear = (torque: number, Jeng: number) => {
    if (p.diff === 'locked') {
      const J = 2 * WHEEL_I + Jeng;
      rl.w = rr.w = solveWheels([2, 3], axleW, torque, brakeFor(2) + brakeFor(3), J);
      return;
    }
    const J = WHEEL_I + Jeng / 2;
    rl.w = solveWheels([2], rl.w, torque / 2, brakeFor(2), J);
    rr.w = solveWheels([3], rr.w, torque / 2, brakeFor(3), J);
    if (p.diff === 'lsd') {
      const dW = rl.w - rr.w;
      const lockT = 60 + p.diffLock * Math.abs(torque) * 0.9 + p.diffLock * 400;
      const red = Math.min(Math.abs(dW), (lockT * dt * 2) / J);
      const avg = (rl.w + rr.w) / 2, nd = dW - Math.sign(dW) * red;
      rl.w = avg + nd / 2; rr.w = avg - nd / 2;
    }
  };
  const engineTorqueAt = (r: number) => (r >= e.redline ? 0 : curveTorque(e, r) * boostMul * throttle);
  const engineDrag = (r: number) => (e.electric ? 0.04 * peak : (0.08 + 0.22 * (r / e.redline)) * peak * (1 - throttle));
  let driveT = 0;
  if (!engaged) {
    s.clutchIn = false;
    solveRear(0, 0);
    if (s.shiftTimer > 0 && s.pendingGear > 0) {
      // durante el cambio el motor iguala las vueltas de la marcha nueva (punta-tacón automático)
      const target = Math.abs(axleW * p.gears[s.pendingGear - 1] * p.final);
      s.engineW += (Math.max(idleW, target) - s.engineW) * Math.min(1, dt * 18);
    } else {
      s.engineW += ((te - engineDrag(rpm) * 2.2) / e.inertia) * dt;
    }
  } else {
    const we = axleW * ratio; // velocidad de las ruedas vista desde el motor (negativa si giran al revés)
    // las ruedas por debajo del ralentí (o girando al revés): el embrague patina con el motor empujando
    const launch = !e.electric && we < idleW * 1.05;
    if (launch) {
      // arranque: el embrague patina con el motor en régimen de largada
      const r = e.idle + throttle * (e.redline * 0.42 - e.idle);
      driveT = engineTorqueAt(r) * ratio * 0.9;
      solveRear(driveT, 0);
      s.engineW = r / RPM;
      s.clutchIn = false;
    } else if (s.clutchIn) {
      // acoplado: motor y ruedas giran juntos
      const r = Math.max(0, we) * RPM;
      driveT = (engineTorqueAt(r) - engineDrag(r)) * ratio * 0.9;
      solveRear(driveT, e.inertia * ratio * ratio);
      s.engineW = Math.max(0, ((rl.w + rr.w) / 2) * ratio);
    } else {
      // embrague patinando (después de un cambio o de un "clutch kick"): transmite hasta su capacidad
      const before = s.engineW - we;
      const tc = clutchCap * Math.sign(before);
      driveT = tc * ratio * 0.9;
      solveRear(driveT, 0);
      s.engineW += ((te - engineDrag(rpm) - tc) / e.inertia) * dt;
      const after = s.engineW - ((rl.w + rr.w) / 2) * ratio;
      if (Math.sign(after) !== Math.sign(before) || Math.abs(after) < 3) {
        s.clutchIn = true;
        s.engineW = Math.max(0, ((rl.w + rr.w) / 2) * ratio);
      }
    }
  }  s.engineW = Math.max(e.electric ? 0 : idleW, Math.min(redW * 1.02, s.engineW));
  if (e.electric) {
    const kw = (Math.abs(driveT) * Math.abs(axleW)) / 1000;
    s.temp += (kw * e.electric.heatPerKw * 10 - e.electric.cool * ((s.temp - 20) / 80)) * dt;
    s.temp = Math.max(20, s.temp);
  }

  // ---------- fuerzas de los neumáticos ----------
  for (let i = 0; i < 4; i++) {
    const wh = s.wheels[i];
    tireForce(i < 2 ? shapeF : shapeR, vl[i], vt[i], wh.w * R, D[i], i < 2 ? p.alphaPeakF : p.alphaPeakR, p.kappaPeak, tr);
    let fy = tr.fy;
    // a baja velocidad, que la fuerza lateral no invierta el deslizamiento en un solo paso
    const lim = ((m / 4) * Math.abs(vt[i])) / dt * 0.5;
    fy = Math.max(-lim, Math.min(lim, fy));
    const fx = tr.fx;
    wh.fx = fx; wh.fy = fy; wh.slide = s.grounded ? tr.slide : 0;
    wh.angle += wh.w * dt;
    const ca = Math.cos(angles[i]), sa = Math.sin(angles[i]);
    const bx = fx * ca - fy * sa, by = fx * sa + fy * ca;
    Fx += bx; Fy += by;
    Tz += pos[i][0] * by - pos[i][1] * bx;
  }
  // resistencia del aire y de rodadura
  const rr0 = s.grounded ? (SURFACE_DRAG[s.wheels[2].surface] + SURFACE_DRAG[s.wheels[0].surface]) / 2 : 0;
  Fx -= p.dragK * u * speed + Math.sign(u) * Math.min(1, Math.abs(u)) * rr0 * m * G;
  Fy -= p.dragK * w * speed * 3;
  // pendiente
  if (s.grounded) Fx -= m * G * gradeF;
  // aceleraciones para la transferencia (solo neumáticos)
  s.axS += ((Fx / m) - s.axS) * rate;
  s.ayS += ((Fy / m) - s.ayS) * rate;

  // ---------- integrar ----------
  const ax = (Fx * sinH + Fy * cosH) / m;
  const az = (Fx * cosH - Fy * sinH) / m;
  s.vx += ax * dt;
  s.vz += az * dt;
  s.yawRate += (Tz / p.iz) * dt;
  if (arcade && s.grounded && speed > 2 && s.stab > 0) {
    // control de estabilidad: el auto gira lo que pide el volante (sin pasarse del agarre) y no se cruza solo
    const maxYaw = (1.3 * G) / Math.max(1, Math.abs(u));
    const want = Math.max(-maxYaw, Math.min(maxYaw, (u * Math.tan(s.steer)) / (p.a + p.b)));
    s.yawRate += (want - s.yawRate) * Math.min(1, 10 * s.stab * dt);
    const nw = (s.vx * cosH - s.vz * sinH) * (1 - Math.min(1, 6 * s.stab * dt));
    const nu = s.vx * sinH + s.vz * cosH;
    s.vx = nu * sinH + nw * cosH;
    s.vz = nu * cosH - nw * sinH;
  }
  if (arcade && s.driftDir !== 0) {
    // derrape tipo kart: el volante abre o cierra la curva (nunca se sale del lado elegido),
    // la cola va cruzada ~25° y casi no se pierde velocidad
    const dir = s.driftDir;
    const turn = Math.max(-1, Math.min(1, -c.steer * dir)); // 1 = hacia adentro de la curva
    const V = Math.hypot(s.vx, s.vz);
    // entrada suave: en ~0.6 s pasa del giro normal al del derrape (no se cruza de golpe)
    s.driftT += dt;
    const k = Math.min(1, s.driftT / 0.6), ease = k * k * (3 - 2 * k);
    const maxYaw = (1.3 * G) / Math.max(1, Math.abs(u));
    const normalYaw = Math.max(-maxYaw, Math.min(maxYaw, (u * Math.tan(s.steer)) / (p.a + p.b)));
    const driftYaw = dir * (0.4 + 0.3 * (turn + 1)) * Math.min(2.4, 17 / Math.max(5, V));
    const yawT = normalYaw + (driftYaw - normalYaw) * ease;
    s.yawRate += (yawT - s.yawRate) * Math.min(1, 4 * dt);
    const fu = s.vx * sinH + s.vz * cosH, fw = s.vx * cosH - s.vz * sinH;
    const beta = Math.atan2(fw, Math.max(0.5, fu));
    const nb = beta + (-dir * 0.42 * ease - beta) * Math.min(1, 3 * dt);
    const keep = c.throttle > 0.3 ? Math.max(V, speed * (1 - 0.1 * dt)) : V;
    s.vx = keep * (Math.cos(nb) * sinH + Math.sin(nb) * cosH);
    s.vz = keep * (Math.cos(nb) * cosH - Math.sin(nb) * sinH);
    if (s.grounded) s.driftCharge += dt * (0.7 + 0.5 * Math.max(0, turn));
  }
  if (s.boostTime > 0) {
    // turbo del derrape: empuje extra hacia adelante
    s.boostTime -= dt;
    s.vx += sinH * BOOST_ACCEL * dt;
    s.vz += cosH * BOOST_ACCEL * dt;
  }
  if (!s.grounded) s.yawRate *= 0.999;
  // amortiguación de guiñada casi parado
  if (speed < 1 && Math.abs(s.yawRate) < 0.5) s.yawRate *= 0.9;
  s.heading += s.yawRate * dt;
  s.x += s.vx * dt;
  s.z += s.vz * dt;

  // ---------- muros ----------
  s.wallHit = 0;
  collideWalls(s, p, track);
  if (track.obstacles.length) collideObstacles(s, p, track.obstacles);

  u = s.vx * Math.sin(s.heading) + s.vz * Math.cos(s.heading);
  w = s.vx * Math.cos(s.heading) - s.vz * Math.sin(s.heading);
  s.speed = Math.hypot(u, w);
  s.slipAngle = s.speed > 3 ? Math.atan2(w, Math.max(0.1, u)) : 0;
}

/** Choque contra los muros a los costados de la pista (rectángulo del auto contra la distancia lateral). */
function collideWalls(s: CarState, p: VehicleParams, track: Track) {
  const q = track.query(s.x, s.z, s.hint);
  const i = q.i;
  const nx = track.tz[i], nz = -track.tx[i]; // normal hacia la izquierda
  const sinH = Math.sin(s.heading), cosH = Math.cos(s.heading);
  const hl = p.length / 2, hw = p.width / 2;
  let maxOut = -Infinity, minGap = Infinity, cornerArm = 0, side = 0;
  for (const [cl, cw] of [[hl, hw], [hl, -hw], [-hl, hw], [-hl, -hw]]) {
    // esquina en el mundo
    const ox = cl * sinH + cw * cosH, oz = cl * cosH - cw * sinH;
    const d = q.d + ox * nx + oz * nz;
    for (const sd of [1, -1]) {
      const out = sd * d - q.wall;
      minGap = Math.min(minGap, -out);
      if (out > maxOut) { maxOut = out; cornerArm = cl; side = sd; }
    }
  }
  s.wallGap = minGap;
  if (maxOut <= 0) return;
  // empujar hacia adentro
  const ox = side * nx, oz = side * nz; // normal hacia afuera (hacia el muro)
  s.x -= ox * maxOut;
  s.z -= oz * maxOut;
  const vn = s.vx * ox + s.vz * oz;
  if (vn > 0) {
    const e = 0.25;
    s.vx -= (1 + e) * vn * ox;
    s.vz -= (1 + e) * vn * oz;
    // roce contra el muro
    const tx = -oz, tz = ox;
    const vtan = s.vx * tx + s.vz * tz;
    const fr = Math.min(1, vn * 0.06);
    s.vx -= tx * vtan * fr * 0.5;
    s.vz -= tz * vtan * fr * 0.5;
    // el golpe en una esquina hace girar el auto
    const fwdDotN = Math.sin(s.heading) * ox + Math.cos(s.heading) * oz;
    s.yawRate += -side * Math.sign(cornerArm) * vn * 0.18 * (1 - Math.abs(fwdDotN) * 0.5);
    s.wallHit = vn;
  }
}

/** rpm actual (para el HUD y el sonido). */
export const engineRpm = (s: CarState) => s.engineW * RPM;
