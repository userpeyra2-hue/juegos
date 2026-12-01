// Pista: spline cerrada (Catmull-Rom centrípeta) muestreada cada 1 m.
// Da todo lo que necesitan la física (altura, superficie, distancia a los muros),
// el puntaje (zonas de drift y de clipping), la IA (línea ideal) y el dibujo.
import { SURFACES, type Surface, type TrackDef, type TrackPoint } from '../types.ts';
import { makeObstacles, type Obstacle } from './props.ts';

export const SHOULDER = 2.6; // banquina entre el borde de la pista y el muro (m)
const STEP = 1; // metros entre muestras
/** Las calles son más anchas que el ancho escrito en los datos (entran 6 autos sin amontonarse). */
export const ROAD_SCALE = 1.4;
/** Margen lateral que deja la IA alrededor de un obstáculo (medio auto + aire). */
const OBST_MARGIN = 1.8;

export interface DriftZone { id: number; start: number; end: number; apex: number; dir: number }
export interface ClipPoint { i: number; x: number; z: number; y: number; side: number; zone: number }

export interface TrackQuery {
  i: number; // muestra más cercana
  d: number; // desvío lateral (+ = izquierda)
  y: number; // altura del piso
  half: number; // medio ancho de la pista
  wall: number; // distancia del centro al muro
  surface: Surface;
  onRoad: boolean;
}

export class Track {
  readonly def: TrackDef;
  readonly reversed: boolean;
  readonly n: number;
  readonly x: Float64Array;
  readonly z: Float64Array;
  readonly y: Float64Array;
  readonly half: Float64Array;
  readonly tx: Float64Array; // tangente
  readonly tz: Float64Array;
  readonly curv: Float64Array; // curvatura suavizada (1/m, + = izquierda)
  readonly surf: Uint8Array;
  readonly length: number;
  readonly zones: DriftZone[] = [];
  readonly clips: ClipPoint[] = [];
  readonly checkpoints: number[] = [];
  /** Línea ideal: desvío lateral y velocidad objetivo por muestra */
  readonly lineOff: Float64Array;
  readonly lineSpeed: Float64Array;
  readonly bounds: { minX: number; maxX: number; minZ: number; maxZ: number; minY: number; maxY: number };
  /** Piezas sólidas sobre la calzada */
  readonly obstacles: Obstacle[];
  /** 1 en las muestras que van sobre un puente (abajo hay agua) */
  readonly bridge: Uint8Array;
  /** Tramos bloqueados por obstáculos en cada muestra afectada: [desde, hasta] en desvío lateral */
  private blocked = new Map<number, [number, number][]>();
  private grid = new Map<number, number[]>();
  private readonly cell = 12;

