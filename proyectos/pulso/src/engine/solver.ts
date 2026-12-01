// Bot que busca una secuencia de entradas para completar un nivel (búsqueda en profundidad
// con poda). Se usa para comprobar que los niveles oficiales se pueden pasar y para tests.
import { cloneState, createPlayer, step, type StartOptions } from './physics.ts';
import type { PlayerState } from './types.ts';
import type { World } from './world.ts';

export interface SolveOptions {
  decisionTicks?: number; // cada cuántos ticks se puede cambiar la entrada
  maxNodes?: number;
  requireCoins?: number; // máscara de monedas que hay que recoger
  start?: StartOptions;
}

export interface SolveResult {
  ok: boolean;
  inputs: boolean[]; // una decisión por bloque de `decisionTicks`
  nodes: number;
  furthest: number; // x más lejana alcanzada
}

export function solve(world: World, opts: SolveOptions = {}): SolveResult {
  const D = opts.decisionTicks ?? 6;
  const maxNodes = opts.maxNodes ?? 400_000;
  const need = opts.requireCoins ?? 0;
  const visited = new Set<string>();
  let nodes = 0;
  let furthest = 0;

  interface Frame { state: PlayerState; choice: number; input: boolean }
  const root = createPlayer(world, opts.start);
  const stack: Frame[] = [{ state: root, choice: 0, input: false }];
  const path: boolean[] = [];

  const key = (s: PlayerState, depth: number) =>
    `${depth}|${Math.round(s.y * 16)}|${Math.round(s.vy * 2)}|${s.gravity}|${s.mode}|${s.mini ? 1 : 0}|${s.speed}|${s.coins}|${s.grounded ? 1 : 0}|${s.boost > 0 ? 1 : 0}|${s.wasHeld ? 1 : 0}|${usedSig(s.used)}`;

  while (stack.length) {
    const top = stack[stack.length - 1];
    if (top.choice >= 2 || nodes > maxNodes) {
      stack.pop();
      path.pop();
      continue;
    }
    // Primero probar lo mismo que la decisión anterior (menos cambios), luego lo otro
    const input = top.choice === 0 ? top.input : !top.input;
    top.choice++;
    nodes++;
    const s = cloneState(top.state);
    for (let i = 0; i < D && !s.dead && !s.won; i++) step(s, world, { held: input });
    furthest = Math.max(furthest, s.x);
    if (s.dead) continue;
    if (s.won) {
      if ((s.coins & need) !== need) continue;
      path.push(input);
      return { ok: true, inputs: path.slice(), nodes, furthest };
    }
    const k = key(s, stack.length);
    if (visited.has(k)) continue;
    visited.add(k);
    path.push(input);
    stack.push({ state: s, choice: 0, input });
  }
  return { ok: false, inputs: [], nodes, furthest };
}

function usedSig(u: Uint8Array) {
  let h = 0;
  for (let i = 0; i < u.length; i++) if (u[i]) h = (h * 31 + i + 1) | 0;
  return h;
}

/** Reproduce una solución y devuelve el estado final. */
export function replay(world: World, inputs: boolean[], decisionTicks = 6, start?: StartOptions) {
  const s = createPlayer(world, start);
  let t = 0;
  while (!s.dead && !s.won && t < inputs.length * decisionTicks + 2000) {
    const held = inputs[Math.floor(t / decisionTicks)] ?? false;
    step(s, world, { held });
    t++;
  }
  return s;
}
