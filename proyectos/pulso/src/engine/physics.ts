// Física determinista con timestep fijo. Misma entrada => misma trayectoria, tick a tick.
// Todo en bloques. "Local" = eje vertical relativo a la gravedad (+ = alejándose del suelo).
import {
  BUFFER_TICKS, CORRIDOR_HEIGHT, CUBE_SPIN, DT, HAZARD_SCALE, INNER_SCALE, KILL_HEIGHT,
  MINI_SCALE, MODE_PARAMS, ROBOT_BOOST_TIME, SNAP_TOLERANCE, TPS, speedOf,
} from './constants.ts';
import type { Box, LevelData, Mode, PlayerState, SpeedKey, TickInput } from './types.ts';
import { boxCircle, overlaps, type Interactive, type World } from './world.ts';

const FLOOR: Box = { x0: -1e9, y0: -1e4, x1: 1e9, y1: 0 };
const CEILING: Box = { x0: -1e9, y0: CORRIDOR_HEIGHT, x1: 1e9, y1: 1e4 };

export interface StartOptions {
  x?: number;
  y?: number;
  mode?: Mode;
  speed?: SpeedKey;
  gravity?: 1 | -1;
  mini?: boolean;
}

export function createPlayer(world: World, opts: StartOptions = {}): PlayerState {
  const meta = world.level.meta;
  const mode = opts.mode ?? meta.mode;
  const s: PlayerState = {
    tick: 0,
    x: opts.x ?? 0,
    y: 0,
    vy: 0,
    mode,
    gravity: opts.gravity ?? 1,
    mini: opts.mini ?? false,
    mirror: false,
    speed: opts.speed ?? meta.speed,
    rot: 0,
    grounded: true,
    onCeiling: false,
    dead: false,
    won: false,
    wasHeld: false,
    buffer: 0,
    boost: 0,
    used: new Uint8Array(world.interactives.length),
    coins: 0,
    bgColor: meta.colors.bg,
    groundColor: meta.colors.ground,
  };
  if (opts.y !== undefined) s.y = opts.y;
  else if (MODE_PARAMS[mode].usesCorridor) s.y = CORRIDOR_HEIGHT / 2 - size(s)[1] / 2;
  else if (s.gravity < 0) s.y = 0;
  // Los triggers de color anteriores al inicio ya se aplicaron.
  for (const t of world.triggers) if (t.obj.x <= s.x) applyTrigger(s, t);
  return s;
}

export function cloneState(s: PlayerState): PlayerState {
  return { ...s, used: s.used.slice() };
}

export const scaleOf = (s: PlayerState) => (s.mini ? MINI_SCALE : 1);
export function size(s: Pick<PlayerState, 'mode' | 'mini'>): [number, number] {
  const [w, h] = MODE_PARAMS[s.mode].size;
  const k = s.mini ? MINI_SCALE : 1;
  return [w * k, h * k];
}

export function playerBox(s: PlayerState, scale = 1): Box {
  const [w, h] = size(s);
  const cx = s.x + w / 2, cy = s.y + h / 2;
  return { x0: cx - (w * scale) / 2, y0: cy - (h * scale) / 2, x1: cx + (w * scale) / 2, y1: cy + (h * scale) / 2 };
}

/** Pasa [y0, y1] de mundo al eje local de la gravedad. */
const toLocal = (g: number, y0: number, y1: number): [number, number] => (g > 0 ? [y0, y1] : [-y1, -y0]);

/** Velocidad base de los orbes/pads según el modo. */
function jumpFor(s: PlayerState): number {
  const k = s.mini ? 0.8 : 1;
  switch (s.mode) {
    case 'cube': case 'robot': return 20 * k;
    case 'ufo': return 15 * k;
    case 'ball': return 16 * k;
    case 'ship': return 9 * k;
    case 'wave': return 0;
  }
}

function flipGravity(s: PlayerState) {
  s.gravity = (s.gravity === 1 ? -1 : 1);
  s.vy = -s.vy; // misma velocidad en el mundo, eje local invertido
  s.grounded = false;
  s.onCeiling = false;
}

function applyTrigger(s: PlayerState, t: Interactive) {
  const p = t.obj.props ?? {};
  const color = typeof p.color === 'string' ? p.color : '#000000';
  if (p.target === 'ground') s.groundColor = color;
  else s.bgColor = color;
  s.used[t.slot] = 1;
}

function setMode(s: PlayerState, mode: Mode) {
  if (s.mode === mode) return;
  const [, h0] = size(s);
  const cy = s.y + h0 / 2;
  s.mode = mode;
  const [, h1] = size(s);
  s.y = cy - h1 / 2;
  s.vy *= 0.5;
  s.rot = 0;
  s.boost = 0;
  if (MODE_PARAMS[mode].usesCorridor) s.y = Math.max(0, Math.min(CORRIDOR_HEIGHT - h1, s.y));
}

