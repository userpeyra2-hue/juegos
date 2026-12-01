// Genera los 12 niveles oficiales en levels/official/*.json y comprueba con el bot
// que cada uno se puede completar (y que cada moneda se puede conseguir).
// El bot solo puede cambiar la entrada cada D ticks: cuanto más fácil el nivel,
// más grande es D, así se garantiza que no hacen falta reflejos "perfectos".
// Uso: npm run levels            (todos)
//      npm run levels -- 3 5     (solo los niveles 3 y 5)
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { World } from '../src/engine/world.ts';
import { solve } from '../src/engine/solver.ts';
import { createPlayer, step } from '../src/engine/physics.ts';
import type { Difficulty, LevelData } from '../src/engine/types.ts';
import { LevelBuilder } from './levelkit.ts';
import { ballRun, ceilingRun, cubeRun, portalCol, robotRun, shipRun, ufoRun, waveRun } from './sections.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'levels', 'official');

/** Granularidad de reacción del bot (ticks a 240 Hz) según la dificultad. */
const REACTION: Record<Difficulty, number> = {
  facil: 15, normal: 12, dificil: 10, 'mas-dificil': 8, insano: 7, demon: 6,
};

type Maker = (seed: number) => LevelData;
const LEVELS: Record<number, Maker> = {};

// ============ 1. Cubo básico y pinchos ============
LEVELS[1] = () => {
  const b = new LevelBuilder();
  b.deco('deco-ring', 8, 4).deco('deco-chevron', 12, 1).deco('deco-chevron', 13, 1);
  b.spikes(22);
  b.spikes(34);
  b.spikes(46, 2);
  b.col(60, 1).col(61, 1).col(62, 1);
  b.spikes(72);
  b.spikes(84, 2);
  b.blocks(96, 0, 3, 1).blocks(99, 0, 3, 2);
  b.spikes(106);
  b.coin(0, 115, 2.4);
  b.spikes(116, 3);
  b.color(125, 'bg', '#2a1660');
  b.blocks(132, 0, 2, 1).spikes(134, 2).blocks(136, 0, 2, 1).spikes(138, 2).blocks(140, 0, 2, 1);
  b.spikes(150);
  b.spikes(156);
  b.spikes(162);
  b.blocks(172, 1, 6, 1).pit(172, 6);
  b.spikes(184, 2);
  b.blocks(194, 0, 2, 1).blocks(196, 0, 2, 2).blocks(198, 0, 2, 3);
  b.coin(1, 198.5, 5.6);
  b.pad('yellow', 196.5, 2);
  b.spikes(204, 3);
  b.color(212, 'bg', '#123a4a');
  b.spikes(218).spikes(224, 2).spikes(232);
  b.blocks(242, 0, 8, 1).spikes(244, 1, 1).spikes(248, 1, 1);
  b.spikes(256, 2);
  b.coin(2, 266, 2.6);
  b.spikes(266);
  b.spikes(276, 3);
  return b.build({
    name: 'Primer Latido', songId: 'pulso-01', bg: '#1a2a6c', ground: '#2d5bd7', difficulty: 'facil',
    description: 'Salta los pinchos al ritmo. Mantén presionado para saltar seguido.',
  });
};

// ============ 2. Orbes y pads ============
LEVELS[2] = seed => {
  const b = new LevelBuilder();
  let x = cubeRun(b, 10, 60, 1, seed, ['S', 'SS', 'PAD', 'B']);
  b.color(x, 'bg', '#3b1a5a');
  x = cubeRun(b, x, 120, 1, seed + 1, ['ORB', 'PINK', 'PAD', 'S', 'TOWER']);
  b.color(x, 'bg', '#5a1a3b');
  x = cubeRun(b, x, 110, 1, seed + 2, ['ORB', 'TOWER', 'PINK', 'SS', 'PAD']);
  return b.build({
    name: 'Saltos de Luz', songId: 'pulso-02', bg: '#1a3a5a', ground: '#9a4dff', difficulty: 'facil',
    description: 'Orbes: haz clic al tocarlos. Pads: te lanzan solos.',
  });
};

// ============ 3. Nave ============
LEVELS[3] = seed => {
  const b = new LevelBuilder();
  let x = cubeRun(b, 10, 50, 1, seed, ['S', 'SS', 'B']);
  x = shipRun(b, x + 4, 190, 1, seed + 1, 4.4, 10);
  b.color(x - 100, 'bg', '#4a1030');
  portalCol(b, 'portal-cube', x + 2);
  cubeRun(b, x + 4, 60, 1, seed + 2, ['S', 'SS', 'STEP']);
  return b.build({
    name: 'Turbina', songId: 'pulso-03', bg: '#2a0f3a', ground: '#ff6bd6', difficulty: 'normal',
    description: 'Mantén para subir con la nave, suelta para bajar.',
  });
};

