// Generadores de secciones para diseñar niveles. Cada sección usa un vocabulario
// de patrones elegido a mano; el espaciado se escala con la velocidad (m).
// El script build-levels.ts verifica con el bot que el resultado se puede pasar.
import { CORRIDOR_HEIGHT } from '../src/engine/constants.ts';
import type { LevelBuilder } from './levelkit.ts';

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}
const pick = <T>(r: () => number, arr: T[]) => arr[Math.floor(r() * arr.length)];

/** Coloca portales apilados para que el jugador los toque a cualquier altura del pasillo. */
export function portalCol(b: LevelBuilder, type: string, x: number, h = 3) {
  for (let y = 0; y < CORRIDOR_HEIGHT; y += h) b.portal(type, x, Math.min(y, CORRIDOR_HEIGHT - h));
}

export type CubePattern = 'S' | 'SS' | 'SSS' | 'B' | 'BS' | 'STEP' | 'PIT' | 'ORB' | 'PAD' | 'PINK' | 'HS' | 'TOWER' | 'DROP';

/** Carrera de cubo con patrones. Devuelve la x final. */
export function cubeRun(b: LevelBuilder, x: number, len: number, m: number, seed: number, pats: CubePattern[], gap = 9) {
  const r = rng(seed);
  const end = x + len;
  x += Math.round(gap * m * 0.8);
  while (x < end) {
    const p = pick(r, pats);
    switch (p) {
      case 'S': b.spikes(x); x += 1; break;
      case 'SS': b.spikes(x, 2); x += 2; break;
      case 'SSS': b.spikes(x, 3); x += 3; break;
      case 'HS': b.halfSpikes(x, 3); x += 3; break;
      case 'B': b.blocks(x, 0, 3, 1); x += 3; break;
      case 'BS': b.blocks(x, 0, 6, 1).spikes(x + 3, 1, 1); x += 6; break;
      case 'STEP': b.blocks(x, 0, 2, 1).blocks(x + 2, 0, 3, 2); x += 5; break;
      case 'PIT': b.pit(x, 7).blocks(x + 2, 1, 3, 1); x += 7; break;
      case 'ORB': b.pit(x + 1, 7).orb('yellow', x + 4, 1.5); x += 8; break;
      case 'PAD': b.pad('yellow', x, 0).blocks(x + 3, 0, 3, 3); x += 6; break;
      case 'PINK': b.orb('pink', x, 1.6).spikes(x + 1, 2); x += 3; break;
      case 'TOWER': b.blocks(x, 0, 2, 1).orb('yellow', x + 3, 2.6).blocks(x + 5, 0, 3, 4); x += 8; break;
      case 'DROP': b.blocks(x, 0, 4, 2).spikes(x + 4, 2); x += 6; break;
    }
    x += Math.round(gap * m * (0.8 + r() * 0.5));
  }
  return x;
}

/** Cubo con gravedad invertida caminando por un techo de bloques en y = top. */
export function ceilingRun(b: LevelBuilder, x: number, len: number, m: number, seed: number, top = 6, gap = 9) {
  const r = rng(seed);
  b.portal('portal-gravity-up', x, 0);
  b.blocks(x, top, len + 4, 1);
  let cx = x + Math.round(8 * m);
  const end = x + len - 4;
  while (cx < end) {
    const n = 1 + Math.floor(r() * 2);
    b.spikes(cx, n, top, true);
    cx += n + Math.round(gap * m * (0.8 + r() * 0.5));
  }
  b.portal('portal-gravity-down', x + len, top - 3);
  return x + len + Math.round(6 * m);
}

/** Nave: columnas con un hueco que sube y baja. */
export function shipRun(b: LevelBuilder, x: number, len: number, m: number, seed: number, gapH = 4, every = 9, spikes = false) {
  const r = rng(seed);
  portalCol(b, 'portal-ship', x);
  let cx = x + Math.round(10 * m);
  let center = 5;
  const end = x + len;
  while (cx < end) {
    center = Math.max(gapH / 2 + 0.5, Math.min(CORRIDOR_HEIGHT - gapH / 2 - 0.5, center + (r() - 0.5) * 5));
    const lo = Math.floor(center - gapH / 2), hi = Math.ceil(center + gapH / 2);
    if (lo > 0) { b.blocks(cx, 0, 2, lo); if (spikes) b.spikes(cx, 2, lo); }
    if (hi < CORRIDOR_HEIGHT) { b.blocks(cx, hi, 2, CORRIDOR_HEIGHT - hi); if (spikes) b.spikes(cx, 2, hi, true); }
    cx += Math.round(every * m * (0.85 + r() * 0.3));
  }
  return cx;
}