  constructor(def: TrackDef, reversed = false) {
    this.def = def;
    this.reversed = reversed;
    const pts = expandPoints(def.points);
    if (reversed) {
      // mismo punto de largada, sentido contrario
      pts.reverse();
      pts.unshift(pts.pop()!);
      // la superficie/ancho de cada tramo pasa al punto que ahora lo empieza
      const surfs = pts.map(p => p.s), widths = pts.map(p => p.w);
      for (let k = 0; k < pts.length; k++) {
        pts[k].s = surfs[(k + 1) % pts.length];
        pts[k].w = widths[k];
      }
    }
    // --- spline densa ---
    const dense: { x: number; z: number; y: number; w: number; s: Surface }[] = [];
    const m = pts.length;
    for (let k = 0; k < m; k++) {
      const p0 = pts[(k - 1 + m) % m], p1 = pts[k], p2 = pts[(k + 1) % m], p3 = pts[(k + 2) % m];
      const segLen = Math.hypot(p2.x - p1.x, p2.z - p1.z);
      const sub = Math.max(8, Math.ceil(segLen / 0.5));
      for (let j = 0; j < sub; j++) {
        const t = j / sub;
        const [x, z] = catmull(p0, p1, p2, p3, t);
        const ty = t;
        dense.push({ x, z, y: p1.y + (p2.y - p1.y) * ty, w: p1.w + (p2.w - p1.w) * ty, s: p1.s });
      }
    }
    // --- remuestreo uniforme ---
    const cum = [0];
    for (let k = 1; k <= dense.length; k++) {
      const a = dense[k - 1], b = dense[k % dense.length];
      cum.push(cum[k - 1] + Math.hypot(b.x - a.x, b.z - a.z));
    }
    const total = cum[dense.length];
    const n = Math.max(50, Math.round(total / STEP));
    this.n = n;
    this.length = total;
    this.x = new Float64Array(n); this.z = new Float64Array(n); this.y = new Float64Array(n);
    this.half = new Float64Array(n); this.tx = new Float64Array(n); this.tz = new Float64Array(n);
    this.curv = new Float64Array(n); this.surf = new Uint8Array(n);
    let k = 0;
    for (let i = 0; i < n; i++) {
      const s = (i / n) * total;
      while (cum[k + 1] < s) k++;
      const a = dense[k], b = dense[(k + 1) % dense.length];
      const f = (s - cum[k]) / Math.max(1e-9, cum[k + 1] - cum[k]);
      this.x[i] = a.x + (b.x - a.x) * f;
      this.z[i] = a.z + (b.z - a.z) * f;
      this.y[i] = a.y + (b.y - a.y) * f;
      this.half[i] = (a.w + (b.w - a.w) * f) / 2;
      this.surf[i] = SURFACES.indexOf(a.s);
    }
    // suavizar alturas y anchos (sin escalones entre puntos de control)
    smoothCircular(this.y, 14);
    smoothCircular(this.half, 10);
    // tangentes y curvatura
    const heading = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const a = (i - 1 + n) % n, b = (i + 1) % n;
      const dx = this.x[b] - this.x[a], dz = this.z[b] - this.z[a];
      const l = Math.hypot(dx, dz) || 1;
      this.tx[i] = dx / l; this.tz[i] = dz / l;
      heading[i] = Math.atan2(this.tx[i], this.tz[i]);
    }
    const raw = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const a = (i - 4 + n) % n, b = (i + 4) % n;
      raw[i] = wrapAngle(heading[b] - heading[a]) / (8 * STEP);
    }
    for (let i = 0; i < n; i++) {
      let s = 0;
      for (let j = -6; j <= 6; j++) s += raw[(i + j + n) % n];
      this.curv[i] = s / 13;
    }
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < n; i++) {
      minX = Math.min(minX, this.x[i]); maxX = Math.max(maxX, this.x[i]);
      minZ = Math.min(minZ, this.z[i]); maxZ = Math.max(maxZ, this.z[i]);
      minY = Math.min(minY, this.y[i]); maxY = Math.max(maxY, this.y[i]);
      const key = this.key(Math.floor(this.x[i] / this.cell), Math.floor(this.z[i] / this.cell));
      let list = this.grid.get(key);
      if (!list) this.grid.set(key, list = []);
      list.push(i);
    }
    this.bounds = { minX, maxX, minZ, maxZ, minY, maxY };
    // checkpoints: 10 repartidos; el 0 es la línea de llegada
    for (let c = 0; c < 10; c++) this.checkpoints.push(Math.floor((c / 10) * n));
    this.findZones();
    this.obstacles = makeObstacles(def.props);
    this.bridge = new Uint8Array(n);
    for (const d of def.decor ?? []) {
      if (!d.type.startsWith('puente') || d.x2 === undefined || d.z2 === undefined) continue;
      const ax = d.x, az = d.z, bx = d.x2, bz = d.z2!, L2 = (bx - ax) ** 2 + (bz - az) ** 2;
      for (let i = 0; i < n; i++) {
        const f = ((this.x[i] - ax) * (bx - ax) + (this.z[i] - az) * (bz - az)) / L2;
        if (f < 0 || f > 1) continue;
        const px = ax + (bx - ax) * f, pz = az + (bz - az) * f;
        if (Math.hypot(this.x[i] - px, this.z[i] - pz) < 15) this.bridge[i] = 1;
      }
    }
    this.lineOff = new Float64Array(n);
    this.lineSpeed = new Float64Array(n);
    this.computeBlocked();
    this.computeLine();
  }

  /** Para cada obstáculo, qué franja de la calzada tapa en las muestras cercanas. */
  private computeBlocked() {
    const n = this.n;
    for (const o of this.obstacles) {
      const i0 = this.nearest(o.x, o.z);
      const reach = Math.ceil(o.r + 7);
      for (let k = -reach; k <= reach; k++) {
        const i = (i0 + k + n) % n;
        const dx = o.x - this.x[i], dz = o.z - this.z[i];
        const along = dx * this.tx[i] + dz * this.tz[i];
        // extensión del obstáculo a lo largo y a lo ancho de la pista en esta muestra
        const ea = o.round ? o.r : Math.abs(this.tx[i]) * o.hw + Math.abs(this.tz[i]) * o.hd;
        const el = o.round ? o.r : Math.abs(this.tz[i]) * o.hw + Math.abs(this.tx[i]) * o.hd;
        if (Math.abs(along) > ea + 3.5) continue;
        const d = dx * this.tz[i] - dz * this.tx[i];
        let list = this.blocked.get(i);
        if (!list) this.blocked.set(i, list = []);
        list.push([d - el - OBST_MARGIN, d + el + OBST_MARGIN]);
      }
    }
  }

  /** ¿Hay obstáculos en la muestra i? */
  hasObstacle(i: number) { return this.blocked.has(((i % this.n) + this.n) % this.n); }

  /**
   * Lleva un desvío lateral al carril libre más cercano (sin obstáculos) dentro de la calzada.
   * `margin` es lo que se deja contra el borde de la pista.
   */
  clampFree(i: number, off: number, margin = 1.5): number {
    const k = ((Math.round(i) % this.n) + this.n) % this.n;
    const lim = Math.max(0, this.half[k] - margin);
    off = Math.max(-lim, Math.min(lim, off));
    const list = this.blocked.get(k);
    if (!list) return off;
    // carriles libres = calzada menos las franjas bloqueadas
    const lanes = freeLanes(-lim, lim, list);
    if (!lanes.length) return off;
    let best = off, bd = Infinity;
    for (const [a, b] of lanes) {
      const c = Math.max(a, Math.min(b, off));
      if (Math.abs(c - off) < bd) { bd = Math.abs(c - off); best = c; }
    }
    return best;
  }

  private key(cx: number, cz: number) { return (cx + 4096) * 8192 + (cz + 4096); }

  surfaceAt(i: number): Surface { return SURFACES[this.surf[((i % this.n) + this.n) % this.n]]; }

  /** Muestra más cercana a (x, z). Con `hint` busca primero cerca de la anterior (rápido y sin saltos). */
  nearest(x: number, z: number, hint = -1): number {
    const n = this.n;
    if (hint >= 0) {
      let best = -1, bd = Infinity;
      for (let j = -30; j <= 30; j++) {
        const i = (hint + j + n) % n;
        const d = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2;
        if (d < bd) { bd = d; best = i; }
      }
      const lim = this.half[best] + SHOULDER + 6;
      if (bd < lim * lim) return best;
    }
    const cx = Math.floor(x / this.cell), cz = Math.floor(z / this.cell);
    let best = 0, bd = Infinity;
    for (let r = 0; r < 6; r++) {
      for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) {
        if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue;
        const list = this.grid.get(this.key(cx + a, cz + b));
        if (!list) continue;
        for (const i of list) {
          const d = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2;
          if (d < bd) { bd = d; best = i; }
        }
      }
      if (bd < ((r) * this.cell) ** 2) break;
    }
    if (bd === Infinity) {
      for (let i = 0; i < n; i++) {
        const d = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2;
        if (d < bd) { bd = d; best = i; }
      }
    }
    return best;
  }

  query(x: number, z: number, hint = -1): TrackQuery {
    const n = this.n;
    const i = this.nearest(x, z, hint);
    const dx = x - this.x[i], dz = z - this.z[i];
    const u = dx * this.tx[i] + dz * this.tz[i];
    const d = dx * this.tz[i] - dz * this.tx[i];
    const j = u >= 0 ? (i + 1) % n : (i - 1 + n) % n;
    const f = Math.min(1, Math.abs(u) / STEP);
    const y = this.y[i] + (this.y[j] - this.y[i]) * f;
    const half = this.half[i] + (this.half[j] - this.half[i]) * f;
    const onRoad = Math.abs(d) <= half;
    return { i, d, y, half, wall: half + SHOULDER, surface: onRoad ? this.surfaceAt(i) : this.def.shoulder, onRoad };
  }

  /** Posición en el mundo de un punto de la pista con desvío lateral `off`. */
  point(i: number, off = 0): { x: number; z: number; y: number } {
    const k = ((Math.round(i) % this.n) + this.n) % this.n;
    return { x: this.x[k] + this.tz[k] * off, z: this.z[k] - this.tx[k] * off, y: this.y[k] };
  }

  headingAt(i: number) {
    const k = ((Math.round(i) % this.n) + this.n) % this.n;
    return Math.atan2(this.tx[k], this.tz[k]);
  }

  /** Lugar de largada número `slot` (grilla de a dos, detrás de la línea). */
  gridSlot(slot: number): { x: number; z: number; y: number; heading: number; i: number } {
    const back = 12 + Math.floor(slot / 2) * 9;
    const i = (this.n - Math.round(back / STEP)) % this.n;
    const off = (slot % 2 === 0 ? 1 : -1) * Math.min(this.half[i] * 0.45, 3.6);
    const p = this.point(i, off);
    return { ...p, heading: this.headingAt(i), i };
  }

  /** Distancia recorrida en metros de la muestra a a la b, hacia adelante. */
  ahead(a: number, b: number) { return (((b - a) % this.n) + this.n) % this.n * STEP; }

  private findZones() {
    const n = this.n;
    const TH = 1 / 70; // radio < 70 m = curva
    const inCorner = (i: number) => Math.abs(this.curv[i]) > TH;
    // arrancar fuera de una curva
    let s0 = 0;
    while (s0 < n && inCorner(s0)) s0++;
    if (s0 >= n) s0 = 0;
    let i = 0, id = 0;
    while (i < n) {
      const k = (s0 + i) % n;
      if (!inCorner(k)) { i++; continue; }
      let j = i;
      const dir = Math.sign(this.curv[k]);
      let apex = k, best = 0;
      while (j < n && inCorner((s0 + j) % n) && Math.sign(this.curv[(s0 + j) % n]) === dir) {
        const kk = (s0 + j) % n;
        if (Math.abs(this.curv[kk]) > best) { best = Math.abs(this.curv[kk]); apex = kk; }
        j++;
      }
      if (j - i >= 14) {
        const start = (s0 + i - 10 + n) % n, end = (s0 + j + 10) % n;
        const last = this.zones[this.zones.length - 1];
        // dos curvas seguidas al mismo lado o muy pegadas forman una sola zona
        if (last && this.ahead(last.end, start) < 25 && this.ahead(last.end, start) < n / 2) {
          last.end = end;
        } else {
          this.zones.push({ id: id++, start, end, apex, dir });
        }
        // punto de clipping: lado de afuera del vértice
        const off = -dir * (this.half[apex] + SHOULDER - 1.2);
        const p = this.point(apex, off);
        this.clips.push({ i: apex, x: p.x, z: p.z, y: p.y, side: -dir, zone: this.zones.length - 1 });
      }
      i = j + 1;
    }
  }

  zoneAt(i: number): DriftZone | null {
    for (const zn of this.zones) {
      if (this.ahead(zn.start, i) <= this.ahead(zn.start, zn.end)) return zn;
    }
    return null;
  }

  private computeLine() {
    const n = this.n;
    const off = this.lineOff;
    // banda elástica: cada punto se acerca al promedio de sus vecinos (menos curvatura), dentro del ancho
    const px = new Float64Array(n), pz = new Float64Array(n);
    // primero sin obstáculos; después, si hay, la línea se acomoda al carril libre más cercano
    const iters = this.blocked.size ? 280 : 160;
    for (let it = 0; it < iters; it++) {
      const avoid = it >= 160;
      for (let i = 0; i < n; i++) { const p = this.point(i, off[i]); px[i] = p.x; pz[i] = p.z; }
      for (let i = 0; i < n; i++) {
        const a = (i - 8 + n) % n, b = (i + 8) % n;
        const mx = (px[a] + px[b]) / 2, mz = (pz[a] + pz[b]) / 2;
        const target = (mx - this.x[i]) * this.tz[i] - (mz - this.z[i]) * this.tx[i];
        const lim = Math.max(0, this.half[i] - 1.6);
        const o = off[i] + (target - off[i]) * 0.5;
        off[i] = avoid ? this.clampFree(i, o, 1.6) : Math.max(-lim, Math.min(lim, o));
      }
    }
    // velocidad objetivo por curvatura de la línea y límites de frenado/aceleración
    for (let i = 0; i < n; i++) { const p = this.point(i, off[i]); px[i] = p.x; pz[i] = p.z; }
    const v = this.lineSpeed;
    for (let i = 0; i < n; i++) {
      const a = (i - 6 + n) % n, b = (i + 6) % n;
      const h1 = Math.atan2(px[i] - px[a], pz[i] - pz[a]), h2 = Math.atan2(px[b] - px[i], pz[b] - pz[i]);
      const k = Math.abs(wrapAngle(h2 - h1)) / 6 + 1e-4;
      const mu = SURFACE_MU[this.surfaceAt(i)];
      v[i] = Math.min(58, Math.sqrt((mu * 9.81 * 0.95) / k));
    }
    for (let pass = 0; pass < 2; pass++) {
      for (let s = 2 * n; s > 0; s--) { // hacia atrás: frenar a tiempo
        const i = s % n, j = (s + 1) % n;
        v[i] = Math.min(v[i], Math.sqrt(v[j] ** 2 + 2 * 7 * STEP));
      }
      for (let s = 0; s < 2 * n; s++) { // hacia adelante: aceleración limitada
        const i = (s + 1) % n, j = s % n;
        v[i] = Math.min(v[i], Math.sqrt(v[j] ** 2 + 2 * 4.5 * STEP));
      }
    }
  }
}