// ============ 4. Gravedad invertida ============
LEVELS[4] = seed => {
  const b = new LevelBuilder();
  let x = cubeRun(b, 10, 40, 1, seed, ['S', 'SS', 'B']);
  x = ceilingRun(b, x + 4, 80, 1, seed + 1, 6, 10);
  x = cubeRun(b, x, 50, 1, seed + 2, ['S', 'SS', 'ORB']);
  b.color(x, 'bg', '#103a2a');
  x = ceilingRun(b, x + 4, 90, 1, seed + 3, 5, 9);
  cubeRun(b, x, 60, 1, seed + 4, ['S', 'SS', 'STEP', 'PINK']);
  return b.build({
    name: 'Cielo al Revés', songId: 'pulso-04', bg: '#0f2a4a', ground: '#ffe14d', difficulty: 'normal',
    description: 'Los portales amarillos te ponen cabeza abajo.',
  });
};

// ============ 5. Bola ============
LEVELS[5] = seed => {
  const b = new LevelBuilder();
  let x = cubeRun(b, 10, 30, 1, seed, ['S', 'SS']);
  x = ballRun(b, x + 4, 230, 1, seed + 1, 7, true);
  b.color(x - 120, 'bg', '#4a2a10');
  portalCol(b, 'portal-cube', x + 2);
  cubeRun(b, x + 4, 40, 1, seed + 2, ['S', 'SS']);
  return b.build({
    name: 'Rebote', songId: 'pulso-05', bg: '#3a1a0a', ground: '#ff9a3d', difficulty: 'dificil',
    description: 'Cada clic invierte la gravedad de la bola.',
  });
};

// ============ 6. Cambios de velocidad ============
LEVELS[6] = seed => {
  const b = new LevelBuilder();
  let x = cubeRun(b, 10, 60, 0.8, seed, ['S', 'SS', 'B']);
  portalCol(b, 'speed-normal', x, 2);
  x = cubeRun(b, x + 2, 60, 1, seed + 1, ['S', 'SS', 'SSS', 'STEP']);
  portalCol(b, 'speed-fast', x, 2);
  b.color(x, 'bg', '#0a3a3a');
  x = cubeRun(b, x + 2, 80, 1.25, seed + 2, ['S', 'SS', 'SSS', 'ORB', 'PAD']);
  x = shipRun(b, x + 4, 100, 1.25, seed + 3, 4.4, 10);
  portalCol(b, 'portal-cube', x + 2);
  portalCol(b, 'speed-faster', x + 4, 2);
  b.color(x, 'bg', '#3a0a2a');
  x = cubeRun(b, x + 6, 90, 1.6, seed + 4, ['S', 'SS', 'SSS', 'B']);
  portalCol(b, 'speed-normal', x, 2);
  cubeRun(b, x + 2, 40, 1, seed + 5, ['S', 'SS']);
  return b.build({
    name: 'Marchas', songId: 'pulso-06', speed: 'slow', bg: '#1a2a3a', ground: '#5dff8a', difficulty: 'dificil',
    description: 'Los portales de flechas cambian tu velocidad.',
  });
};

// ============ 7. OVNI ============
LEVELS[7] = seed => {
  const b = new LevelBuilder();
  let x = cubeRun(b, 10, 30, 1, seed, ['S', 'SS']);
  x = ufoRun(b, x + 4, 230, 1, seed + 1, 4.8, 9);
  b.color(x - 110, 'bg', '#3a3a0a');
  portalCol(b, 'portal-cube', x + 2);
  cubeRun(b, x + 4, 40, 1, seed + 2, ['S', 'SS', 'B']);
  return b.build({
    name: 'Platillo', songId: 'pulso-07', bg: '#2a2a0a', ground: '#ffe14d', difficulty: 'dificil',
    description: 'Cada clic da un pequeño impulso hacia arriba.',
  });
};

