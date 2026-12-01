// Humo y polvo (según el piso) y marcas de derrape.
import * as THREE from 'three';
import type { Surface } from '../types.ts';

const MAX = 1800;

export const SURFACE_PARTICLE: Record<Surface, { color: string; size: number; life: number; rise: number; alpha: number }> = {
  asphalt: { color: '#e6e6e6', size: 2.4, life: 2.4, rise: 0.7, alpha: 0.42 },
  wet: { color: '#c8d4e0', size: 1.6, life: 0.9, rise: 0.4, alpha: 0.3 },
  cobble: { color: '#dcd8d0', size: 2.0, life: 1.8, rise: 0.6, alpha: 0.35 },
  dirt: { color: '#a8865e', size: 2.8, life: 2.2, rise: 0.5, alpha: 0.45 },
  gravel: { color: '#b8ab95', size: 2.4, life: 1.8, rise: 0.4, alpha: 0.4 },
  sand: { color: '#e0c890', size: 3.0, life: 2.6, rise: 0.3, alpha: 0.42 },
  grass: { color: '#8aa868', size: 1.4, life: 0.8, rise: 0.3, alpha: 0.3 },
};

export class Particles {
  readonly points: THREE.Points;
  private pos = new Float32Array(MAX * 3);
  private vel = new Float32Array(MAX * 3);
  private col = new Float32Array(MAX * 3);
  private size = new Float32Array(MAX);
  private alpha = new Float32Array(MAX);
  private life = new Float32Array(MAX);
  private maxLife = new Float32Array(MAX);
  private grow = new Float32Array(MAX);
  private a0 = new Float32Array(MAX);
  private next = 0;
  private tmp = new THREE.Color();
  redDirt = '#b85a2e';