function setMini(s: PlayerState, mini: boolean) {
  if (s.mini === mini) return;
  const [, h0] = size(s);
  const cy = s.y + h0 / 2;
  s.mini = mini;
  const [, h1] = size(s);
  s.y = cy - h1 / 2;
}

/** Avanza la simulación un tick (1/240 s). Modifica el estado. */
export function step(s: PlayerState, world: World, input: TickInput): void {
  if (s.dead || s.won) return;
  s.tick++;
  const params = MODE_PARAMS[s.mode];
  const k = scaleOf(s);
  const vx = speedOf(s.speed);
  const pressed = input.held && !s.wasHeld;
  s.wasHeld = input.held;
  if (pressed) s.buffer = BUFFER_TICKS;
  else if (s.buffer > 0) s.buffer--;

  // ---------- 1. Interactivos que dependen del input (orbes) ----------
  const pb = playerBox(s);
  for (const i of world.interactivesNear(pb.x0, pb.x1)) {
    const it = world.interactives[i];
    if (it.def.kind !== 'orb' || s.used[it.slot] || !overlaps(pb, it.box)) continue;
    const holdCounts = input.held && (s.mode === 'cube' || s.mode === 'robot');
    if (s.buffer > 0 || holdCounts) {
      s.used[it.slot] = 1;
      s.buffer = 0;
      const J = jumpFor(s);
      switch (it.def.orb) {
        case 'yellow': s.vy = J; break;
        case 'pink': s.vy = J * 0.7; break;
        case 'blue': flipGravity(s); s.vy = -J * 0.4; break;
        case 'green': flipGravity(s); s.vy = J * 0.75; break;
      }
      s.grounded = false;
      s.boost = 0;
    }
  }

  // ---------- 2. Movimiento vertical según el modo ----------
  switch (s.mode) {
    case 'cube':
      if (s.grounded && (input.held || s.buffer > 0)) {
        s.vy = params.jump * (s.mini ? 0.8 : 1);
        s.grounded = false;
        s.buffer = 0;
      }
      s.vy = Math.max(s.vy - params.gravity * DT, -params.maxFall);
      break;
    case 'robot':
      if (s.grounded && (input.held || s.buffer > 0)) {
        s.vy = params.jump * (s.mini ? 0.8 : 1);
        s.boost = Math.round(ROBOT_BOOST_TIME * TPS);
        s.grounded = false;
        s.buffer = 0;
      } else if (s.boost > 0 && input.held) {
        s.vy = Math.max(s.vy, params.jump * (s.mini ? 0.8 : 1));
        s.boost--;
      } else {
        s.boost = 0;
      }
      s.vy = Math.max(s.vy - params.gravity * DT, -params.maxFall);
      break;
    case 'ship': {
      const k2 = s.mini ? 1.15 : 1;
      s.vy += (input.held ? params.jump : -params.gravity) * k2 * DT;
      const up = 11.5 * (s.mini ? 0.9 : 1), down = params.maxFall * (s.mini ? 0.9 : 1);
      s.vy = Math.max(-down, Math.min(up, s.vy));
      break;
    }
    case 'ufo':
      if (s.buffer > 0) {
        s.vy = params.jump * (s.mini ? 0.8 : 1);
        s.buffer = 0;
        s.grounded = false;
      }
      s.vy = Math.max(s.vy - params.gravity * DT, -params.maxFall);
      break;
    case 'ball':
      if (s.buffer > 0 && (s.grounded || s.onCeiling)) {
        s.buffer = 0;
        flipGravity(s);
        s.vy = -6;
      }
      s.vy = Math.max(s.vy - params.gravity * DT, -params.maxFall);
      break;
    case 'wave': {
      const slope = s.mini ? 2 : 1;
      s.vy = (input.held ? 1 : -1) * vx * slope;
      break;
    }
  }

  // ---------- 3. Integración ----------
  const prevY = s.y;
  s.x += vx * DT;
  s.y += s.vy * s.gravity * DT;

  // ---------- 4. Colisiones con sólidos ----------
  resolveSolids(s, world, prevY, k);
  if (s.dead) return;

  // ---------- 5. Peligros: pinchos, sierras y choques de costado ----------
  const hz = playerBox(s, HAZARD_SCALE);
  for (const i of world.hazardsNear(hz.x0, hz.x1)) {
    const h = world.hazards[i];
    if (h.circle ? boxCircle(hz, h.circle.cx, h.circle.cy, h.circle.r) : overlaps(hz, h.box)) {
      s.dead = true;
      return;
    }
  }
  const inner = playerBox(s, INNER_SCALE);
  for (const i of world.solidsNear(inner.x0, inner.x1)) {
    if (overlaps(inner, world.solids[i])) {
      s.dead = true;
      return;
    }
  }
  if (s.y < -3 || s.y > KILL_HEIGHT) {
    s.dead = true;
    return;
  }

  // ---------- 6. Interactivos por contacto: portales, pads, monedas ----------
  const box = playerBox(s);
  for (const i of world.interactivesNear(box.x0, box.x1)) {
    const it = world.interactives[i];
    if (s.used[it.slot] || it.def.kind === 'orb' || !overlaps(box, it.box)) continue;
    const def = it.def;
    if (def.kind === 'portal') {
      s.used[it.slot] = 1;
      const p = def.portal!;
      if (p.gravity !== undefined && p.gravity !== s.gravity) { flipGravity(s); s.vy *= 0.5; }
      if (p.mode) setMode(s, p.mode);
      if (p.speed) s.speed = p.speed;
      if (p.mini !== undefined) setMini(s, p.mini);
      if (p.mirror !== undefined) s.mirror = p.mirror;
    } else if (def.kind === 'pad') {
      s.used[it.slot] = 1;
      const J = Math.max(jumpFor(s), 12 * k);
      if (def.pad === 'yellow') s.vy = J * 1.35;
      else if (def.pad === 'pink') s.vy = J * 0.85;
      else { flipGravity(s); s.vy = -J * 0.6; }
      s.grounded = false;
      s.boost = 0;
    } else if (def.kind === 'coin') {
      s.used[it.slot] = 1;
      const idx = Number(it.obj.props?.index ?? 0);
      s.coins |= 1 << Math.max(0, Math.min(2, idx));
    }
  }
  for (const t of world.triggers) {
    if (t.obj.x > s.x + 0.5) break;
    if (!s.used[t.slot]) applyTrigger(s, t);
  }

  // ---------- 7. Rotación visual ----------
  updateRotation(s, vx);

  if (s.x >= world.endX) s.won = true;
}

