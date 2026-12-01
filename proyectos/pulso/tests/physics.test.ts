import { describe, expect, it } from 'vitest';
import { createPlayer, simulate, step, cloneState } from '../src/engine/physics.ts';
import { World } from '../src/engine/world.ts';
import { TPS } from '../src/engine/constants.ts';
import type { LevelData, LevelObject, Mode } from '../src/engine/types.ts';

function level(objects: Partial<LevelObject>[], mode: Mode = 'cube'): World {
  const data: LevelData = {
    version: 1,
    meta: { name: 't', author: 't', songId: 'pulso-01', speed: 'normal', mode, colors: { bg: '#000', ground: '#111' } },
    objects: objects.map((o, i) => ({ id: i + 1, type: 'block', x: 0, y: 0, rot: 0, flipX: false, flipY: false, ...o })),
  };
  return new World(data);
}

describe('determinismo', () => {
  it('la misma entrada produce la misma trayectoria tick a tick', () => {
    const w = level([
      { type: 'spike', x: 20 }, { type: 'block', x: 35 }, { type: 'orb-yellow', x: 50, y: 2 },
      { type: 'portal-ship', x: 70, y: 1 }, { type: 'saw', x: 90, y: 6 },
    ]);
    // Patrón de entrada pseudoaleatorio pero fijo
    let seed = 7;
    const pattern = Array.from({ length: 3000 }, () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) % 100) < 30);
    const a = simulate(w, t => pattern[t], 3000);
    const b = simulate(w, t => pattern[t], 3000);
    expect(a.trace.length).toBe(b.trace.length);
    for (let i = 0; i < a.trace.length; i++) {
      expect(a.trace[i].x).toBe(b.trace[i].x);
      expect(a.trace[i].y).toBe(b.trace[i].y);
    }
    expect(a.state.dead).toBe(b.state.dead);
  });

  it('una copia del estado continúa igual que el original (checkpoints)', () => {
    const w = level([{ type: 'spike', x: 40 }]);
    const s = createPlayer(w);
    for (let t = 0; t < 600; t++) step(s, w, { held: t % 90 < 20 });
    const copy = cloneState(s);
    for (let t = 0; t < 600; t++) {
      step(s, w, { held: t % 50 < 10 });
      step(copy, w, { held: t % 50 < 10 });
    }
    expect(copy.x).toBe(s.x);
    expect(copy.y).toBe(s.y);
    expect(copy.dead).toBe(s.dead);
  });
});

describe('cubo', () => {
  it('salta ~2.1 bloques y aterriza alineado a 90°', () => {
    const w = level([]);
    const s = createPlayer(w);
    let maxY = 0;
    step(s, w, { held: true });
    for (let t = 0; t < TPS; t++) {
      step(s, w, { held: false });
      maxY = Math.max(maxY, s.y);
    }
    expect(maxY).toBeGreaterThan(2.0);
    expect(maxY).toBeLessThan(2.2);
    expect(s.grounded).toBe(true);
    expect(s.y).toBe(0);
    expect(Math.abs(s.rot % 90)).toBe(0);
  });

  it('avanza a ~10.4 bloques por segundo en velocidad normal', () => {
    const w = level([]);
    const s = createPlayer(w);
    for (let t = 0; t < TPS; t++) step(s, w, { held: false });
    expect(s.x).toBeCloseTo(10.4, 5);
  });

  it('mantener presionado salta automáticamente al tocar el piso', () => {
    const w = level([]);
    const s = createPlayer(w);
    let jumps = 0, wasGrounded = true;
    for (let t = 0; t < TPS * 2; t++) {
      step(s, w, { held: true });
      if (wasGrounded && !s.grounded) jumps++;
      wasGrounded = s.grounded;
    }
    expect(jumps).toBeGreaterThanOrEqual(4);
  });

  it('muere al tocar un pincho y lo esquiva saltando a tiempo', () => {
    const w = level([{ type: 'spike', x: 10 }]);
    expect(simulate(w, () => false, TPS * 3).state.dead).toBe(true);
    // Saltar ~1.5 bloques antes del pincho
    const jumpTick = Math.round(((10 - 2) / 10.4) * TPS);
    const r = simulate(w, t => t === jumpTick, TPS * 3);
    expect(r.state.dead).toBe(false);
  });

  it('muere al chocar con el costado de un bloque, pero puede subirse encima', () => {
    const w = level([{ type: 'block', x: 10 }, { type: 'block', x: 11 }, { type: 'block', x: 12 }]);
    expect(simulate(w, () => false, TPS * 2).state.dead).toBe(true);
    const jumpTick = Math.round(((10 - 2.5) / 10.4) * TPS);
    const r = simulate(w, t => t === jumpTick, TPS * 2);
    expect(r.state.dead).toBe(false);
  });
});

describe('portales y modos', () => {
  it('el portal de gravedad invierte la gravedad', () => {
    const w = level([{ type: 'portal-gravity-up', x: 5, y: 0 }, { type: 'block', x: 5, y: 6, }]);
    const s = createPlayer(w);
    for (let t = 0; t < TPS; t++) step(s, w, { held: false });
    expect(s.gravity).toBe(-1);
  });

  it('la nave sube al mantener y baja al soltar', () => {
    const w = level([], 'ship');
    const s = createPlayer(w);
    const y0 = s.y;
    for (let t = 0; t < TPS / 2; t++) step(s, w, { held: true });
    expect(s.y).toBeGreaterThan(y0);
    const y1 = s.y;
    for (let t = 0; t < TPS / 2; t++) step(s, w, { held: false });
    expect(s.y).toBeLessThan(y1);
  });

  it('la onda se mueve a 45° exactos', () => {
    const w = level([], 'wave');
    const s = createPlayer(w);
    const x0 = s.x, y0 = s.y;
    for (let t = 0; t < 60; t++) step(s, w, { held: true });
    expect(s.y - y0).toBeCloseTo(s.x - x0, 6);
  });

  it('la bola invierte la gravedad con cada clic estando en una superficie', () => {
    const w = level([], 'ball');
    const s = createPlayer(w);
    for (let t = 0; t < TPS; t++) step(s, w, { held: false });
    expect(s.grounded).toBe(true);
    step(s, w, { held: true });
    expect(s.gravity).toBe(-1);
  });

  it('el robot salta más alto cuanto más se mantiene', () => {
    const jumpHeight = (holdTicks: number) => {
      const w = level([], 'robot');
      const s = createPlayer(w);
      let max = 0;
      for (let t = 0; t < TPS * 1.5; t++) {
        step(s, w, { held: t < holdTicks });
        max = Math.max(max, s.y);
      }
      return max;
    };
    const short = jumpHeight(2), long = jumpHeight(80);
    expect(long).toBeGreaterThan(short * 2);
    expect(long).toBeLessThan(4);
  });

  it('el OVNI recibe un impulso con cada clic', () => {
    const w = level([], 'ufo');
    const s = createPlayer(w);
    step(s, w, { held: true });
    expect(s.vy).toBeGreaterThan(10);
  });

  it('el orbe amarillo hace saltar en el aire', () => {
    const w = level([{ type: 'orb-yellow', x: 6, y: 1.5 }]);
    const jumpTick = Math.round((3.5 / 10.4) * TPS);
    let max = 0;
    simulate(w, t => t === jumpTick || (t > jumpTick + 20 && t < jumpTick + 60), TPS * 2).trace.forEach(p => max = Math.max(max, p.y));
    expect(max).toBeGreaterThan(3);
  });
});