/** OVNI: columnas tipo "flappy" con huecos más grandes. */
export function ufoRun(b: LevelBuilder, x: number, len: number, m: number, seed: number, gapH = 5, every = 10) {
  const r = rng(seed);
  portalCol(b, 'portal-ufo', x);
  let cx = x + Math.round(10 * m);
  let center = 4;
  const end = x + len;
  while (cx < end) {
    center = Math.max(gapH / 2 + 0.5, Math.min(CORRIDOR_HEIGHT - gapH / 2 - 0.5, center + (r() - 0.5) * 4));
    const lo = Math.floor(center - gapH / 2), hi = Math.ceil(center + gapH / 2);
    if (lo > 0) b.blocks(cx, 0, 1, lo).spikes(cx, 1, lo);
    if (hi < CORRIDOR_HEIGHT) b.blocks(cx, hi, 1, CORRIDOR_HEIGHT - hi).spikes(cx, 1, hi, true);
    cx += Math.round(every * m * (0.85 + r() * 0.3));
  }
  return cx;
}

/** Bola: techo de bloques en y = 5 y pinchos alternando entre suelo y techo. */
export function ballRun(b: LevelBuilder, x: number, len: number, m: number, seed: number, gap = 7, withOrbs = false) {
  const r = rng(seed);
  portalCol(b, 'portal-ball', x);
  const top = 5;
  b.blocks(x + 2, top, len + 2, 1);
  let cx = x + Math.round(10 * m);
  let floor = true;
  const end = x + len - 3;
  while (cx < end) {
    const n = 1 + Math.floor(r() * 2);
    if (floor) b.spikes(cx, n, 0); else b.spikes(cx, n, top, true);
    if (withOrbs && r() < 0.25) b.pad(floor ? 'blue' : 'blue', cx - 3, floor ? 0 : top, !floor);
    floor = !floor;
    cx += n + Math.round(gap * m * (0.85 + r() * 0.4));
  }
  // al salir, la gravedad vuelve a la normal
  portalCol(b, 'portal-gravity-down', x + len + 6);
  return x + len + 7;
}

/** Onda: un canal en zigzag de alto `band` que se rellena con bloques arriba y abajo. */
export function waveRun(b: LevelBuilder, x: number, len: number, m: number, seed: number, band = 3.4, mini = false) {
  const r = rng(seed);
  portalCol(b, 'portal-wave', x);
  let center = 5;
  let dir = 1;
  let segLeft = 0;
  const slope = mini ? 2 : 1;
  const half = band / 2;
  for (let cx = x + Math.round(8 * m); cx < x + len; cx++) {
    if (segLeft <= 0) {
      dir = center > 6.5 ? -1 : center < 3.5 ? 1 : (r() < 0.5 ? -1 : 1);
      segLeft = 3 + Math.floor(r() * 4);
      if (r() < 0.25) { dir = 0; segLeft = 2 + Math.floor(r() * 3); }
    }
    center = Math.max(half + 0.6, Math.min(CORRIDOR_HEIGHT - half - 0.6, center + dir * slope * 0.5));
    segLeft--;
    const lo = Math.floor(center - half - 0.3), hi = Math.ceil(center + half + 0.3);
    if (lo > 0) b.blocks(cx, 0, 1, lo, 'block-grid');
    if (hi < CORRIDOR_HEIGHT) b.blocks(cx, hi, 1, CORRIDOR_HEIGHT - hi, 'block-grid');
  }
  return x + len + 2;
}

/** Robot: columnas de 1 a 3 de alto con pinchos entre medio (hay que dosificar el salto). */
export function robotRun(b: LevelBuilder, x: number, len: number, m: number, seed: number, gap = 7) {
  const r = rng(seed);
  b.portal('portal-robot', x, 0);
  let cx = x + Math.round(8 * m);
  const end = x + len;
  while (cx < end) {
    const kind = Math.floor(r() * 4);
    if (kind === 0) { b.spikes(cx, 2); cx += 2; }
    else if (kind === 1) { const h = 2 + Math.floor(r() * 2); b.blocks(cx, 0, 3, h); cx += 3; }
    else if (kind === 2) { b.blocks(cx, 0, 2, 1).spikes(cx + 2, 2).blocks(cx + 4, 0, 2, 2); cx += 6; }
    else { b.spikes(cx, 3); cx += 3; }
    cx += Math.round(gap * m * (0.85 + r() * 0.4));
  }
  return cx;
}