function resolveSolids(s: PlayerState, world: World, prevY: number, k: number) {
  const params = MODE_PARAMS[s.mode];
  const [, h] = size(s);
  const g = s.gravity;
  const [pb0, pb1] = toLocal(g, prevY, prevY + h);
  const tol = SNAP_TOLERANCE * k + Math.abs(s.vy * DT);
  s.grounded = false;
  s.onCeiling = false;

  const check = (b: Box, boundary: boolean) => {
    const box = playerBox(s);
    if (!overlaps(box, b)) return;
    const [b0, b1] = toLocal(g, b.y0, b.y1);
    if (s.vy <= 0 && pb0 >= b1 - tol) {
      // Aterrizaje: apoyar el borde inferior local sobre la cara superior local del bloque.
      s.y = g > 0 ? b1 : -b1 - h;
      s.vy = 0;
      s.grounded = true;
    } else if (s.vy >= 0 && pb1 <= b0 + tol) {
      if (params.canTouchCeiling || boundary) {
        s.y = g > 0 ? b0 - h : -b0;
        s.vy = 0;
        s.onCeiling = true;
      } else {
        s.dead = true; // el cubo/robot se golpea la cabeza contra un bloque
      }
    }
  };

  const box = playerBox(s);
  for (const i of world.solidsNear(box.x0, box.x1)) {
    check(world.solids[i], false);
    if (s.dead) return;
  }
  check(FLOOR, true);
  if (params.usesCorridor) check(CEILING, true);
}

function updateRotation(s: PlayerState, vx: number) {
  const g = s.gravity;
  switch (s.mode) {
    case 'cube':
      if (s.grounded) s.rot = Math.round(s.rot / 90) * 90;
      else s.rot += CUBE_SPIN * DT * g * (s.mini ? 1.2 : 1);
      break;
    case 'robot':
      s.rot = 0;
      break;
    case 'ship':
    case 'ufo': {
      const ang = (-Math.atan2(s.vy * g, vx) * 180) / Math.PI;
      s.rot = s.mode === 'ship' ? ang : ang * 0.25;
      break;
    }
    case 'ball':
      s.rot += 540 * DT * g;
      break;
    case 'wave':
      s.rot = s.grounded || s.onCeiling ? 0 : (-Math.atan2(s.vy * g, vx) * 180) / Math.PI;
      break;
  }
}

/** Simula un nivel completo con una lista de entradas (para tests y para el bot). */
export function simulate(world: World, inputs: (tick: number) => boolean, maxTicks: number, opts?: StartOptions) {
  const s = createPlayer(world, opts);
  const trace: { x: number; y: number }[] = [];
  for (let t = 0; t < maxTicks && !s.dead && !s.won; t++) {
    step(s, world, { held: inputs(t) });
    trace.push({ x: s.x, y: s.y });
  }
  return { state: s, trace };
}

export type { LevelData };