  constructor(scene: THREE.Scene, pixelRatio: number) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d')!;
    const grd = x.createRadialGradient(32, 32, 2, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.5, 'rgba(255,255,255,.55)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = grd; x.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: true,
      uniforms: { map: { value: tex }, scale: { value: 600 * pixelRatio }, ...THREE.UniformsLib.fog },
      vertexShader: `attribute float size; attribute float alpha; varying float vA; varying vec3 vC;
        #include <fog_pars_vertex>
        uniform float scale;
        void main(){ vA = alpha; vC = color; vec4 mvPosition = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = size * scale / -mvPosition.z; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `uniform sampler2D map; varying float vA; varying vec3 vC;
        #include <fog_pars_fragment>
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA);
          #include <fog_fragment>
        }`,
      vertexColors: true,
    });
    this.points = new THREE.Points(g, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }

  emit(x: number, y: number, z: number, vx: number, vz: number, surface: Surface, strength: number) {
    const k = this.next;
    this.next = (this.next + 1) % MAX;
    const p = SURFACE_PARTICLE[surface];
    this.pos[k * 3] = x + (Math.random() - 0.5) * 0.4;
    this.pos[k * 3 + 1] = y + 0.2;
    this.pos[k * 3 + 2] = z + (Math.random() - 0.5) * 0.4;
    this.vel[k * 3] = vx * 0.25 + (Math.random() - 0.5) * 1.5;
    this.vel[k * 3 + 1] = p.rise * (0.5 + Math.random());
    this.vel[k * 3 + 2] = vz * 0.25 + (Math.random() - 0.5) * 1.5;
    this.tmp.set(surface === 'dirt' ? this.redDirt : p.color);
    const shade = 0.9 + Math.random() * 0.15;
    this.col[k * 3] = this.tmp.r * shade; this.col[k * 3 + 1] = this.tmp.g * shade; this.col[k * 3 + 2] = this.tmp.b * shade;
    this.maxLife[k] = this.life[k] = p.life * (0.7 + Math.random() * 0.5);
    this.size[k] = p.size * 0.5;
    this.grow[k] = p.size * 1.6;
    this.a0[k] = p.alpha * Math.min(1, strength);
  }

  /** Chispas del derrape tipo kart (color según la carga del turbo). */
  spark(x: number, y: number, z: number, vx: number, vz: number, color: string) {
    const k = this.next;
    this.next = (this.next + 1) % MAX;
    this.pos[k * 3] = x + (Math.random() - 0.5) * 0.3;
    this.pos[k * 3 + 1] = y + 0.15;
    this.pos[k * 3 + 2] = z + (Math.random() - 0.5) * 0.3;
    this.vel[k * 3] = vx * 0.6 + (Math.random() - 0.5) * 3;
    this.vel[k * 3 + 1] = 1 + Math.random() * 2;
    this.vel[k * 3 + 2] = vz * 0.6 + (Math.random() - 0.5) * 3;
    this.tmp.set(color);
    this.col[k * 3] = this.tmp.r; this.col[k * 3 + 1] = this.tmp.g; this.col[k * 3 + 2] = this.tmp.b;
    this.maxLife[k] = this.life[k] = 0.25 + Math.random() * 0.2;
    this.size[k] = 0.35;
    this.grow[k] = -0.2;
    this.a0[k] = 1;
  }

  update(dt: number) {
    for (let k = 0; k < MAX; k++) {
      if (this.life[k] <= 0) { this.alpha[k] = 0; continue; }
      this.life[k] -= dt;
      const t = 1 - this.life[k] / this.maxLife[k];
      this.pos[k * 3] += this.vel[k * 3] * dt;
      this.pos[k * 3 + 1] += this.vel[k * 3 + 1] * dt;
      this.pos[k * 3 + 2] += this.vel[k * 3 + 2] * dt;
      this.vel[k * 3] *= 1 - dt * 1.5;
      this.vel[k * 3 + 2] *= 1 - dt * 1.5;
      this.size[k] += this.grow[k] * dt / this.maxLife[k];
      this.alpha[k] = this.a0[k] * (t < 0.1 ? t / 0.1 : 1 - (t - 0.1) / 0.9);
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true;
    g.attributes.size.needsUpdate = true;
    g.attributes.alpha.needsUpdate = true;
    g.attributes.color.needsUpdate = true;
  }

  dispose() { this.points.geometry.dispose(); (this.points.material as THREE.Material).dispose(); this.points.removeFromParent(); }
}

const SKID_MAX = 7000;
const SKID_COLOR: Record<Surface, [number, number, number, number]> = {
  asphalt: [0.05, 0.05, 0.06, 0.55], wet: [0.03, 0.03, 0.04, 0.3], cobble: [0.08, 0.07, 0.07, 0.35],
  dirt: [0.28, 0.2, 0.13, 0.45], gravel: [0.35, 0.32, 0.28, 0.4], sand: [0.55, 0.45, 0.3, 0.45], grass: [0.2, 0.28, 0.12, 0.45],
};

/** Marcas de neumático: buffer circular de cuadriláteros. */
export class Skids {
  readonly mesh: THREE.Mesh;
  private pos = new Float32Array(SKID_MAX * 4 * 3);
  private col = new Float32Array(SKID_MAX * 4 * 4);
  private next = 0;
  private last = new Map<number, { x: number; y: number; z: number; lx: number; lz: number }>();

  constructor(scene: THREE.Scene) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 4));
    const idx = new Uint32Array(SKID_MAX * 6);
    for (let q = 0; q < SKID_MAX; q++) {
      idx.set([q * 4, q * 4 + 2, q * 4 + 1, q * 4 + 1, q * 4 + 2, q * 4 + 3], q * 6);
    }
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    scene.add(this.mesh);
  }

  /** id = auto*4 + rueda. Si no hay marca, cortá el trazo con `lift`. */
  add(id: number, x: number, y: number, z: number, dirX: number, dirZ: number, surface: Surface, strength: number) {
    const w = 0.13;
    const lx = -dirZ * w, lz = dirX * w;
    const prev = this.last.get(id);
    this.last.set(id, { x, y, z, lx, lz });
    if (!prev) return;
    if ((prev.x - x) ** 2 + (prev.z - z) ** 2 > 9) return; // salto (reinicio)
    const q = this.next;
    this.next = (this.next + 1) % SKID_MAX;
    const yo = 0.025;
    const p = [prev.x + prev.lx, prev.y + yo, prev.z + prev.lz, prev.x - prev.lx, prev.y + yo, prev.z - prev.lz,
      x + lx, y + yo, z + lz, x - lx, y + yo, z - lz];
    this.pos.set(p, q * 12);
    const c = SKID_COLOR[surface];
    const a = c[3] * Math.min(1, strength);
    for (let v = 0; v < 4; v++) this.col.set([c[0], c[1], c[2], a], q * 16 + v * 4);
    const g = this.mesh.geometry;
    (g.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }
  lift(id: number) { this.last.delete(id); }
  dispose() { this.mesh.geometry.dispose(); (this.mesh.material as THREE.Material).dispose(); this.mesh.removeFromParent(); }
}