// ============ 8. Mini y espejo ============
LEVELS[8] = seed => {
  const b = new LevelBuilder();
  let x = cubeRun(b, 10, 30, 1, seed, ['S', 'SS']);
  portalCol(b, 'portal-mini', x);
  x = cubeRun(b, x + 2, 80, 1, seed + 1, ['S', 'SS', 'HS', 'B']);
  portalCol(b, 'portal-mirror', x);
  b.color(x, 'bg', '#3a0a3a');
  x = cubeRun(b, x + 2, 70, 1, seed + 2, ['S', 'SS', 'HS', 'B', 'ORB']);
  x = shipRun(b, x + 4, 90, 1, seed + 3, 3.6, 9);
  portalCol(b, 'portal-cube', x + 2);
  portalCol(b, 'portal-big', x + 3);
  portalCol(b, 'portal-unmirror', x + 4);
  cubeRun(b, x + 6, 50, 1, seed + 4, ['S', 'SS', 'SSS']);
  return b.build({
    name: 'Reflejo Chico', songId: 'pulso-08', bg: '#1a0a3a', ground: '#ff6bd6', difficulty: 'mas-dificil',
    description: 'Hazte pequeño y mira el mundo al revés.',
  });
};

// ============ 9. Onda ============
LEVELS[9] = seed => {
  const b = new LevelBuilder();
  let x = cubeRun(b, 10, 30, 1, seed, ['S', 'SS']);
  x = waveRun(b, x + 4, 200, 1, seed + 1, 3.6);
  portalCol(b, 'portal-mini', x);
  b.color(x, 'bg', '#0a2a4a');
  x = waveRun(b, x + 2, 80, 1, seed + 2, 3.4, true);
  portalCol(b, 'portal-big', x + 1);
  portalCol(b, 'portal-cube', x + 2);
  cubeRun(b, x + 4, 40, 1, seed + 3, ['S', 'SS']);
  return b.build({
    name: 'Zigzag', songId: 'pulso-09', bg: '#0a1a3a', ground: '#4dc3ff', difficulty: 'mas-dificil',
    description: 'La onda sube y baja en diagonal. ¡Sin inercia!',
  });
};

// ============ 10. Robot ============
LEVELS[10] = seed => {
  const b = new LevelBuilder();
  let x = cubeRun(b, 10, 30, 1, seed, ['S', 'SS']);
  x = robotRun(b, x + 4, 260, 1, seed + 1, 7);
  b.color(x - 130, 'bg', '#2a2a2a');
  portalCol(b, 'portal-cube', x + 2);
  cubeRun(b, x + 4, 30, 1, seed + 2, ['S', 'SS']);
  return b.build({
    name: 'Engranaje', songId: 'pulso-10', bg: '#1a1a24', ground: '#c0c8d8', difficulty: 'insano',
    description: 'Cuanto más mantienes, más alto salta el robot.',
  });
};

// ============ 11. Mezcla rápida ============
LEVELS[11] = seed => {
  const b = new LevelBuilder();
  const m = 1.25;
  let x = cubeRun(b, 10, 60, m, seed, ['S', 'SS', 'SSS', 'ORB', 'PAD']);
  x = shipRun(b, x + 4, 80, m, seed + 1, 4, 9, true);
  x = ballRun(b, x + 2, 80, m, seed + 2, 7);
  b.color(x, 'bg', '#3a0a1a');
  x = ufoRun(b, x + 2, 80, m, seed + 3, 4.6, 9);
  x = waveRun(b, x + 2, 80, m, seed + 4, 3.4);
  portalCol(b, 'portal-cube', x + 1);
  x = robotRun(b, x + 4, 70, m, seed + 5, 7);
  b.color(x, 'bg', '#0a3a1a');
  portalCol(b, 'portal-cube', x + 2);
  cubeRun(b, x + 4, 50, m, seed + 6, ['S', 'SS', 'SSS']);
  return b.build({
    name: 'Todo a la Vez', songId: 'pulso-11', speed: 'fast', bg: '#1a0a2a', ground: '#5dff8a', difficulty: 'insano',
    description: 'Todos los modos, uno tras otro, a velocidad rápida.',
  });
};

