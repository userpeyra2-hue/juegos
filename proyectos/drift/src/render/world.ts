// Construye el mundo 3D de una pista: asfalto/tierra/etc. por tramos, banquinas, muros, pianos en las
// zonas de drift, marcas de clipping, largada, terreno, agua, montañas, cielo, luz según la hora y
// la ambientación de cada país (árboles, casas, ciudad, puerto, mercado, cactus...).
import * as THREE from 'three';
import { SHOULDER, type Track } from '../track/track.ts';
import type { Quality } from '../save.ts';
import type { Surface, Theme, TimeOfDay } from '../types.ts';
import { facadeTexture, Landmarks } from './landmarks.ts';

// ---------- utilidades ----------
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
function vnoise(x: number, z: number) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const h = (a: number, b: number) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = h(xi, zi), b = h(xi + 1, zi), c = h(xi, zi + 1), d = h(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export const fbm = (x: number, z: number) => vnoise(x, z) * 0.55 + vnoise(x * 2.1, z * 2.1) * 0.28 + vnoise(x * 4.3, z * 4.3) * 0.17;

const texCache = new Map<string, THREE.CanvasTexture>();
function canvasTex(key: string, size: number, draw: (g: CanvasRenderingContext2D, s: number) => void, repeat = true) {
  const hit = texCache.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  texCache.set(key, t);
  return t;
}
function speckle(g: CanvasRenderingContext2D, s: number, base: string, colors: string[], count: number, size: [number, number]) {
  g.fillStyle = base; g.fillRect(0, 0, s, s);
  const r = rng(hash(base));
  for (let i = 0; i < count; i++) {
    g.fillStyle = colors[Math.floor(r() * colors.length)];
    const w = size[0] + r() * (size[1] - size[0]);
    g.globalAlpha = 0.25 + r() * 0.5;
    g.fillRect(r() * s, r() * s, w, w);
  }
  g.globalAlpha = 1;
}

// ---------- temas ----------
interface ThemeDef {
  ground: string; ground2: string; rock: string; dirt: string;
  hills: number; // amplitud del terreno lejos de la pista
  mountains: { color: string; snow: boolean; count: number; height: number } | null;
  sea: { dir: [number, number]; offset: number } | null;
}
const THEMES: Record<Theme, ThemeDef> = {
  andes: { ground: '#a68d68', ground2: '#8f7a5c', rock: '#7a6a5a', dirt: '#9c8063', hills: 35, mountains: { color: '#7a6658', snow: true, count: 26, height: 260 }, sea: null },
  favela: { ground: '#5e8f47', ground2: '#4a7a3a', rock: '#6e6a5e', dirt: '#8a6d4e', hills: 30, mountains: { color: '#3f6b3a', snow: false, count: 14, height: 160 }, sea: { dir: [0, 1], offset: 45 } },
  forest: { ground: '#5a7a3a', ground2: '#476a30', rock: '#6f6c60', dirt: '#8b6a45', hills: 22, mountains: { color: '#4d6b45', snow: false, count: 16, height: 120 }, sea: null },
  coast: { ground: '#a3a065', ground2: '#8b8a52', rock: '#8a7f6e', dirt: '#a08566', hills: 30, mountains: { color: '#7d7a5a', snow: false, count: 14, height: 180 }, sea: { dir: [-1, 0], offset: 45 } },
  city: { ground: '#34363c', ground2: '#2b2d33', rock: '#45474d', dirt: '#3a3c42', hills: 2, mountains: { color: '#1c2030', snow: false, count: 10, height: 140 }, sea: { dir: [-0.6, -0.8], offset: 120 } },
  village: { ground: '#b5a47a', ground2: '#9c8c63', rock: '#9a8e78', dirt: '#a8916b', hills: 22, mountains: { color: '#8c7f68', snow: false, count: 16, height: 170 }, sea: null },
  alps: { ground: '#5e8e48', ground2: '#4c7a3c', rock: '#7c7a76', dirt: '#7e6a52', hills: 40, mountains: { color: '#6e7078', snow: true, count: 28, height: 320 }, sea: null },
  lagos: { ground: '#8f5a3a', ground2: '#5e7c3e', rock: '#7a5a48', dirt: '#a2552e', hills: 6, mountains: null, sea: { dir: [0, 1], offset: 35 } },
  outback: { ground: '#b4562c', ground2: '#a8643a', rock: '#8f4524', dirt: '#b85a2e', hills: 8, mountains: { color: '#a04a26', snow: false, count: 6, height: 70 }, sea: null },
  canyon: { ground: '#c78a55', ground2: '#b77a48', rock: '#a85f3a', dirt: '#c48a5a', hills: 30, mountains: { color: '#b0683c', snow: false, count: 18, height: 150 }, sea: null },
  jungle: { ground: '#4f7a35', ground2: '#3d6a2a', rock: '#7a7466', dirt: '#8a6a48', hills: 12, mountains: { color: '#3c5e34', snow: false, count: 10, height: 80 }, sea: null },
  test: { ground: '#5a6e4c', ground2: '#4e6342', rock: '#6a6a66', dirt: '#7a6a50', hills: 3, mountains: { color: '#5d6a78', snow: false, count: 10, height: 120 }, sea: null },
};

interface Light { elev: number; az: number; sun: string; intensity: number; top: string; horizon: string; fog: string; hemiSky: string; hemiGround: string; hemi: number; fogFar: number; stars: boolean }
const TIMES: Record<TimeOfDay, Light> = {
  dawn: { elev: 9, az: 70, sun: '#ffb27a', intensity: 1.7, top: '#56679e', horizon: '#ffb48a', fog: '#e3a98e', hemiSky: '#a6b2d8', hemiGround: '#6b5040', hemi: 0.9, fogFar: 900, stars: false },
  morning: { elev: 24, az: 110, sun: '#fff0d8', intensity: 2.3, top: '#5c9bd8', horizon: '#d6e6f0', fog: '#cfdde6', hemiSky: '#cfe3ff', hemiGround: '#5e6a44', hemi: 1.0, fogFar: 600, stars: false },
  noon: { elev: 62, az: 160, sun: '#ffffff', intensity: 2.9, top: '#2f7fd6', horizon: '#c4e2ff', fog: '#c8e0f5', hemiSky: '#cfe6ff', hemiGround: '#6a6450', hemi: 1.0, fogFar: 1100, stars: false },
  afternoon: { elev: 30, az: 240, sun: '#ffe6b8', intensity: 2.6, top: '#3f86d0', horizon: '#f2d9b0', fog: '#e6d6bd', hemiSky: '#dbe6ff', hemiGround: '#6e5c44', hemi: 0.95, fogFar: 1000, stars: false },
  sunset: { elev: 6, az: 275, sun: '#ff8a4a', intensity: 1.9, top: '#3a3d7e', horizon: '#ff9a5c', fog: '#d98a6a', hemiSky: '#9a8ac0', hemiGround: '#5a3e34', hemi: 0.8, fogFar: 850, stars: false },
  night: { elev: 40, az: 200, sun: '#9fb7ff', intensity: 0.35, top: '#04060d', horizon: '#1d2644', fog: '#0c1122', hemiSky: '#3a4a80', hemiGround: '#151820', hemi: 0.45, fogFar: 600, stars: true },
};

export interface WorldOptions { quality: Quality; shadows: boolean }

export class World {
  readonly scene = new THREE.Scene();
  readonly sun: THREE.DirectionalLight;
  readonly night: boolean;
  private track: Track;
  private theme: ThemeDef;
  private center: [number, number];
  private seaLevel = -1e9;
  private disposables: { dispose: () => void }[] = [];
  private dec: { x: number[]; z: number[]; i: number[] } = { x: [], z: [], i: [] };

  constructor(track: Track, opts: WorldOptions) {
    this.track = track;
    const def = track.def;
    this.theme = THEMES[def.theme];
    const L = TIMES[def.time];
    this.night = def.time === 'night';
    const bb = track.bounds;
    this.center = [(bb.minX + bb.maxX) / 2, (bb.minZ + bb.maxZ) / 2];
    for (let i = 0; i < track.n; i += 3) { this.dec.x.push(track.x[i]); this.dec.z.push(track.z[i]); this.dec.i.push(i); }
    if (this.theme.sea) this.seaLevel = bb.minY - 4;

    // ---- luz y cielo ----
    const sc = this.scene;
    sc.fog = new THREE.Fog(L.fog, 80, L.fogFar);
    sc.background = new THREE.Color(L.horizon);
    const hemi = new THREE.HemisphereLight(L.hemiSky, L.hemiGround, L.hemi);
    sc.add(hemi);
    this.sun = new THREE.DirectionalLight(L.sun, L.intensity);
    const el = (L.elev * Math.PI) / 180, az = (L.az * Math.PI) / 180;
    this.sun.position.set(Math.cos(el) * Math.sin(az) * 200, Math.sin(el) * 200, Math.cos(el) * Math.cos(az) * 200);
    this.sun.castShadow = opts.shadows;
    const sz = opts.quality === 'high' ? 4096 : opts.quality === 'medium' ? 2048 : 1024;
    this.sun.shadow.mapSize.set(sz, sz);
    const cam = this.sun.shadow.camera;
    cam.left = -55; cam.right = 55; cam.top = 55; cam.bottom = -55; cam.near = 10; cam.far = 500;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.05;
    sc.add(this.sun, this.sun.target);
    this.buildSky(L);

    // ---- pista ----
    this.buildRoad(opts.quality);
    this.buildWalls();
    this.buildMarkings();
    this.buildTerrain(opts.quality);
    if (this.theme.sea) this.buildSea();
    if (this.theme.mountains) this.buildMountains();
    this.landmarks = new Landmarks(track, (x, z) => this.terrainHeight(x, z), this.night);
    sc.add(this.landmarks.group);
    this.buildScenery(opts.quality);
  }
  private landmarks: Landmarks;

  /** La sombra sigue al auto. */
  follow(x: number, y: number, z: number) {
    const dir = this.sun.position.clone().normalize();
    this.sun.target.position.set(x, y, z);
    this.sun.position.set(x + dir.x * 200, y + dir.y * 200, z + dir.z * 200);
    this.sun.target.updateMatrixWorld();
  }

  dispose() {
    this.disposables.forEach(d => d.dispose());
    this.scene.traverse(o => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach(x => x.dispose()); else mat?.dispose();
    });
  }

  // ---------- altura del terreno ----------
  terrainHeight(x: number, z: number): number {
    const t = this.track;
    // muestra más cercana (búsqueda gruesa y después fina)
    let best = 0, bd = Infinity;
    const dx = this.dec.x, dz = this.dec.z;
    for (let k = 0; k < dx.length; k++) {
      const d = (dx[k] - x) ** 2 + (dz[k] - z) ** 2;
      if (d < bd) { bd = d; best = this.dec.i[k]; }
    }
    for (let j = -3; j <= 3; j++) {
      const i = (best + j + t.n) % t.n;
      const d = (t.x[i] - x) ** 2 + (t.z[i] - z) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    const i = best;
    const lat = Math.abs((x - t.x[i]) * t.tz[i] - (z - t.z[i]) * t.tx[i]);
    const dist = Math.sqrt(bd);
    // debajo de un puente: el terreno baja hasta el agua
    if (t.bridge[i] && dist < 190) return t.y[i] - 26 + Math.max(0, dist - 150) * 0.5;
    const wall = t.half[i] + SHOULDER;
    const base = t.y[i] - 0.25;
    const d = Math.max(lat, dist * 0.98);
    if (d < wall + 1.2) return base;
    const k = d - wall - 1.2;
    const near = Math.min(1, k / 45);
    let h = base + (fbm(x * 0.012, z * 0.012) - 0.35) * this.theme.hills * near * near + Math.min(k, 30) * 0.02;
    if (this.theme.sea) {
      const [sx, sz] = this.theme.sea.dir;
      const s = (x - this.center[0]) * sx + (z - this.center[1]) * sz;
      const shore = this.shoreDist(s);
      if (shore > 0) h = Math.min(h, this.seaLevel + 2 - shore * 0.35);
    }
    return h;
  }
  private shoreDist(s: number) {
    const t = this.track, sea = this.theme.sea!;
    // distancia "mar adentro" desde el punto más avanzado de la pista hacia el mar
    let maxS = -Infinity;
    for (let i = 0; i < t.n; i += 10) maxS = Math.max(maxS, (t.x[i] - this.center[0]) * sea.dir[0] + (t.z[i] - this.center[1]) * sea.dir[1]);
    this.shoreDist = (ss: number) => ss - (maxS + sea.offset);
    return s - (maxS + sea.offset);
  }

  // ---------- cielo ----------
  private buildSky(L: Light) {
    const geo = new THREE.SphereGeometry(2500, 24, 12);
    const sunDir = new THREE.Vector3(
      Math.cos((L.elev * Math.PI) / 180) * Math.sin((L.az * Math.PI) / 180),
      Math.sin((L.elev * Math.PI) / 180),
      Math.cos((L.elev * Math.PI) / 180) * Math.cos((L.az * Math.PI) / 180)).normalize();
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        top: { value: new THREE.Color(L.top) }, horizon: { value: new THREE.Color(L.horizon) },
        sunDir: { value: sunDir }, sunCol: { value: new THREE.Color(L.sun) }, night: { value: this.night ? 1 : 0 },
      },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }',
      fragmentShader: `uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunCol; uniform float night; varying vec3 vDir;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
        void main(){ float y = max(vDir.y, 0.0); vec3 c = mix(horizon, top, pow(y, 0.55));
          float s = max(dot(vDir, sunDir), 0.0);
          c += sunCol * (pow(s, 900.0) * 3.0 + pow(s, 12.0) * 0.35) * (1.0 - night * 0.6);
          if (night > 0.5) { vec3 q = floor(vDir * 300.0); float st = step(0.9965, h(q)) * y; c += vec3(st); }
          if (vDir.y < 0.0) c = horizon * 0.9;
          gl_FragColor = vec4(c, 1.0); }`,
    });
    const sky = new THREE.Mesh(geo, mat);
    sky.frustumCulled = false;
    sky.renderOrder = -1;
    sky.onBeforeRender = (_r, _s, camera) => sky.position.copy(camera.position);
    this.scene.add(sky);
  }

  // ---------- pista ----------
  private surfaceMaterial(s: Surface): THREE.MeshStandardMaterial {
    const th = this.theme;
    const dirtCol = th.dirt;
    let map: THREE.Texture;
    let rough = 0.95, metal = 0;
    switch (s) {
      case 'asphalt': map = canvasTex('asphalt', 256, (g, n) => speckle(g, n, '#3b3e44', ['#2b2e33', '#50545b', '#46494f'], 2600, [1, 3])); rough = 0.88; break;
      case 'wet': map = canvasTex('wet', 256, (g, n) => speckle(g, n, '#22252b', ['#1a1c21', '#363a42', '#4a5260'], 2200, [1, 4])); rough = 0.18; metal = 0.35; break;
      case 'cobble': map = canvasTex('cobble', 256, (g, n) => {
        g.fillStyle = '#4a4540'; g.fillRect(0, 0, n, n);
        const r = rng(7);
        for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
          const v = 120 + Math.floor(r() * 50);
          g.fillStyle = `rgb(${v},${v - 8},${v - 18})`;
          const ox = (y % 2) * 16;
          g.beginPath(); g.roundRect(((x * 32 + ox) % n) + 2, y * 32 + 2, 28, 28, 7); g.fill();
        }
      }); rough = 0.8; break;
      case 'dirt': map = canvasTex('dirt' + dirtCol, 256, (g, n) => speckle(g, n, dirtCol, ['#6b4c33', '#a88a6a', '#7d5d40'], 3000, [1, 4])); break;
      case 'gravel': map = canvasTex('gravel', 256, (g, n) => speckle(g, n, '#8d8274', ['#6d6458', '#b3a896', '#5a534a', '#c9bfae'], 5000, [1, 3])); break;
      case 'sand': map = canvasTex('sand', 256, (g, n) => speckle(g, n, '#d6b98a', ['#c9a877', '#e6cfa3', '#b8996b'], 2500, [1, 3])); break;
      case 'grass': map = canvasTex('grass' + th.ground, 256, (g, n) => speckle(g, n, th.ground, ['#3f6b2a', '#6e9a4a', '#567f38'], 4000, [1, 3])); break;
    }
    const m = new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: metal });
    return m;
  }

  private buildRoad(_q: Quality) {
    const t = this.track, n = t.n;
    const bySurface = new Map<Surface, number[]>();
    for (let i = 0; i < n; i++) {
      const s = t.surfaceAt(i);
      if (!bySurface.has(s)) bySurface.set(s, []);
      bySurface.get(s)!.push(i);
    }
    const strip = (indices: number[], inner: (i: number) => number, outer: (i: number) => number, yOff: number, uScale: number) => {
      const pos: number[] = [], uv: number[] = [], idx: number[] = [];
      let vtx = 0;
      for (const i of indices) {
        const j = (i + 1) % n;
        const a = t.point(i, inner(i)), b = t.point(i, outer(i)), c = t.point(j, inner(j)), d = t.point(j, outer(j));
        pos.push(a.x, a.y + yOff, a.z, b.x, b.y + yOff, b.z, c.x, c.y + yOff, c.z, d.x, d.y + yOff, d.z);
        const v0 = i / 6, v1 = (i + 1) / 6;
        uv.push(0, v0, uScale, v0, 0, v1, uScale, v1);
        idx.push(vtx, vtx + 2, vtx + 1, vtx + 1, vtx + 2, vtx + 3);
        vtx += 4;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    };
    for (const [s, list] of bySurface) {
      const g = strip(list, i => t.half[i], i => -t.half[i], 0, 1.6);
      const mesh = new THREE.Mesh(g, this.surfaceMaterial(s));
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    }
    // banquinas
    const all = [...Array(n).keys()];
    const shMat = this.surfaceMaterial(this.track.def.shoulder === 'asphalt' ? 'gravel' : this.track.def.shoulder);
    shMat.color.set('#d8d2c8');
    for (const side of [1, -1]) {
      const g = strip(all, i => side * t.half[i], i => side * (t.half[i] + SHOULDER + 0.4), -0.03, 0.5);
      const m = new THREE.Mesh(g, shMat);
      m.receiveShadow = true;
      this.scene.add(m);
    }
  }

  private buildMarkings() {
    const t = this.track, n = t.n;
    const white = new THREE.MeshStandardMaterial({ color: '#e8e8e0', roughness: 0.6 });
    const pos: number[] = [];
    const quad = (i: number, o1: number, o2: number, len = 1, y = 0.02) => {
      const j = (i + len) % n;
      const a = t.point(i, o1), b = t.point(i, o2), c = t.point(j, o1), d = t.point(j, o2);
      pos.push(a.x, a.y + y, a.z, c.x, c.y + y, c.z, b.x, b.y + y, b.z, b.x, b.y + y, b.z, c.x, c.y + y, c.z, d.x, d.y + y, d.z);
    };
    for (let i = 0; i < n; i++) {
      const s = t.surfaceAt(i);
      if (s !== 'asphalt' && s !== 'wet') continue;
      const h = t.half[i];
      if (h > 12) continue; // estacionamiento: sin líneas
      quad(i, h - 0.35, h - 0.5);
      quad(i, -h + 0.5, -h + 0.35);
      if (i % 9 < 4 && h < 11) quad(i, 0.08, -0.08);
    }
    if (pos.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, white);
      m.receiveShadow = true;
      this.scene.add(m);
    }
    // pianos en las zonas de drift
    const cpos: number[] = [], ccol: number[] = [];
    const red = new THREE.Color('#d8262a'), wh = new THREE.Color('#f1f1ea');
    for (const zn of t.zones) {
      const len = t.ahead(zn.start, zn.end);
      for (let k = 0; k < len; k++) {
        const i = (zn.start + k) % n, j = (i + 1) % n;
        const col = Math.floor(k / 2) % 2 ? red : wh;
        for (const side of [1, -1]) {
          const a = t.point(i, side * (t.half[i] - 0.2)), b = t.point(i, side * (t.half[i] + 0.8));
          const c = t.point(j, side * (t.half[j] - 0.2)), d = t.point(j, side * (t.half[j] + 0.8));
          const y = 0.035;
          const tri = side > 0 ? [a, c, b, b, c, d] : [a, b, c, b, d, c];
          for (const p of tri) { cpos.push(p.x, p.y + y, p.z); ccol.push(col.r, col.g, col.b); }
        }
      }
    }
    if (cpos.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(cpos, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(ccol, 3));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }));
      m.receiveShadow = true;
      this.scene.add(m);
    }
    // zonas de clipping: recuadro brillante + postes
    const clipMat = new THREE.MeshBasicMaterial({ color: '#ff8a1e', transparent: true, opacity: 0.45, depthWrite: false });
    const poleMat = new THREE.MeshStandardMaterial({ color: '#ff8a1e', emissive: '#ff6a00', emissiveIntensity: 1.2 });
    const clipTex = canvasTex('cliptext', 128, (g, s) => {
      g.fillStyle = '#ff8a1e'; g.font = 'bold 54px Impact, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CLIP', s / 2, s / 2);
    }, false);
    for (const c of t.clips) {
      const box = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), clipMat);
      box.rotation.set(-Math.PI / 2, 0, t.headingAt(c.i));
      box.position.set(c.x, c.y + 0.05, c.z);
      this.scene.add(box);
      for (const k of [-2.5, 2.5]) {
        const i = (c.i + Math.round(k) + n) % n;
        const p = t.point(i, c.side * (t.half[i] + SHOULDER - 0.3));
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 6), poleMat);
        pole.position.set(p.x, p.y + 0.8, p.z);
        this.scene.add(pole);
      }
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: clipTex, depthWrite: false, transparent: true }));
      sp.position.set(c.x, c.y + 3, c.z);
      sp.scale.set(3, 3, 1);
      this.scene.add(sp);
    }
    // largada / llegada
    const checker = canvasTex('checker', 64, (g, s) => {
      for (let y = 0; y < 4; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#111' : '#f2f2f2'; g.fillRect(x * s / 8, y * s / 4, s / 8, s / 4); }
    });
    const startLine = new THREE.Mesh(new THREE.PlaneGeometry(t.half[0] * 2, 2), new THREE.MeshStandardMaterial({ map: checker }));
    startLine.position.set(t.x[0], t.y[0] + 0.03, t.z[0]);
    startLine.rotation.set(-Math.PI / 2, 0, t.headingAt(0));
    this.scene.add(startLine);
    const banner = canvasTex('banner', 512, (g, s) => {
      g.fillStyle = '#10131a'; g.fillRect(0, 0, s, s);
      g.fillStyle = '#ff3b6b'; g.fillRect(0, s * 0.38, s, s * 0.24);
      g.fillStyle = '#fff'; g.font = 'bold 90px Impact, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('DERRAPE', s / 2, s / 2 + 4);
    }, false);
    const archW = t.half[0] * 2 + 4;
    const arch = new THREE.Group();
    const pillarMat = new THREE.MeshStandardMaterial({ color: '#20242c' });
    for (const s of [1, -1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7, 0.6), pillarMat);
      p.position.set(s * archW / 2, 3.5, 0);
      p.castShadow = true;
      arch.add(p);
    }
    const top = new THREE.Mesh(new THREE.BoxGeometry(archW + 0.6, 1.6, 0.4), [pillarMat, pillarMat, pillarMat, pillarMat, new THREE.MeshStandardMaterial({ map: banner, emissive: '#ffffff', emissiveMap: banner, emissiveIntensity: this.night ? 0.8 : 0.15 }), new THREE.MeshStandardMaterial({ map: banner })]);
    top.position.y = 7;
    top.castShadow = true;
    arch.add(top);
    arch.position.set(t.x[0], t.y[0], t.z[0]);
    arch.rotation.y = t.headingAt(0) + Math.PI;
    this.scene.add(arch);
  }

  private buildWalls() {
    const t = this.track, n = t.n, def = t.def;
    const type = def.wall;
    const height = type === 'rock' ? 1.8 : type === 'rail' ? 0.85 : type === 'fence' ? 1.1 : 0.95;
    let map: THREE.Texture | null = null;
    let color = '#bdbdb6';
    if (type === 'tires') map = canvasTex('tires', 128, (g, s) => { for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#d22' : '#eee'; g.fillRect(i * s / 4, 0, s / 4, s); } g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 0; y < 4; y++) g.fillRect(0, y * s / 4 + s / 8 - 3, s, 6); });
    else if (type === 'concrete') map = canvasTex('concrete', 128, (g, s) => speckle(g, s, '#b9b8b0', ['#a3a29a', '#cfcec6'], 800, [1, 3]));
    else if (type === 'rock') { map = canvasTex('rockwall' + this.theme.rock, 128, (g, s) => speckle(g, s, this.theme.rock, ['#5a4e44', '#9a8a78', '#6e6052'], 1500, [2, 6])); color = '#ffffff'; }
    else if (type === 'rail') { color = '#c9ced6'; }
    else if (type === 'fence') { color = '#8a6a48'; }
    const mat = new THREE.MeshStandardMaterial({ color: map ? '#ffffff' : color, map, roughness: type === 'rail' ? 0.35 : 0.9, metalness: type === 'rail' ? 0.7 : 0, side: THREE.DoubleSide });
    for (const side of [1, -1]) {
      const pos: number[] = [], uv: number[] = [];
      const step = 2;
      for (let i = 0; i < n; i += step) {
        const j = (i + step) % n;
        const oi = side * (t.half[i] + SHOULDER), oj = side * (t.half[j] + SHOULDER);
        const a = t.point(i, oi), b = t.point(j, oj);
        const y0 = type === 'rail' ? 0.4 : 0, h = height + (type === 'rock' ? fbm(a.x * 0.3, a.z * 0.3) * 0.9 : 0);
        const hb = height + (type === 'rock' ? fbm(b.x * 0.3, b.z * 0.3) * 0.9 : 0);
        pos.push(a.x, a.y + y0, a.z, b.x, b.y + y0, b.z, a.x, a.y + h, a.z, a.x, a.y + h, a.z, b.x, b.y + y0, b.z, b.x, b.y + hb, b.z);
        const u0 = i / 4, u1 = (i + step) / 4;
        uv.push(u0, 0, u1, 0, u0, 1, u0, 1, u1, 0, u1, 1);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat);
      m.castShadow = true;
      m.receiveShadow = true;
      this.scene.add(m);
    }
    // postes de guardarraíl / alambrado
    if (type === 'rail' || type === 'fence') {
      const geo = new THREE.BoxGeometry(0.12, type === 'rail' ? 0.9 : 1.2, 0.12);
      const pm = new THREE.MeshStandardMaterial({ color: type === 'rail' ? '#7d828a' : '#6b4f35' });
      const count = Math.ceil(n / 4) * 2;
      const inst = new THREE.InstancedMesh(geo, pm, count);
      const m4 = new THREE.Matrix4();
      let k = 0;
      for (let i = 0; i < n; i += 4) for (const side of [1, -1]) {
        const p = t.point(i, side * (t.half[i] + SHOULDER + 0.1));
        m4.makeTranslation(p.x, p.y + (type === 'rail' ? 0.45 : 0.6), p.z);
        inst.setMatrixAt(k++, m4);
      }
      inst.count = k;
      inst.castShadow = true;
      this.scene.add(inst);
    }
  }

  // ---------- terreno ----------
  private buildTerrain(q: Quality) {
    const bb = this.track.bounds;
    const margin = 260;
    const cell = q === 'high' ? 5 : q === 'medium' ? 7 : 10;
    const x0 = bb.minX - margin, z0 = bb.minZ - margin;
    const nx = Math.ceil((bb.maxX - bb.minX + 2 * margin) / cell), nz = Math.ceil((bb.maxZ - bb.minZ + 2 * margin) / cell);
    const geo = new THREE.PlaneGeometry(nx * cell, nz * cell, nx, nz);
    geo.rotateX(-Math.PI / 2);
    geo.translate(x0 + (nx * cell) / 2, 0, z0 + (nz * cell) / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const g1 = new THREE.Color(this.theme.ground), g2 = new THREE.Color(this.theme.ground2), rock = new THREE.Color(this.theme.rock);
    const sand = new THREE.Color('#d9c393');
    const c = new THREE.Color();
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k), z = pos.getZ(k);
      const h = this.terrainHeight(x, z);
      pos.setY(k, h);
    }
    geo.computeVertexNormals();
    const nrm = geo.attributes.normal as THREE.BufferAttribute;
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k), z = pos.getZ(k), y = pos.getY(k);
      c.copy(g1).lerp(g2, fbm(x * 0.03, z * 0.03));
      const steep = 1 - nrm.getY(k);
      if (steep > 0.18) c.lerp(rock, Math.min(1, (steep - 0.18) * 4));
      if (this.theme.sea && y < this.seaLevel + 2.5) c.lerp(sand, 0.8);
      colors[k * 3] = c.r; colors[k * 3 + 1] = c.g; colors[k * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true }));
    m.receiveShadow = true;
    this.scene.add(m);
  }

  private buildSea() {
    const bb = this.track.bounds;
    const geo = new THREE.PlaneGeometry(6000, 6000);
    geo.rotateX(-Math.PI / 2);
    const water = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      color: this.night ? '#0a1a33' : this.track.def.theme === 'lagos' ? '#2f6f6a' : '#1f6fa8', roughness: 0.15, metalness: 0.4, transparent: true, opacity: 0.92,
    }));
    water.position.set((bb.minX + bb.maxX) / 2, this.seaLevel, (bb.minZ + bb.maxZ) / 2);
    this.scene.add(water);
  }

  private buildMountains() {
    const mt = this.theme.mountains!;
    const r = rng(hash(this.track.def.id + 'mt'));
    const bb = this.track.bounds;
    const rad = Math.max(bb.maxX - bb.minX, bb.maxZ - bb.minZ) / 2 + 450;
    const mat = new THREE.MeshStandardMaterial({ color: mt.color, flatShading: true, roughness: 1 });
    const snow = new THREE.MeshStandardMaterial({ color: '#f4f6fa', flatShading: true, roughness: 0.8 });
    const canyon = this.track.def.theme === 'canyon';
    for (let i = 0; i < mt.count; i++) {
      const a = (i / mt.count) * Math.PI * 2 + r() * 0.3;
      if (this.theme.sea) {
        const [sx, sz] = this.theme.sea.dir;
        if (Math.cos(a) * sx + Math.sin(a) * sz > 0.3) continue; // no hay montañas sobre el mar
      }
      const d = rad + r() * 500;
      const h = mt.height * (0.5 + r() * 0.8);
      const w = h * (0.9 + r() * 0.8);
      const geo = canyon ? new THREE.CylinderGeometry(w * 0.55, w * 0.7, h * 0.6, 7, 1) : new THREE.ConeGeometry(w, h, 6 + Math.floor(r() * 3), 1);
      const m = new THREE.Mesh(geo, mat);
      const cx = (bb.minX + bb.maxX) / 2 + Math.cos(a) * d, cz = (bb.minZ + bb.maxZ) / 2 + Math.sin(a) * d;
      m.position.set(cx, bb.minY - 10 + (canyon ? h * 0.3 : h / 2), cz);
      m.rotation.y = r() * Math.PI;
      this.scene.add(m);
      if (mt.snow && !canyon) {
        const cap = new THREE.Mesh(new THREE.ConeGeometry(w * 0.32, h * 0.32, 6), snow);
        cap.position.set(cx, m.position.y + h * 0.34 + 0.5, cz);
        cap.rotation.y = m.rotation.y;
        this.scene.add(cap);
      }
    }
  }

  // ---------- ambientación ----------
  private buildScenery(q: Quality) {
    const t = this.track, theme = t.def.theme;
    const r = rng(hash(t.def.id));
    const density = q === 'high' ? 1.4 : q === 'medium' ? 1 : 0.55;
    const kit = new Props(this.scene, this.night);
    this.disposables.push(kit);
    const keepOut = this.landmarks.keepOut;
    // `rad`: radio que ocupa la pieza; ninguna parte puede quedar sobre la calzada ni sobre otro tramo
    const place = (count: number, minD: number, maxD: number, fn: (x: number, y: number, z: number, i: number, rr: () => number, side: number) => void, filter?: (i: number) => boolean, rad = 1) => {
      let made = 0, tries = 0;
      const target = Math.round(count * density);
      while (made < target && tries < target * 6) {
        tries++;
        const i = Math.floor(r() * t.n);
        if (filter && !filter(i)) continue;
        const side = r() < 0.5 ? 1 : -1;
        const off = side * (t.half[i] + SHOULDER + Math.max(minD, rad + 0.5) + r() * Math.max(0, maxD - minD));
        const p = t.point(i, off);
        const qq = t.query(p.x, p.z);
        if (Math.abs(qq.d) < qq.wall + Math.max(minD * 0.8, rad + 0.5) || t.bridge[qq.i]) continue; // muy cerca de otro tramo
        if (rad > 2) {
          let clash = false;
          for (let k = 0; k < 8 && !clash; k++) {
            const a = (k / 8) * Math.PI * 2;
            const q2 = t.query(p.x + Math.cos(a) * rad, p.z + Math.sin(a) * rad);
            if (Math.abs(q2.d) < q2.wall + 0.6 || t.bridge[q2.i]) clash = true;
          }
          if (clash) continue;
        }
        if (keepOut.some(([kx, kz, kr]) => (kx - p.x) ** 2 + (kz - p.z) ** 2 < (kr + rad) ** 2)) continue;
        const y = this.terrainHeight(p.x, p.z);
        if (this.theme.sea && y < this.seaLevel + 0.5) continue;
        fn(p.x, y, p.z, i, r, side);
        made++;
      }
    };
    const id = t.def.id;
    const near = (s: Surface) => (i: number) => t.surfaceAt(i) === s;
    switch (theme) {
      case 'andes':
        place(260, 3, 90, (x, y, z, _i, rr) => kit.bush(x, y, z, 0.6 + rr() * 0.8, '#7d7a46'));
        place(120, 4, 120, (x, y, z, _i, rr) => kit.rock(x, y, z, 0.8 + rr() * 2.5));
        place(40, 6, 80, (x, y, z, _i, rr) => kit.cactus(x, y, z, 1.4 + rr() * 1.2));
        place(18, 8, 40, (x, y, z, _i, rr) => kit.house(x, y, z, rr, '#c9b79a', '#8a5a3a'), undefined, 7);
        break;
      case 'favela':
        place(70, 3, 30, (x, y, z, _i, rr) => kit.palm(x, y, z, 5 + rr() * 4));
        if (id === 'br2') {
          // el morro: casas apiladas pegadas a la calle y cubriendo toda la ladera
          place(420, 1, 25, (x, y, z, _i, rr) => kit.favela(x, y, z, rr), undefined, 4);
          place(520, 25, 170, (x, y, z, _i, rr) => kit.favela(x, y, z, rr), undefined, 4);
        } else {
          place(260, 12, 140, (x, y, z, _i, rr) => kit.favela(x, y, z, rr), i => (t.z[i] < -40), 4);
          place(80, 6, 50, (x, y, z, _i, rr) => kit.building(x, y, z, rr, 10 + rr() * 22, false), i => t.z[i] > -60, 15);
        }
        place(120, 4, 60, (x, y, z, _i, rr) => kit.tree(x, y, z, 2 + rr() * 2, '#3f7a35'));
        break;
      case 'forest':
        place(520, 2, 90, (x, y, z, _i, rr) => kit.eucalyptus(x, y, z, 12 + rr() * 10));
        place(160, 2, 30, (x, y, z, _i, rr) => kit.bush(x, y, z, 0.8 + rr(), '#4b6b30'));
        place(26, 4, 22, (x, y, z, _i, rr) => kit.house(x, y, z, rr, '#bdb4a4', '#a0482e'), near('cobble'), 7);
        break;
      case 'coast':
        place(200, 3, 100, (x, y, z, _i, rr) => kit.pine(x, y, z, 7 + rr() * 8, '#3c5a34'));
        place(140, 3, 60, (x, y, z, _i, rr) => kit.bush(x, y, z, 0.7 + rr(), '#7c8048'));
        place(80, 4, 80, (x, y, z, _i, rr) => kit.rock(x, y, z, 1 + rr() * 3));
        if (id === 'pt2') place(70, 2, 30, (x, y, z, _i, rr) => kit.house(x, y, z, rr, ['#f4f1ea', '#f2d48a', '#e9b7a0', '#a8c8e0'][Math.floor(rr() * 4)], '#c0582e'), near('cobble'), 7);
        // la ciudad abajo / el centro detrás del puerto
        if (id === 'la2') place(150, 70, 260, (x, y, z, _i, rr) => kit.building(x, y, z, rr, 12 + rr() * 40, true), i => t.y[i] < 15, 15);
        if (id === 'au2' || id === 'ca2') place(70, 50, 200, (x, y, z, _i, rr) => kit.building(x, y, z, rr, 14 + rr() * 50, this.night), undefined, 15);
        break;
      case 'city':
        place(260, 6, 90, (x, y, z, _i, rr) => kit.building(x, y, z, rr, 18 + rr() * 70, true), i => t.surfaceAt(i) !== 'wet', 15);
        place(140, 4, 40, (x, y, z, _i, rr) => kit.container(x, y, z, rr), near('wet'), 7);
        place(8, 12, 40, (x, y, z) => kit.crane(x, y, z), near('wet'), 14);
        place(90, 2, 6, (x, y, z, _i, rr) => kit.palm(x, y, z, 8 + rr() * 5));
        break;
      case 'village': {
        // Roma: casas ocres y cipreses; Andalucía: casas blancas
        const roman = id === 'it2';
        place(160, 2, 30, (x, y, z, _i, rr) => kit.house(x, y, z, rr, roman ? ['#d9a066', '#e3b77d', '#c98a5a', '#ead2a8'][Math.floor(rr() * 4)] : '#f4f1ea', '#b5552d'), roman ? undefined : near('cobble'), 7);
        if (roman) place(160, 3, 70, (x, y, z, _i, rr) => kit.cypress(x, y, z, 9 + rr() * 6));
        else place(220, 3, 90, (x, y, z, _i, rr) => kit.tree(x, y, z, 1.6 + rr() * 1.2, '#6a7a3a'));
        place(80, 4, 80, (x, y, z, _i, rr) => kit.rock(x, y, z, 0.8 + rr() * 2));
        break;
      }
      case 'alps':
        place(380, 3, 110, (x, y, z, _i, rr) => kit.pine(x, y, z, 8 + rr() * 10, '#2e4a2e'));
        place(100, 4, 100, (x, y, z, _i, rr) => kit.rock(x, y, z, 1 + rr() * 3));
        place(14, 8, 40, (x, y, z, _i, rr) => kit.house(x, y, z, rr, '#e8dcc6', '#5a3a2a'), undefined, 7);
        break;
      case 'lagos':
        place(110, 2, 14, (x, y, z, _i, rr) => kit.stall(x, y, z, rr), i => t.surfaceAt(i) === 'asphalt' && t.half[i] < 9, 2.5);
        place(160, 6, 70, (x, y, z, _i, rr) => kit.building(x, y, z, rr, 6 + rr() * 14, false), undefined, 15);
        place(120, 3, 60, (x, y, z, _i, rr) => kit.palm(x, y, z, 6 + rr() * 5));
        place(60, 3, 60, (x, y, z, _i, rr) => kit.tree(x, y, z, 2.5 + rr() * 2, '#3f7a35'));
        break;
      case 'jungle':
        place(480, 3, 120, (x, y, z, _i, rr) => kit.jungleTree(x, y, z, 9 + rr() * 9, rr));
        place(200, 2, 40, (x, y, z, _i, rr) => kit.bush(x, y, z, 1 + rr() * 1.2, '#3f6b2a'));
        place(120, 3, 80, (x, y, z, _i, rr) => kit.palm(x, y, z, 6 + rr() * 5));
        place(30, 5, 60, (x, y, z, _i, rr) => kit.ruin(x, y, z, rr), undefined, 4);
        break;
      case 'outback':
        place(420, 3, 140, (x, y, z, _i, rr) => kit.bush(x, y, z, 0.5 + rr() * 0.7, '#9a9a52'));
        place(60, 5, 120, (x, y, z, _i, rr) => kit.mound(x, y, z, 1 + rr() * 1.5));
        place(40, 6, 120, (x, y, z, _i, rr) => kit.tree(x, y, z, 2 + rr() * 1.5, '#7f8a4a'));
        break;
      case 'canyon':
        place(180, 3, 100, (x, y, z, _i, rr) => kit.cactus(x, y, z, 2 + rr() * 3));
        place(60, 6, 40, (x, y, z, _i, rr) => kit.rock(x, y, z, 3 + rr() * 6), i => t.surfaceAt(i) === 'gravel' || t.surfaceAt(i) === 'sand');
        place(50, 2, 22, (x, y, z, _i, rr) => kit.house(x, y, z, rr, ['#e8b04a', '#4aa0c8', '#d8604a', '#f0e6d0'][Math.floor(rr() * 4)], '#8a4a2a'), near('cobble'), 7);
        place(2, 10, 30, (x, y, z) => kit.church(x, y, z), near('cobble'), 12);
        break;
      case 'test':
        place(80, 2, 40, (x, y, z, _i, rr) => kit.cone(x, y, z, rr));
        place(60, 6, 80, (x, y, z, _i, rr) => kit.tree(x, y, z, 2 + rr() * 2, '#3f6b35'));
        break;
    }
    // faroles de noche
    if (this.night) {
      for (let i = 0; i < t.n; i += 28) kit.lamp(t, i);
    }
    kit.flush();
  }
}

