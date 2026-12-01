// Monumentos y piezas de las pistas icónicas: las piezas sólidas de la calzada (obelisco, columnas,
// cabinas, pilón...) y el decorado grande (coliseo, puentes, ópera, basílica, pirámide).
// Son ficticios y low-poly: se inspiran en el lugar, no copian ningún modelo.
import * as THREE from 'three';
import { SHOULDER, type Track } from '../track/track.ts';
import type { Obstacle } from '../track/props.ts';
import type { TrackDecor } from '../types.ts';

type Ground = (x: number, z: number) => number;

const matCache = new Map<string, THREE.MeshStandardMaterial>();
function mat(color: string, opts: THREE.MeshStandardMaterialParameters = {}) {
  const key = color + JSON.stringify(opts);
  let m = matCache.get(key);
  if (!m) matCache.set(key, m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, flatShading: true, ...opts }));
  return m;
}
function texMat(key: string, size: [number, number], draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, opts: THREE.MeshStandardMaterialParameters = {}) {
  const hit = matCache.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = size[0]; c.height = size[1];
  draw(c.getContext('2d')!, size[0], size[1]);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, ...opts });
  matCache.set(key, m);
  return m;
}

export class Landmarks {
  readonly group = new THREE.Group();
  private track: Track;
  private ground: Ground;
  private night: boolean;
  /** Zonas donde no se pone ambientación (x, z, radio) */
  readonly keepOut: [number, number, number][] = [];

  constructor(track: Track, ground: Ground, night: boolean) {
    this.track = track;
    this.ground = ground;
    this.night = night;
    for (const o of track.obstacles) { this.prop(o); this.keepOut.push([o.x, o.z, o.r + 5]); }
    for (const d of track.def.decor ?? []) this.decor(d);
    this.group.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  }