// ============ 12. Demon final ============
LEVELS[12] = seed => {
  const b = new LevelBuilder();
  const m = 2;
  let x = cubeRun(b, 10, 90, m, seed, ['S', 'SS', 'SSS', 'ORB', 'B']);
  x = shipRun(b, x + 4, 110, m, seed + 1, 3.8, 9, true);
  b.color(x, 'bg', '#2a0000');
  x = ballRun(b, x + 2, 110, m, seed + 2, 6);
  x = ufoRun(b, x + 2, 110, m, seed + 3, 4.4, 9);
  b.color(x, 'ground', '#ff2222');
  x = waveRun(b, x + 2, 110, m, seed + 4, 3.2);
  portalCol(b, 'portal-mini', x);
  x = waveRun(b, x + 1, 70, m, seed + 5, 3, true);
  portalCol(b, 'portal-big', x);
  portalCol(b, 'portal-cube', x + 1);
  x = robotRun(b, x + 4, 110, m, seed + 6, 6);
  portalCol(b, 'portal-cube', x + 2);
  b.color(x, 'bg', '#000000');
  x = ceilingRun(b, x + 6, 90, m, seed + 7, 6, 8);
  cubeRun(b, x, 80, m, seed + 8, ['S', 'SS', 'SSS']);
  return b.build({
    name: 'Núcleo Rojo', songId: 'pulso-12', speed: 'extreme', bg: '#1a0000', ground: '#ff4d4d', difficulty: 'demon',
    description: 'El desafío final: todos los modos a velocidad extrema.',
  });
};

/** Recorrido de la solución del bot (para colocar monedas cerca de él). */
function trace(world: World, inputs: boolean[], D: number) {
  const s = createPlayer(world);
  const pts: { x: number; y: number }[] = [];
  for (let t = 0; !s.dead && !s.won; t++) {
    step(s, world, { held: inputs[Math.floor(t / D)] ?? false });
    if (t % 12 === 0) pts.push({ x: s.x, y: s.y });
  }
  return pts;
}

function withCoins(data: LevelData, D: number): LevelData | null {
  if (data.objects.some(o => o.type === 'coin')) return data;
  const base = new World(data);
  const sol = solve(base, { decisionTicks: D });
  if (!sol.ok) return data;
  const pts = trace(base, sol.inputs, D);
  let nextId = Math.max(...data.objects.map(o => o.id)) + 1;
  let cur = data;
  for (const [i, f] of [0.3, 0.58, 0.85].entries()) {
    const p = pts[Math.floor(pts.length * f)];
    let placed = false;
    for (const off of [1.6, 1.2, 0.8, 0.4, 0]) {
      const coin = { id: nextId, type: 'coin', x: Math.round(p.x + 2), y: Math.round((p.y + off) * 2) / 2, rot: 0, flipX: false, flipY: false, props: { index: i } };
      const cand: LevelData = { ...cur, objects: [...cur.objects, coin] };
      if (solve(new World(cand), { decisionTicks: D, requireCoins: 1 << i, maxNodes: 150_000 }).ok) {
        cur = cand;
        nextId++;
        placed = true;
        break;
      }
    }
    if (!placed) return null;
  }
  return cur;
}

const args = process.argv.slice(2).map(Number).filter(n => n > 0);
const which = args.length ? args : Object.keys(LEVELS).map(Number);
mkdirSync(outDir, { recursive: true });
let failed = false;
for (const n of which) {
  const t0 = Date.now();
  let data: LevelData | null = null;
  let seedUsed = 0;
  let lastFurthest = 0;
  // Si una semilla da un nivel imposible, se prueba otra.
  for (let attempt = 0; attempt < 12 && !data; attempt++) {
    const seed = n * 1000 + attempt * 17;
    const cand = LEVELS[n](seed);
    const D = REACTION[cand.meta.difficulty ?? 'normal'];
    const r = solve(new World(cand), { decisionTicks: D });
    lastFurthest = r.furthest;
    if (!r.ok) continue;
    const coined = withCoins(cand, D);
    if (coined) { data = coined; seedUsed = seed; }
  }
  if (!data) {
    console.log(`Nivel ${n}: NO se encontró una versión posible (máx. x=${lastFurthest.toFixed(1)})`);
    failed = true;
    continue;
  }
  const world = new World(data);
  const D = REACTION[data.meta.difficulty ?? 'normal'];
  let report = `Nivel ${String(n).padStart(2)} ${data.meta.name.padEnd(16)} semilla ${seedUsed} · ${world.endX} bloques · ${world.timeAtX(world.endX).toFixed(1)} s · reacción ${((D / 240) * 1000).toFixed(0)} ms`;
  for (let c = 0; c < world.coinCount; c++) {
    const r = solve(world, { decisionTicks: D, requireCoins: 1 << c });
    report += ` · moneda${c + 1} ${r.ok ? 'ok' : 'NO'}`;
    if (!r.ok) failed = true;
  }
  console.log(`${report} (${Date.now() - t0} ms)`);
  writeFileSync(join(outDir, `${String(n).padStart(2, '0')}.json`), JSON.stringify(data));
}
if (failed) {
  console.log('Hay niveles o monedas imposibles.');
  process.exitCode = 1;
}