/** Agarre base de cada superficie (lo usan la física y la IA). */
export const SURFACE_MU: Record<Surface, number> = {
  asphalt: 1.0, wet: 0.7, cobble: 0.86, dirt: 0.74, gravel: 0.64, sand: 0.52, grass: 0.5,
};
/** Resistencia a la rodadura extra (arena y pasto frenan). */
export const SURFACE_DRAG: Record<Surface, number> = {
  asphalt: 0.012, wet: 0.014, cobble: 0.018, dirt: 0.03, gravel: 0.035, sand: 0.09, grass: 0.06,
};

function expandPoints(points: TrackPoint[]) {
  let w = 10, s: Surface = 'asphalt';
  return points.map(p => {
    if (p[3] !== undefined) w = p[3];
    if (p[4] !== undefined) s = p[4];
    return { x: p[0], z: p[1], y: p[2], w: Math.min(42, w * ROAD_SCALE), s };
  });
}

/** Tramos libres de [lo, hi] después de sacar las franjas bloqueadas. */
function freeLanes(lo: number, hi: number, blocked: [number, number][]): [number, number][] {
  let lanes: [number, number][] = [[lo, hi]];
  for (const [a, b] of blocked) {
    const next: [number, number][] = [];
    for (const [c, d] of lanes) {
      if (b <= c || a >= d) { next.push([c, d]); continue; }
      if (a > c) next.push([c, a]);
      if (b < d) next.push([b, d]);
    }
    lanes = next;
  }
  return lanes.filter(([a, b]) => b - a > 0.3);
}

type P = { x: number; z: number };
function catmull(p0: P, p1: P, p2: P, p3: P, t: number): [number, number] {
  // Catmull-Rom centrípeta (alfa 0.5): no hace rulos en curvas cerradas
  const d = (a: P, b: P) => Math.max(1e-4, Math.pow(Math.hypot(b.x - a.x, b.z - a.z), 0.5));
  const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
  const tt = t1 + (t2 - t1) * t;
  const lerp = (a: P, b: P, ta: number, tb: number): P => {
    const f = (tt - ta) / (tb - ta);
    return { x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f };
  };
  const a1 = lerp(p0, p1, t0, t1), a2 = lerp(p1, p2, t1, t2), a3 = lerp(p2, p3, t2, t3);
  const b1 = lerp(a1, a2, t0, t2), b2 = lerp(a2, a3, t1, t3);
  const c = lerp(b1, b2, t1, t2);
  return [c.x, c.z];
}

function smoothCircular(a: Float64Array, r: number) {
  const n = a.length, src = Float64Array.from(a);
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = -r; j <= r; j++) s += src[(i + j + n) % n];
    a[i] = s / (2 * r + 1);
  }
}
export function wrapAngle(a: number) {
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
}