  private add(geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, rotY = 0, parent: THREE.Object3D = this.group) {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    parent.add(mesh);
    return mesh;
  }
  private box(w: number, h: number, d: number) { return new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0); }
  private roadY(x: number, z: number) { return this.track.query(x, z).y; }

  // ---------- piezas sólidas sobre la calzada ----------
  private prop(o: Obstacle) {
    const y = this.roadY(o.x, o.z);
    const g = new THREE.Group();
    g.position.set(o.x, y, o.z);
    this.group.add(g);
    const stone = mat('#d9cfb6');
    switch (o.type) {
      case 'obelisco': {
        this.add(new THREE.CylinderGeometry(o.r, o.r, 0.45, 28).translate(0, 0.22, 0), mat('#c9c6be'), 0, 0, 0, 0, g);
        this.add(new THREE.CylinderGeometry(o.r - 0.35, o.r - 0.35, 0.5, 28).translate(0, 0.25, 0), mat('#4f8a3e'), 0, 0, 0, 0, g);
        this.add(this.box(4.4, 1.2, 4.4), mat('#e2ded4'), 0, 0.4, 0, 0, g);
        const white = mat('#f1ede4', { emissive: this.night ? '#fff2d8' : '#000000', emissiveIntensity: this.night ? 0.25 : 0 });
        const shaft = new THREE.CylinderGeometry(1.25, 2.05, 46, 4, 1).rotateY(Math.PI / 4).translate(0, 23, 0);
        this.add(shaft, white, 0, 1.6, 0, 0, g);
        this.add(new THREE.ConeGeometry(1.25, 3.2, 4).rotateY(Math.PI / 4).translate(0, 1.6, 0), white, 0, 47.6, 0, 0, g);
        // ventanita de arriba
        for (const r of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
          const w = this.add(new THREE.BoxGeometry(0.5, 0.8, 0.1), mat('#20242c'), Math.sin(r) * 0.95, 44.5, Math.cos(r) * 0.95, r, g);
          w.castShadow = false;
        }
        break;
      }
      case 'casas': {
        const cols = ['#e86a4a', '#f2c94c', '#56b4d3', '#9b59b6', '#5fb36a', '#f2a65a', '#e8e0d0', '#b5653d'];
        let hy = 0;
        for (let k = 0; k < 3; k++) {
          const w = 6.4 - k * 0.8, d = 6.4 - (k % 2) * 0.9, h = 3;
          const m = facadeMat(cols[(Math.abs(Math.round(o.x * 7 + o.z * 3)) + k * 3) % cols.length], 2, 1);
          this.add(this.box(w, h, d), m, (k % 2 ? 0.3 : -0.2), hy, (k === 2 ? -0.4 : 0), 0, g);
          this.add(this.box(w + 0.5, 0.2, d + 0.5), mat('#9a948a'), (k % 2 ? 0.3 : -0.2), hy + h, 0, 0, g);
          hy += h + 0.2;
        }
        this.add(new THREE.CylinderGeometry(0.7, 0.7, 1.2, 10).translate(0, 0.6, 0), mat('#2f6fb8'), 1.2, hy, 1, 0, g);
        // barras de hierro que asoman
        for (const [ax, az] of [[-2.6, -2.4], [2.2, 2.3], [-2.2, 2.2]]) this.add(this.box(0.06, 1.1, 0.06), mat('#5a4a40'), ax, hy, az, 0, g);
        break;
      }
      case 'columna': {
        this.add(this.box(2, 0.5, 2), stone, 0, 0, 0, 0, g);
        this.add(new THREE.CylinderGeometry(0.78, 0.9, 7.5, 12).translate(0, 3.75, 0), stone, 0, 0.5, 0, 0, g);
        this.add(this.box(2.3, 0.6, 2.3), stone, 0, 8, 0, 0, g);
        // relieves de serpiente en la base
        this.add(this.box(2.2, 0.8, 0.4), mat('#b9ad90'), 0, 0.5, 1, 0, g);
        break;
      }
      case 'ruina': {
        this.add(new THREE.CylinderGeometry(o.r, o.r + 0.2, 0.5, 14).translate(0, 0.25, 0), mat('#cfc4ab'), 0, 0, 0, 0, g);
        this.add(new THREE.CylinderGeometry(0.75, 0.8, 5.2, 12).translate(0, 2.6, 0), stone, -0.6, 0.5, 0.4, 0, g);
        this.add(new THREE.CylinderGeometry(0.75, 0.8, 2.6, 12).translate(0, 1.3, 0), stone, 0.9, 0.5, -0.5, 0, g);
        const drum = this.add(new THREE.CylinderGeometry(0.75, 0.75, 1.6, 12), stone, 0.3, 1.25, 1.2, 0.6, g);
        drum.rotation.z = Math.PI / 2;
        this.add(this.box(1.9, 0.5, 1.9), stone, -0.6, 5.7, 0.4, 0.2, g);
        break;
      }
      case 'fuente': {
        this.add(new THREE.CylinderGeometry(o.r, o.r + 0.2, 0.9, 32).translate(0, 0.45, 0), mat('#d8ccb4'), 0, 0, 0, 0, g);
        const water = this.add(new THREE.CylinderGeometry(o.r - 0.35, o.r - 0.35, 0.1, 32), mat('#3f8fc0', { roughness: 0.1, metalness: 0.3, flatShading: false }), 0, 0.8, 0, 0, g);
        water.castShadow = false;
        this.add(new THREE.CylinderGeometry(0.5, 0.8, 2.6, 12).translate(0, 1.3, 0), mat('#d8ccb4'), 0, 0.8, 0, 0, g);
        this.add(new THREE.CylinderGeometry(1.8, 0.6, 0.6, 16).translate(0, 0.3, 0), mat('#d8ccb4'), 0, 3.3, 0, 0, g);
        const jet = this.add(new THREE.ConeGeometry(0.9, 3.5, 12, 1, true).translate(0, 1.75, 0), new THREE.MeshStandardMaterial({ color: '#e8f6ff', transparent: true, opacity: 0.55, roughness: 0.1 }), 0, 3.6, 0, 0, g);
        jet.rotation.x = Math.PI;
        jet.position.y = 7.2;
        jet.castShadow = false;
        break;
      }
      case 'cabina': {
        const stripes = texMat('peaje', [64, 64], (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#111' : '#f2c230'; c.beginPath(); c.moveTo(i * 16 - 32, h); c.lineTo(i * 16, 0); c.lineTo(i * 16 + 16, 0); c.lineTo(i * 16 - 16, h); c.fill(); } });
        this.add(this.box(o.hw * 2, 0.35, o.hd * 2), stripes, 0, 0, 0, 0, g);
        this.add(this.box(1.8, 2.5, 2.6), facadeMat('#e8e8e2', 1, 1), 0, 0.35, 0, 0, g);
        this.add(this.box(o.hw * 2 + 1.2, 0.35, o.hd * 2 + 0.6), mat('#c62828'), 0, 4.6, 0, 0, g);
        for (const s of [-1, 1]) this.add(this.box(0.25, 4.3, 0.25), mat('#cfd3da'), 0, 0.35, s * (o.hd - 0.3), 0, g);
        if (this.night) this.add(this.box(0.4, 0.15, 0.4), mat('#fff', { emissive: '#9fe0ff', emissiveIntensity: 2 }), 0, 4.45, 0, 0, g);
        break;
      }
      case 'pilon': {
        this.add(this.box(o.hw * 2, 1.4, o.hd * 2), mat('#bdbab2'), 0, 0, 0, 0, g);
        this.add(new THREE.BoxGeometry(1.8, 58, 2.4).translate(0, 29, 0), mat('#f2f2ee'), 0, 1.4, 0, 0, g);
        this.add(new THREE.ConeGeometry(1.3, 4, 4).rotateY(Math.PI / 4).translate(0, 2, 0), mat('#f2f2ee'), 0, 59.4, 0, 0, g);
        if (this.night) this.add(new THREE.SphereGeometry(0.5, 8, 6), mat('#fff', { emissive: '#ff3030', emissiveIntensity: 3 }), 0, 63.6, 0, 0, g);
        break;
      }
      case 'macetero': {
        this.add(new THREE.CylinderGeometry(o.r, o.r, 0.9, 20).translate(0, 0.45, 0), mat('#c9a27a'), 0, 0, 0, 0, g);
        this.add(new THREE.CylinderGeometry(o.r - 0.3, o.r - 0.3, 0.95, 20).translate(0, 0.45, 0), mat('#4f7a38'), 0, 0, 0, 0, g);
        this.add(new THREE.CylinderGeometry(0.3, 0.4, 5, 7).translate(0, 2.5, 0), mat('#6b4a32'), 0, 0.9, 0, 0, g);
        this.add(new THREE.IcosahedronGeometry(2.6, 0), mat('#3f7a35'), 0, 7, 0, 0, g);
        break;
      }
      case 'torre': {
        const lime = facadeMat('#e9dfc6', 2, 3, false);
        // baluarte con almenas
        this.add(this.box(o.hw * 2, 6, o.hd * 2), lime, 0, 0, 0, 0, g);
        this.crenels(g, o.hw * 2, o.hd * 2, 6);
        // torre
        this.add(this.box(6.5, 17, 6.5), lime, 0, 6, 0, 0, g);
        this.crenels(g, 6.5, 6.5, 23);
        // garitas en las esquinas
        for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
          this.add(new THREE.CylinderGeometry(0.6, 0.6, 2.2, 8).translate(0, 1.1, 0), lime, sx * (o.hw - 0.4), 6, sz * (o.hd - 0.4), 0, g);
          this.add(new THREE.SphereGeometry(0.7, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), mat('#d9ceb2'), sx * (o.hw - 0.4), 8.2, sz * (o.hd - 0.4), 0, g);
          this.add(new THREE.CylinderGeometry(0.5, 0.5, 2, 8).translate(0, 1, 0), lime, sx * 2.9, 23, sz * 2.9, 0, g);
          this.add(new THREE.SphereGeometry(0.6, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), mat('#d9ceb2'), sx * 2.9, 25, sz * 2.9, 0, g);
        }
        break;
      }
      case 'observatorio': {
        const wall = facadeMat('#f2efe6', 2, 4, this.night);
        this.add(this.box(o.hw * 2, 7, o.hd * 2 - 2), wall, 0, 0, 0, 0, g);
        this.add(this.box(o.hw * 2 - 6, 3, o.hd * 2), wall, 0, 0, 0, 0, g);
        const dome = mat('#3e5a52', { metalness: 0.5, roughness: 0.4 });
        this.add(this.box(9, 3, 9), wall, 0, 7, 0, 0, g);
        this.add(new THREE.SphereGeometry(5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), dome, 0, 10, 0, 0, g);
        for (const s of [-1, 1]) {
          this.add(new THREE.CylinderGeometry(2.6, 2.6, 2, 16).translate(0, 1, 0), wall, s * (o.hw - 2.8), 7, 0, 0, g);
          this.add(new THREE.SphereGeometry(2.8, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), dome, s * (o.hw - 2.8), 9, 0, 0, g);
        }
        if (this.night) {
          const l = new THREE.PointLight('#ffe9c4', 40, 40, 1.5);
          l.position.set(0, 12, o.hd + 6);
          g.add(l);
        }
        break;
      }
    }
  }

  private crenels(g: THREE.Group, w: number, d: number, y: number) {
    const m = mat('#e1d6bb');
    const geo = this.box(0.8, 0.9, 0.5);
    for (let k = -w / 2 + 0.5; k <= w / 2 - 0.5; k += 1.4) for (const s of [-1, 1]) this.add(geo, m, k, y, s * (d / 2 - 0.25), 0, g);
    for (let k = -d / 2 + 0.5; k <= d / 2 - 0.5; k += 1.4) for (const s of [-1, 1]) this.add(geo, m, s * (w / 2 - 0.25), y, k, Math.PI / 2, g);
  }

  // ---------- decorado grande ----------
  private decor(d: TrackDecor) {
    switch (d.type) {
      case 'coliseo': return this.coliseo(d);
      case 'puente': return this.bridge(d, 'colgante');
      case 'puente_arco': return this.bridge(d, 'arco');
      case 'puente_atirantado': return this.bridge(d, 'atirantado');
      case 'opera': return this.opera(d);
      case 'basilica': return this.basilica(d);
      case 'piramide': return this.piramide(d);
      case 'favela': return; // la favela se arma con la ambientación (casas apiladas por todos lados)
    }
  }

  /** ¿Este punto cae sobre la calzada o su banquina? (para no tapar el camino con el decorado) */
  private onRoad(x: number, z: number, extra = 0) {
    const q = this.track.query(x, z);
    return Math.abs(q.d) < q.wall + extra;
  }

  private coliseo(d: TrackDecor) {
    const a = 54, b = 45, N = 72;
    const y0 = this.roadY(d.x, d.z) - 0.6;
    this.keepOut.push([d.x, d.z, a + 12]);
    const arches = texMat('arcos', [256, 256], (c, w, h) => {
      c.fillStyle = '#cdb994'; c.fillRect(0, 0, w, h);
      for (let row = 0; row < 3; row++) {
        const top = row * h / 3;
        c.fillStyle = 'rgba(80,60,40,.25)'; c.fillRect(0, top + h / 3 - 6, w, 6);
        for (let k = 0; k < 2; k++) {
          const cx = (k + 0.5) * w / 2, aw = w / 2 * 0.56, ah = h / 3 * 0.62;
          c.fillStyle = '#3a2e24';
          c.beginPath(); c.moveTo(cx - aw / 2, top + h / 3 - 8); c.lineTo(cx - aw / 2, top + h / 3 - ah); c.arc(cx, top + h / 3 - ah, aw / 2, Math.PI, 0); c.lineTo(cx + aw / 2, top + h / 3 - 8); c.fill();
          c.fillStyle = 'rgba(255,240,210,.25)'; c.fillRect(cx + aw / 2 + 4, top + 8, 6, h / 3 - 18);
        }
      }
    });
    const solid = mat('#c4ae88');
    for (let k = 0; k < N; k++) {
      const t0 = (k / N) * Math.PI * 2, t1 = ((k + 1) / N) * Math.PI * 2, tm = (t0 + t1) / 2;
      const x0 = d.x + Math.cos(t0) * a, z0 = d.z + Math.sin(t0) * b, x1 = d.x + Math.cos(t1) * a, z1 = d.z + Math.sin(t1) * b;
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      if (this.onRoad(mx, mz, 4)) continue; // portones por donde pasa la pista
      const len = Math.hypot(x1 - x0, z1 - z0) + 0.15;
      // un lado está derrumbado (más bajo y escalonado)
      const ruined = Math.sin(tm) > 0.35;
      const h = ruined ? 15 + ((k * 7) % 5) * 1.6 : 26;
      const rot = Math.atan2(x1 - x0, z1 - z0) + Math.PI / 2;
      const seg = new THREE.Mesh(new THREE.BoxGeometry(len, h, 4.5).translate(0, h / 2, 0), [solid, solid, solid, solid, arches, arches]);
      seg.position.set(mx, y0, mz);
      seg.rotation.y = rot;
      this.group.add(seg);
      // anillo interior más bajo
      const ix = d.x + Math.cos(tm) * (a - 9), iz = d.z + Math.sin(tm) * (b - 9);
      if (!this.onRoad(ix, iz, 3)) {
        const inner = new THREE.Mesh(new THREE.BoxGeometry(len * 0.85, 11, 3).translate(0, 5.5, 0), [solid, solid, solid, solid, arches, arches]);
        inner.position.set(ix, y0, iz);
        inner.rotation.y = rot;
        this.group.add(inner);
      }
    }
    // arena
    const sand = new THREE.Mesh(new THREE.CircleGeometry(1, 48), mat('#d8c08e', { flatShading: false }));
    sand.scale.set(a - 4, b - 4, 1);
    sand.rotation.x = -Math.PI / 2;
    sand.position.set(d.x, y0 + 0.42, d.z);
    sand.castShadow = false;
    this.group.add(sand);
  }

  private bridge(d: TrackDecor, kind: 'colgante' | 'arco' | 'atirantado') {
    const t = this.track;
    const ax = d.x, az = d.z, bx = d.x2!, bz = d.z2!;
    const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
    const lx = uz, lz = -ux; // lateral (+ = izquierda)
    const rot = Math.atan2(ux, uz);
    const mid = t.query((ax + bx) / 2, (az + bz) / 2);
    const deck = mid.y, half = mid.half + SHOULDER + 0.6;
    const P = (along: number, lat: number, y: number) => new THREE.Vector3(ax + ux * along + lx * lat, y, az + uz * along + lz * lat);
    // tablero
    const deckMat = mat(kind === 'colgante' ? '#b8402f' : kind === 'arco' ? '#5d636b' : '#d7d7d2');
    const slab = new THREE.Mesh(new THREE.BoxGeometry(half * 2, 2.4, L + 30), deckMat);
    slab.position.copy(P(L / 2, 0, deck - 1.45));
    slab.rotation.y = rot;
    this.group.add(slab);
    // agua y orillas
    const water = new THREE.Mesh(new THREE.PlaneGeometry(L + 260, 420).rotateX(-Math.PI / 2), mat(this.night ? '#0b1d33' : '#2a6f9c', { roughness: 0.12, metalness: 0.35, flatShading: false, transparent: true, opacity: 0.93 }));
    water.position.copy(P(L / 2, 0, deck - 21));
    water.rotation.y = rot;
    water.castShadow = false;
    this.group.add(water);

    if (kind === 'colgante') {
      const red = mat('#c0362c', { roughness: 0.6 });
      const towerAt = [L * 0.17, L * 0.83];
      const topY = deck + 52;
      for (const at of towerAt) {
        for (const s of [-1, 1]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(2.6, topY - deck + 26, 3.6).translate(0, (topY - deck + 26) / 2, 0), red);
          leg.position.copy(P(at, s * (half + 1.6), deck - 26));
          leg.rotation.y = rot;
          this.group.add(leg);
        }
        for (const hy of [deck + 14, deck + 30, deck + 46, topY - 1]) {
          const beam = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 5, 2.2, 2.6), red);
          beam.position.copy(P(at, 0, hy));
          beam.rotation.y = rot;
          this.group.add(beam);
        }
      }
      // cables principales y péndolas
      const hangers: THREE.Vector3[][] = [];
      for (const s of [-1, 1]) {
        const lat = s * (half + 1.6);
        const pts: THREE.Vector3[] = [];
        const [t1, t2] = towerAt;
        for (let k = 0; k <= 60; k++) {
          const along = -40 + (L + 80) * (k / 60);
          let y: number;
          if (along < t1) y = deck + 2 + (topY - deck - 2) * Math.max(0, (along + 40) / (t1 + 40)) ** 1.6;
          else if (along > t2) y = deck + 2 + (topY - deck - 2) * Math.max(0, (L + 40 - along) / (L + 40 - t2)) ** 1.6;
          else { const f = (along - t1) / (t2 - t1); y = deck + 4 + (topY - deck - 4) * (2 * f - 1) ** 2; }
          pts.push(P(along, lat, y));
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        this.group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.45, 6), red));
        for (let along = t1 + 8; along < t2 - 4; along += 9) {
          const f = (along - t1) / (t2 - t1);
          hangers.push([P(along, lat, deck + 0.8), P(along, lat, deck + 4 + (topY - deck - 4) * (2 * f - 1) ** 2)]);
        }
      }
      this.rods(hangers, 0.09, red);
    } else if (kind === 'arco') {
      const steel = mat('#6f767e', { metalness: 0.6, roughness: 0.45 });
      const span0 = L * 0.06, span1 = L * 0.94, peak = 48;
      const rods: THREE.Vector3[][] = [];
      for (const s of [-1, 1]) {
        const lat = s * (half + 1.2);
        for (const [rise, rad] of [[peak, 0.9], [peak - 9, 0.6]] as const) {
          const pts: THREE.Vector3[] = [];
          for (let k = 0; k <= 40; k++) {
            const f = k / 40, along = span0 + (span1 - span0) * f;
            pts.push(P(along, lat, deck - 8 + (rise + 8) * (1 - (2 * f - 1) ** 2)));
          }
          this.group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, rad, 6), steel));
        }
        for (let along = span0 + 10; along < span1 - 8; along += 10) {
          const f = (along - span0) / (span1 - span0);
          const top = deck - 8 + (peak + 8) * (1 - (2 * f - 1) ** 2);
          if (top > deck + 1) rods.push([P(along, lat, deck + 0.5), P(along, lat, top)]);
        }
      }
      // vigas que cruzan por arriba entre los dos arcos
      for (let along = span0 + 50; along < span1 - 40; along += 30) {
        const f = (along - span0) / (span1 - span0);
        const top = deck - 8 + (peak + 8) * (1 - (2 * f - 1) ** 2);
        if (top < deck + 12) continue;
        const beam = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 2.4, 0.9, 0.9), steel);
        beam.position.copy(P(along, 0, top - 1));
        beam.rotation.y = rot;
        this.group.add(beam);
      }
      this.rods(rods, 0.18, steel);
      // pilares de granito en las puntas
      for (const at of [span0 - 6, span1 + 6]) for (const s of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(7, 52, 9).translate(0, 26, 0), facadeMat('#cfc4ab', 2, 8, false));
        p.position.copy(P(at, s * (half + 4), deck - 22));
        p.rotation.y = rot;
        this.group.add(p);
      }
    } else {
      // atirantado: los tirantes salen de lo alto del pilón (que está en el medio de la calzada)
      const py = t.obstacles.find(o => o.type === 'pilon');
      const white = mat('#e9e9e4');
      if (py) {
        const pa = (py.x - ax) * ux + (py.z - az) * uz;
        const stays: THREE.Vector3[][] = [];
        for (const dir of [-1, 1]) for (let k = 1; k <= 9; k++) {
          const along = pa + dir * (12 + k * 13);
          if (along < 0 || along > L) continue;
          for (const s of [-1, 1]) stays.push([P(pa, 0, deck + 1.4 + 50 - k * 2.2), P(along, s * (half - 0.2), deck + 0.6)]);
        }
        this.rods(stays, 0.12, white);
      }
      // barandas blancas altas
      for (const s of [-1, 1]) {
        const r = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.4, L), white);
        r.position.copy(P(L / 2, s * (half - 0.1), deck + 0.2));
        r.rotation.y = rot;
        this.group.add(r);
      }
    }
    // pilotes bajo el tablero
    for (let along = 40; along < L - 30; along += 55) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2, 22, 10).translate(0, -11, 0), mat('#9a9890'));
      p.position.copy(P(along, 0, deck - 2.6));
      this.group.add(p);
    }
    this.keepOut.push([(ax + bx) / 2, (az + bz) / 2, 0]); // (el agua ya evita la ambientación)
  }

  /** Muchas varillas finas (péndolas, tirantes) en una sola malla instanciada. */
  private rods(list: THREE.Vector3[][], r: number, m: THREE.Material) {
    if (!list.length) return;
    const geo = new THREE.CylinderGeometry(r, r, 1, 5).translate(0, 0.5, 0);
    const inst = new THREE.InstancedMesh(geo, m, list.length);
    const up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), dir = new THREE.Vector3();
    list.forEach(([a, b], k) => {
      dir.subVectors(b, a);
      const len = dir.length();
      q.setFromUnitVectors(up, dir.normalize());
      m4.compose(a, q, new THREE.Vector3(1, len, 1));
      inst.setMatrixAt(k, m4);
    });
    inst.castShadow = false;
    this.group.add(inst);
  }

  private opera(d: TrackDecor) {
    const y = this.ground(d.x, d.z);
    this.keepOut.push([d.x, d.z, 48]);
    this.add(this.box(46, 6, 70), facadeMat('#c9a07a', 3, 2, false), d.x, y - 1, d.z);
    this.add(this.box(30, 2, 18), mat('#c9a07a'), d.x - 14, y - 1, d.z - 30);
    const tile = texMat('tejas-opera', [128, 128], (c, w, h) => {
      c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(180,170,150,.5)'; c.lineWidth = 1;
      for (let i = 0; i < w; i += 8) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); }
    }, { roughness: 0.35, side: THREE.DoubleSide });
    // velas: casquetes esféricos finos, en dos filas que bajan hacia el agua
    const shells: [number, number, number, number][] = [[-8, -22, 26, 1], [-8, -4, 22, 1], [-8, 12, 17, 1], [10, -18, 19, -1], [10, -2, 15, -1], [10, 12, 11, -1]];
    for (const [ox, oz, size, flip] of shells) {
      for (const back of [0, 1]) {
        const geo = new THREE.SphereGeometry(size, 18, 10, 0, Math.PI, 0, Math.PI / 2);
        const m = new THREE.Mesh(geo, tile);
        m.scale.set(0.42, 1, 1);
        m.position.set(d.x + ox, y + 5, d.z + oz + (back ? size * 0.35 : 0) * flip);
        m.rotation.y = flip > 0 ? 0 : Math.PI;
        m.rotation.x = back ? -0.5 : 0;
        if (back) m.scale.set(0.38, 0.75, 0.8);
        this.group.add(m);
      }
    }
    // vidrios entre las velas
    this.add(this.box(12, 7, 50), mat('#2a3a48', { metalness: 0.6, roughness: 0.2, emissive: this.night ? '#ffcf8a' : '#000', emissiveIntensity: this.night ? 0.4 : 0 }), d.x, y + 5, d.z - 4);
  }

  private basilica(d: TrackDecor) {
    const y = this.ground(d.x, d.z);
    this.keepOut.push([d.x, d.z, 40]);
    const stoneTex = texMat('basilica', [128, 256], (c, w, h) => {
      c.fillStyle = '#c9b48f'; c.fillRect(0, 0, w, h);
      for (let k = 0; k < 400; k++) { c.fillStyle = `rgba(${90 + (k % 40)},${70 + (k % 30)},50,.25)`; c.fillRect((k * 37) % w, (k * 91) % h, 3, 5); }
      // ventanales góticos
      c.fillStyle = '#3a3440';
      for (const cx of [w * 0.25, w * 0.75]) for (let r = 0; r < 3; r++) {
        const top = 20 + r * 80;
        c.beginPath(); c.moveTo(cx - 10, top + 60); c.lineTo(cx - 10, top + 14); c.quadraticCurveTo(cx, top - 6, cx + 10, top + 14); c.lineTo(cx + 10, top + 60); c.fill();
      }
    });
    // nave
    this.add(this.box(26, 32, 56), stoneTex, d.x, y - 1, d.z);
    this.add(new THREE.ConeGeometry(19, 10, 4).rotateY(Math.PI / 4).scale(0.7, 1, 1.5).translate(0, 5, 0), mat('#b59f7c'), d.x, y + 31, d.z);
    // torres: altas, cónicas, con remates de colores
    const tops = ['#d8423a', '#f2b632', '#3a8fd8', '#3fae5a'];
    const tower = (x: number, z: number, h: number, r: number, k: number) => {
      this.add(new THREE.CylinderGeometry(r * 0.45, r, h, 10).translate(0, h / 2, 0), stoneTex, x, y - 1, z);
      // anillos y "ventanitas"
      for (let f = 0.2; f < 0.9; f += 0.18) this.add(new THREE.CylinderGeometry(r * (1 - f * 0.55) + 0.25, r * (1 - f * 0.55) + 0.25, 0.6, 10), mat('#b7a07a'), x, y - 1 + h * f, z);
      this.add(new THREE.SphereGeometry(r * 0.55, 10, 8), mat(tops[k % 4], { roughness: 0.4 }), x, y - 1 + h + r * 0.3, z);
      this.add(new THREE.ConeGeometry(0.4, 4, 6).translate(0, 2, 0), mat('#e8d27a', { metalness: 0.6, roughness: 0.3 }), x, y - 1 + h + r * 0.7, z);
    };
    let k = 0;
    for (const sz of [-1, 1]) for (const sx of [-1, 1]) tower(d.x + sx * 9, d.z + sz * 31, 64 + (sx > 0 ? 6 : 0), 3.4, k++);
    tower(d.x, d.z, 92, 5.5, 2);
    for (const sx of [-1, 1]) tower(d.x + sx * 14, d.z, 58, 3, k++);
  }

  private piramide(d: TrackDecor) {
    const y = this.ground(d.x, d.z) - 0.5;
    this.keepOut.push([d.x, d.z, 42]);
    const stone = texMat('maya', [128, 64], (c, w, h) => {
      c.fillStyle = '#d6c8a2'; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(90,80,60,.35)';
      for (let x = 4; x < w; x += 16) c.fillRect(x, 6, 8, h - 12);
      c.fillStyle = 'rgba(70,90,60,.25)'; c.fillRect(0, h - 6, w, 6);
    });
    const tiers = 9, base = 52, top = 16, th = 3.2;
    for (let k = 0; k < tiers; k++) {
      const s = base - (base - top) * (k / (tiers - 1));
      this.add(this.box(s, th, s), stone, d.x, y + k * th, d.z);
    }
    // templo de arriba
    const ty = y + tiers * th;
    this.add(this.box(12, 6, 12), facadeMat('#d2c39b', 1, 1, false), d.x, ty, d.z);
    this.add(this.box(13.4, 1, 13.4), mat('#bfae86'), d.x, ty + 6, d.z);
    // escalinata en la cara que mira a la pista (+x) y en la opuesta
    for (const s of [1, -1]) {
      const stair = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot((base - top) / 2, tiers * th) + 2, 1.4, 9), mat('#cdbd94'));
      stair.position.set(d.x + s * ((base + top) / 4), y + (tiers * th) / 2, d.z);
      stair.rotation.z = s * Math.atan2(tiers * th, (base - top) / 2);
      this.group.add(stair);
      // cabezas de serpiente al pie
      for (const zz of [-5, 5]) this.add(this.box(2.4, 1.6, 2), mat('#b9a77c'), d.x + s * (base / 2 + 1), y, d.z + zz);
    }
  }
}