/** Props low-poly con InstancedMesh (una malla por pieza y color). */
class Props {
  private scene: THREE.Scene;
  private night: boolean;
  private batches = new Map<string, { geo: THREE.BufferGeometry; mat: THREE.Material; mats: THREE.Matrix4[]; colors: THREE.Color[] }>();
  private m4 = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private v = new THREE.Vector3();
  private s = new THREE.Vector3();
  private extra: THREE.Object3D[] = [];
  private geos: Record<string, THREE.BufferGeometry> = {
    box: new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0),
    cone: new THREE.ConeGeometry(0.5, 1, 7).translate(0, 0.5, 0),
    cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 7).translate(0, 0.5, 0),
    ico: new THREE.IcosahedronGeometry(0.5, 0),
    dodec: new THREE.DodecahedronGeometry(0.5, 0),
    pyramid: new THREE.ConeGeometry(0.72, 1, 4).rotateY(Math.PI / 4).translate(0, 0.5, 0),
  };
  private mats: Record<string, THREE.Material> = {};

  constructor(scene: THREE.Scene, night: boolean) {
    this.scene = scene;
    this.night = night;
    this.mats.std = new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true });
    const win = canvasTex('windows', 128, (g, s) => {
      g.fillStyle = '#1a1d24'; g.fillRect(0, 0, s, s);
      const r = rng(3);
      for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) {
        g.fillStyle = r() < 0.45 ? (r() < 0.5 ? '#ffd98a' : '#cfe6ff') : '#2a2e38';
        g.fillRect(x * 16 + 3, y * 8 + 2, 10, 5);
      }
    });
    this.mats.city = new THREE.MeshStandardMaterial({ map: win, emissiveMap: win, emissive: '#ffffff', emissiveIntensity: night ? 1.1 : 0.05, roughness: 0.6 });
    this.mats.lamp = new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffdf8a', emissiveIntensity: 2 });
  }

  /** Material de fachada (ventanas por piso y columna) que se tiñe con el color de cada instancia. */
  private facade(floors: number, cols: number, lit: boolean) {
    const key = `fac${floors}x${cols}${lit ? 'L' : ''}`;
    if (!this.mats[key]) {
      const tex = facadeTexture(floors, cols, lit);
      this.mats[key] = new THREE.MeshStandardMaterial({
        map: tex, roughness: lit ? 0.5 : 0.88, flatShading: true,
        emissiveMap: lit ? tex : null, emissive: lit ? '#ffffff' : '#000000', emissiveIntensity: lit ? (this.night ? 1.1 : 0.06) : 0,
      });
    }
    return key;
  }

  /** Desplazamiento (ox, oz) en el marco de una pieza girada `rot`. */
  private rotOff(x: number, z: number, ox: number, oz: number, rot: number): [number, number] {
    const c = Math.cos(rot), s = Math.sin(rot);
    return [x + ox * c + oz * s, z - ox * s + oz * c];
  }

  private add(geo: string, color: string, x: number, y: number, z: number, sx: number, sy: number, sz: number, rotY = 0, mat = 'std') {
    const key = geo + '|' + mat;
    let b = this.batches.get(key);
    if (!b) this.batches.set(key, b = { geo: this.geos[geo], mat: this.mats[mat], mats: [], colors: [] });
    this.q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    this.m4.compose(this.v.set(x, y, z), this.q, this.s.set(sx, sy, sz));
    b.mats.push(this.m4.clone());
    b.colors.push(new THREE.Color(color));
  }

  flush() {
    for (const b of this.batches.values()) {
      const inst = new THREE.InstancedMesh(b.geo, b.mat, b.mats.length);
      b.mats.forEach((m, i) => { inst.setMatrixAt(i, m); inst.setColorAt(i, b.colors[i]); });
      inst.castShadow = true;
      inst.receiveShadow = true;
      this.scene.add(inst);
    }
    this.extra.forEach(o => this.scene.add(o));
  }
  dispose() { Object.values(this.geos).forEach(g => g.dispose()); Object.values(this.mats).forEach(m => m.dispose()); }

  tree(x: number, y: number, z: number, s: number, leaf: string) {
    this.add('cyl', '#6b4a32', x, y, z, s * 0.18, s * 1.2, s * 0.18);
    this.add('ico', leaf, x, y + s * 1.6, z, s * 1.5, s * 1.3, s * 1.5);
  }
  pine(x: number, y: number, z: number, h: number, leaf: string) {
    this.add('cyl', '#5a3e2a', x, y, z, 0.35, h * 0.3, 0.35);
    this.add('cone', leaf, x, y + h * 0.2, z, h * 0.42, h * 0.85, h * 0.42);
  }
  eucalyptus(x: number, y: number, z: number, h: number) {
    this.add('cyl', '#d8d2c2', x, y, z, 0.35, h * 0.75, 0.35);
    this.add('ico', '#5d7a52', x, y + h * 0.82, z, h * 0.32, h * 0.45, h * 0.32);
  }
  palm(x: number, y: number, z: number, h: number) {
    this.add('cyl', '#8a6a4a', x, y, z, 0.3, h, 0.3);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      this.add('box', '#3f8a3a', x + Math.cos(a) * 1.3, y + h - 0.2, z + Math.sin(a) * 1.3, 2.8, 0.12, 0.7, -a);
    }
  }
  bush(x: number, y: number, z: number, s: number, c: string) { this.add('ico', c, x, y + s * 0.35, z, s * 1.6, s, s * 1.6); }
  rock(x: number, y: number, z: number, s: number) { this.add('dodec', '#8a8072', x, y + s * 0.2, z, s * 1.4, s, s * 1.2, x * 0.1); }
  cactus(x: number, y: number, z: number, h: number) {
    this.add('cyl', '#4e7a3a', x, y, z, 0.45, h, 0.45);
    this.add('cyl', '#4e7a3a', x + 0.5, y + h * 0.45, z, 0.3, h * 0.35, 0.3);
    this.add('cyl', '#4e7a3a', x - 0.45, y + h * 0.3, z, 0.3, h * 0.3, 0.3);
  }
  mound(x: number, y: number, z: number, s: number) { this.add('cone', '#b0582e', x, y, z, s, s * 2.2, s); }
  cone(x: number, y: number, z: number, r: () => number) {
    this.add('cone', '#ff7a1a', x, y, z, 0.4, 0.7, 0.4);
    if (r() < 0.5) this.add('cyl', '#202020', x + 1.2, y, z, 1.1, 0.5, 1.1);
  }
  house(x: number, y: number, z: number, r: () => number, wall: string, roof: string) {
    const w = 5 + r() * 5, d = 5 + r() * 4, two = r() < 0.35, h = two ? 5.6 : 3 + r() * 0.6, rot = r() * Math.PI;
    this.add('box', wall, x, y - 0.5, z, w, h + 0.5, d, rot, this.facade(two ? 2 : 1, Math.max(2, Math.round(w / 2.6)), false));
    this.add('pyramid', roof, x, y + h, z, w * 0.75, 1.6 + w * 0.08, d * 0.75, rot);
    // zócalo y chimenea
    this.add('box', '#8a8278', x, y - 0.5, z, w + 0.12, 0.9, d + 0.12, rot);
    if (r() < 0.5) { const [cx, cz] = this.rotOff(x, z, w * 0.25, d * 0.15, rot); this.add('box', '#7a6a5e', cx, y + h, cz, 0.6, 2, 0.6, rot); }
  }
  favela(x: number, y: number, z: number, r: () => number) {
    const cols = ['#e86a4a', '#f2c94c', '#56b4d3', '#9b59b6', '#5fb36a', '#f2a65a', '#e8e0d0', '#b5653d', '#c8553a', '#7fc8a9'];
    const n = 1 + Math.floor(r() * 3);
    let hy = y - 0.5;
    const rot = r() * 0.4;
    for (let k = 0; k < n; k++) {
      const w = 3.4 + r() * 2.6, d = 3.4 + r() * 2.6, h = 2.8;
      const [ox, oz] = [(r() - 0.5) * 1.2, (r() - 0.5) * 1.2];
      // ladrillo sin revocar o pintada
      const col = r() < 0.25 ? '#b5653d' : cols[Math.floor(r() * cols.length)];
      this.add('box', col, x + ox, hy, z + oz, w, h, d, rot, this.facade(1, 2, false));
      this.add('box', '#9a948a', x + ox, hy + h, z + oz, w + 0.4, 0.18, d + 0.4, rot); // losa
      hy += h + 0.18;
    }
    if (r() < 0.55) this.add('cyl', r() < 0.7 ? '#2f6fb8' : '#e8e8e8', x + 0.6, hy, z - 0.4, 1.1, 1.1, 1.1); // tanque de agua
    if (r() < 0.3) this.add('box', '#5a4a40', x - 1, hy, z + 1, 0.06, 1, 0.06); // hierros
  }
  building(x: number, y: number, z: number, r: () => number, h: number, lit: boolean) {
    const w = 10 + r() * 12, d = 10 + r() * 12, rot = lit ? r() * 0.4 : r() * Math.PI;
    // pisos y columnas de ventanas redondeados a pocos valores (menos materiales distintos)
    const fl = [2, 3, 4, 6, 8, 12, 16, 20, 24].reduce((a, b) => Math.abs(b - h / 3.3) < Math.abs(a - h / 3.3) ? b : a);
    const cols = w > 17 ? 6 : w > 13 ? 5 : 4;
    const day = ['#e3d8c6', '#e8b88a', '#c9b8a0', '#f0e2c4', '#b9c8c8', '#e2a890', '#f4f0e6', '#cfd6dc'];
    const night = ['#9aa4b0', '#c8c2b4', '#8d9aa9', '#b0a48e', '#d8d2c4', '#a4b8c8'];
    const color = (lit ? night : day)[Math.floor(r() * (lit ? night : day).length)];
    this.add('box', color, x, y - 1, z, w, h, d, rot, this.facade(fl, cols, lit));
    // cornisa / parapeto
    this.add('box', lit ? '#4a4e56' : '#8a8378', x, y - 1 + h, z, w + 0.5, 0.7, d + 0.5, rot);
    // planta baja más oscura
    if (!lit || h < 40) this.add('box', lit ? '#33363d' : '#7d7468', x, y - 1, z, w + 0.1, 1.4, d + 0.1, rot);
    // en la terraza: sala de máquinas, tanque o aires acondicionados
    const roof = y - 1 + h + 0.7;
    const [ax, az] = this.rotOff(x, z, (r() - 0.5) * w * 0.4, (r() - 0.5) * d * 0.4, rot);
    this.add('box', '#9a9690', ax, roof, az, 2.6 + r() * 2, 2.2, 2.6 + r() * 2, rot);
    if (r() < 0.6) { const [tx, tz] = this.rotOff(x, z, -w * 0.28, d * 0.25, rot); this.add('cyl', r() < 0.5 ? '#3a6fa8' : '#c8c8c4', tx, roof, tz, 1.6, 1.8, 1.6); }
    for (let k = 0; k < 2; k++) if (r() < 0.6) { const [cx, cz] = this.rotOff(x, z, (r() - 0.5) * w * 0.7, (r() - 0.5) * d * 0.7, rot); this.add('box', '#b8b8b2', cx, roof, cz, 1.2, 0.8, 0.9, rot); }
    // toldos de negocios y balcones en edificios bajos
    if (!lit && h < 36) {
      const aw = ['#c8302a', '#2a6ac8', '#2e9a5a', '#e8a02e', '#7a3a8a'][Math.floor(r() * 5)];
      const [bx, bz] = this.rotOff(x, z, 0, d / 2 + 0.6, rot);
      this.add('box', aw, bx, y + 2.3, bz, w * 0.8, 0.25, 1.4, rot);
      for (let f = 1; f < Math.min(fl, 6); f += 2) {
        const [px, pz] = this.rotOff(x, z, 0, d / 2 + 0.45, rot);
        this.add('box', '#d8d4cc', px, y - 1 + (f / fl) * h, pz, w * 0.7, 0.18, 0.9, rot);
        this.add('box', '#3a3a3e', px, y - 1 + (f / fl) * h + 0.18, pz + 0, w * 0.7, 0.8, 0.06, rot);
      }
    }
  }
  cypress(x: number, y: number, z: number, h: number) {
    this.add('cyl', '#5a3e2a', x, y, z, 0.3, h * 0.15, 0.3);
    this.add('cone', '#2f4a2a', x, y + h * 0.1, z, h * 0.16, h, h * 0.16);
  }
  jungleTree(x: number, y: number, z: number, h: number, r: () => number) {
    this.add('cyl', '#5e4a36', x, y, z, h * 0.06, h * 0.75, h * 0.06);
    const greens = ['#2f6a2a', '#3a7a30', '#2a5a28', '#4a8a3a'];
    for (let k = 0; k < 3; k++) this.add('ico', greens[Math.floor(r() * 4)], x + (r() - 0.5) * h * 0.3, y + h * (0.7 + k * 0.1), z + (r() - 0.5) * h * 0.3, h * 0.55, h * 0.32, h * 0.55);
  }
  ruin(x: number, y: number, z: number, r: () => number) {
    const rot = r() * Math.PI;
    this.add('box', '#b9ad8a', x, y - 0.4, z, 5 + r() * 3, 1.6 + r() * 2.4, 3 + r() * 2, rot);
    this.add('box', '#a89c7a', x + 1, y - 0.4, z + 1, 1.4, 3 + r() * 2, 1.4, rot);
    this.add('ico', '#3f6b2a', x - 1, y + 1.5, z, 2.6, 1.6, 2.6);
  }
  container(x: number, y: number, z: number, r: () => number) {
    const cols = ['#b83a2e', '#2e6ab8', '#2e9a5a', '#d8a02e', '#7a7a7a'];
    const stack = 1 + Math.floor(r() * 3), rot = Math.floor(r() * 2) * Math.PI / 2;
    for (let k = 0; k < stack; k++) this.add('box', cols[Math.floor(r() * cols.length)], x, y + k * 2.6, z, 2.5, 2.6, 12, rot);
  }
  crane(x: number, y: number, z: number) {
    this.add('box', '#d8a02e', x, y, z, 1.2, 34, 1.2);
    this.add('box', '#d8a02e', x + 12, y + 33, z, 34, 1.4, 1.4);
    this.add('box', '#d8a02e', x, y, z + 10, 1.2, 34, 1.2);
  }
  stall(x: number, y: number, z: number, r: () => number) {
    const cols = ['#e84a4a', '#f2c94c', '#3aa86a', '#4a7ae8', '#f28a3a'];
    const rot = r() * Math.PI;
    this.add('box', '#7a5a3a', x, y, z, 2.6, 1, 2, rot);
    this.add('box', cols[Math.floor(r() * cols.length)], x, y + 2.1, z, 3.2, 0.15, 2.6, rot);
    this.add('cyl', '#5a4a3a', x + 1.3, y, z + 0.9, 0.1, 2.1, 0.1);
    this.add('cyl', '#5a4a3a', x - 1.3, y, z - 0.9, 0.1, 2.1, 0.1);
  }
  church(x: number, y: number, z: number) {
    this.add('box', '#f0e2c4', x, y - 0.5, z, 10, 9, 18);
    this.add('box', '#f0e2c4', x, y - 0.5, z - 8, 4, 18, 4);
    this.add('pyramid', '#c86a3a', x, y + 17.5, z - 8, 3, 4, 3);
  }
  lamp(t: Track, i: number) {
    const side = i % 56 === 0 ? 1 : -1;
    const p = t.point(i, side * (t.half[i] + SHOULDER + 0.6));
    this.add('cyl', '#3a3d44', p.x, p.y, p.z, 0.15, 7, 0.15);
    const q = t.point(i, side * (t.half[i] + SHOULDER - 1));
    this.add('box', '#ffffff', q.x, p.y + 7, q.z, 0.8, 0.2, 0.5, 0, 'lamp');
    if (!this.night) return;
    // charco de luz en el piso
    const glow = new THREE.Mesh(new THREE.CircleGeometry(6, 16), new THREE.MeshBasicMaterial({ color: '#ffcf7a', transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(q.x, q.y + 0.06, q.z);
    this.extra.push(glow);
  }
}