/** Material de fachada con ventanas (pisos × columnas) teñible por color de instancia o color propio. */
const facadeCache = new Map<string, THREE.MeshStandardMaterial>();
export function facadeMat(color: string, floors: number, cols: number, lit = false) {
  const key = `${color}|${floors}|${cols}|${lit}`;
  let m = facadeCache.get(key);
  if (m) return m;
  const tex = facadeTexture(floors, cols, lit);
  m = new THREE.MeshStandardMaterial({ color, map: tex, roughness: 0.85, emissiveMap: lit ? tex : null, emissive: lit ? '#ffffff' : '#000000', emissiveIntensity: lit ? 0.6 : 0 });
  facadeCache.set(key, m);
  return m;
}

const texCache = new Map<string, THREE.CanvasTexture>();
/** Fachada: pared clara (se tiñe con el color), ventanas con marco, planta baja con puertas. */
export function facadeTexture(floors: number, cols: number, lit = false) {
  const key = `${floors}|${cols}|${lit}`;
  const hit = texCache.get(key);
  if (hit) return hit;
  const W = 32 * cols, H = 32 * floors;
  const c = document.createElement('canvas');
  c.width = Math.min(512, Math.max(32, W)); c.height = Math.min(1024, Math.max(32, H));
  const g = c.getContext('2d')!;
  const cw = c.width / cols, fh = c.height / floors;
  g.fillStyle = lit ? '#2a2d34' : '#ffffff'; g.fillRect(0, 0, c.width, c.height);
  let seed = floors * 131 + cols * 17;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let f = 0; f < floors; f++) {
    const y = c.height - (f + 1) * fh;
    if (!lit) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, y + fh - 2, c.width, 2); }
    for (let k = 0; k < cols; k++) {
      const x = k * cw;
      if (f === 0 && k % 3 === 1) {
        // puerta
        g.fillStyle = lit ? '#ffd98a' : '#5a3e2e'; g.fillRect(x + cw * 0.28, y + fh * 0.25, cw * 0.44, fh * 0.75);
        continue;
      }
      if (lit) g.fillStyle = rnd() < 0.55 ? (rnd() < 0.5 ? '#ffd98a' : '#cfe6ff') : '#3a3f4a';
      else g.fillStyle = rnd() < 0.15 ? '#5a6a78' : '#33414f';
      g.fillRect(x + cw * 0.22, y + fh * 0.24, cw * 0.56, fh * 0.5);
      if (!lit) {
        g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x + cw * 0.22, y + fh * 0.24, cw * 0.56, fh * 0.08);
        g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + cw * 0.18, y + fh * 0.74, cw * 0.64, fh * 0.06); // alféizar
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  texCache.set(key, t);
  return t;
}
