// Modelo low-poly de cada auto, armado por código a partir de su perfil lateral (data/cars.json)
// y de la estética elegida en el garage: pintura y acabado, piezas, llantas, altura, camber,
// vidrios polarizados, faros, neón y vinilos.
import * as THREE from 'three';
import type { CarDef, Decal, Visual } from '../types.ts';

export interface CarModel {
  group: THREE.Group; // en el centro de gravedad; adelante = +z
  body: THREE.Group; // carrocería (se inclina con el rolido y cabeceo)
  wheels: THREE.Group[]; // FL, FR, RL, RR (giran)
  steerPivots: THREE.Group[]; // pivotes de dirección de las delanteras
  brakeLights: THREE.MeshStandardMaterial;
  headLights: THREE.MeshStandardMaterial;
  underglow: THREE.Mesh | null;
  dispose: () => void;
}

const disposables: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = [];
const track = <T extends THREE.BufferGeometry | THREE.Material | THREE.Texture>(x: T): T => { disposables.push(x); return x; };

export function paintMaterial(color: string, finish: Visual['finish']): THREE.MeshPhysicalMaterial {
  const m = new THREE.MeshPhysicalMaterial({ color, flatShading: true });
  switch (finish) {
    case 'matte': m.roughness = 0.85; m.metalness = 0; break;
    case 'gloss': m.roughness = 0.32; m.metalness = 0.05; m.clearcoat = 1; m.clearcoatRoughness = 0.06; break;
    case 'metallic': m.roughness = 0.28; m.metalness = 0.75; m.clearcoat = 0.7; m.clearcoatRoughness = 0.1; break;
    case 'pearl': m.roughness = 0.25; m.metalness = 0.25; m.clearcoat = 1; m.clearcoatRoughness = 0.04; m.iridescence = 1; m.iridescenceIOR = 1.7; m.iridescenceThicknessRange = [180, 520]; m.sheen = 0.6; m.sheenColor = new THREE.Color('#ffffff'); break;
  }
  return m;
}

/** Altura (0..1) del borde superior del perfil en la posición fx (0 = trompa, 1 = cola). */
function topAt(profile: [number, number][], fx: number): number {
  let best = 0;
  for (let i = 0; i < profile.length; i++) {
    const a = profile[i], b = profile[(i + 1) % profile.length];
    const lo = Math.min(a[0], b[0]), hi = Math.max(a[0], b[0]);
    if (fx < lo || fx > hi || hi === lo) continue;
    const t = (fx - a[0]) / (b[0] - a[0]);
    best = Math.max(best, a[1] + (b[1] - a[1]) * t);
  }
  return best;
}

const decalCache = new Map<string, THREE.CanvasTexture>();
function decalTexture(shape: string, text = ''): THREE.CanvasTexture {
  const key = shape + '|' + text;
  const hit = decalCache.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fff';
  g.strokeStyle = '#fff';
  g.translate(128, 128);
  const star = (r1: number, r2: number, n: number) => {
    g.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 ? r2 : r1, a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath(); g.fill();
  };
  switch (shape) {
    case 'Franja': g.fillRect(-128, -26, 256, 52); break;
    case 'Doble franja': g.fillRect(-128, -50, 256, 30); g.fillRect(-128, 20, 256, 30); break;
    case 'Número': g.beginPath(); g.arc(0, 0, 110, 0, Math.PI * 2); g.fill(); g.globalCompositeOperation = 'destination-out';
      g.font = 'bold 150px Impact, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text || '7', 0, 8); break;
    case 'Estrella': star(120, 50, 5); break;
    case 'Círculo': g.lineWidth = 26; g.beginPath(); g.arc(0, 0, 100, 0, Math.PI * 2); g.stroke(); break;
    case 'Llamas':
      g.beginPath(); g.moveTo(-128, 60);
      for (let i = 0; i < 5; i++) { const x = -128 + i * 60; g.quadraticCurveTo(x + 20, -40 - i * 12, x + 45, -100 + i * 18); g.quadraticCurveTo(x + 40, 0, x + 60, 30); }
      g.lineTo(128, 60); g.closePath(); g.fill(); break;
    case 'Rayo': g.beginPath(); g.moveTo(30, -128); g.lineTo(-60, 10); g.lineTo(0, 10); g.lineTo(-30, 128); g.lineTo(60, -20); g.lineTo(0, -20); g.closePath(); g.fill(); break;
    case 'Chevrón': g.beginPath(); g.moveTo(-110, -90); g.lineTo(0, 0); g.lineTo(110, -90); g.lineTo(110, -30); g.lineTo(0, 60); g.lineTo(-110, -30); g.closePath(); g.fill(); break;
    case 'Triángulos': for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-120 + i * 62, 60); g.lineTo(-90 + i * 62, -60); g.lineTo(-60 + i * 62, 60); g.closePath(); g.fill(); } break;
    case 'Ola': g.lineWidth = 22; g.beginPath(); for (let x = -128; x <= 128; x += 4) g.lineTo(x, Math.sin(x / 26) * 45); g.stroke(); break;
    case 'Texto': default:
      g.font = 'bold 88px Impact, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText((text || 'DRIFT').slice(0, 10), 0, 0, 250); break;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  decalCache.set(key, tex);
  return tex;
}

function wheelModel(model: number, radius: number, rimRadius: number, width: number, rimMat: THREE.Material, tireMat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(track(new THREE.CylinderGeometry(radius, radius, width, 18, 1)), tireMat);
  tire.rotation.z = Math.PI / 2;
  g.add(tire);
  const face = new THREE.Group();
  face.position.x = width / 2 + 0.002;
  g.add(face);
  const disc = (r: number, depth: number, mat: THREE.Material, seg = 18) => {
    const m = new THREE.Mesh(track(new THREE.CylinderGeometry(r, r, depth, seg)), mat);
    m.rotation.z = Math.PI / 2;
    return m;
  };
  // barril de la llanta
  const barrel = disc(rimRadius, width * 1.02, rimMat);
  barrel.position.x = -width / 2;
  face.add(barrel);
  const dark = new THREE.MeshStandardMaterial({ color: '#15171c', roughness: 0.6 });
  track(dark);
  const hub = disc(rimRadius * 0.82, 0.02, dark);
  face.add(hub);
  const spoke = (n: number, w: number, len = rimRadius * 0.95, twist = 0) => {
    for (let i = 0; i < n; i++) {
      const s = new THREE.Mesh(track(new THREE.BoxGeometry(0.03, len, w)), rimMat);
      const a = (i / n) * Math.PI * 2;
      s.position.set(0.02, Math.cos(a) * len / 2, Math.sin(a) * len / 2);
      s.rotation.x = -a + twist;
      face.add(s);
    }
  };
  switch (model % 10) {
    case 0: spoke(5, rimRadius * 0.28); break;
    case 1: spoke(10, rimRadius * 0.08); spoke(10, rimRadius * 0.06, rimRadius * 0.95, 0.3); break;
    case 2: spoke(12, rimRadius * 0.12, rimRadius * 0.95, 0.45); break;
    case 3: { const d = disc(rimRadius * 0.95, 0.03, rimMat); d.position.x = -0.03; face.add(d); spoke(6, rimRadius * 0.1, rimRadius * 0.6); break; }
    case 4: spoke(6, rimRadius * 0.2); break;
    case 5: spoke(16, rimRadius * 0.05); break;
    case 6: spoke(3, rimRadius * 0.38); break;
    case 7: spoke(8, rimRadius * 0.14); break;
    case 8: { const d = disc(rimRadius * 0.92, 0.03, rimMat, 6); face.add(d); spoke(6, rimRadius * 0.06); break; }
    case 9: { const d = disc(rimRadius * 0.95, 0.04, rimMat, 24); face.add(d); break; }
  }
  const cap = disc(rimRadius * 0.16, 0.05, rimMat, 10);
  cap.position.x = 0.03;
  face.add(cap);
  return g;
}

export function buildCar(car: CarDef, v: Visual, opts: { lights?: boolean } = {}): CarModel {
  const b = car.body;
  const L = b.length, W = b.width, H = b.height;
  const R = car.wheelRadius;
  const clear = 0.12 + v.rideHeight * 0.06;
  const beltH = (H - clear) * 0.56;
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  // el auto se dibuja centrado en el CG (a adelante, b atrás)
  const a = car.wheelbase * (1 - car.weightFront), bb = car.wheelbase * car.weightFront;
  const zMid = (a - bb) / 2;
  const zOf = (fx: number) => zMid + L / 2 - fx * L;

  const paint = track(paintMaterial(v.color1, v.finish));
  const paint2 = track(paintMaterial(v.color2, v.finish === 'pearl' ? 'gloss' : v.finish));
  const black = track(new THREE.MeshStandardMaterial({ color: '#141519', roughness: 0.7, flatShading: true }));
  const carbon = track(new THREE.MeshStandardMaterial({ color: '#23252b', roughness: 0.35, metalness: 0.4, flatShading: true }));
  const glass = track(new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#9fb6c9').lerp(new THREE.Color('#05070a'), v.tint), roughness: 0.05, metalness: 0.3,
    transparent: true, opacity: 0.55 + v.tint * 0.4, flatShading: true,
  }));
  const headLights = track(new THREE.MeshStandardMaterial({ color: v.headlight, emissive: v.headlight, emissiveIntensity: opts.lights ? 2.5 : 0.6 }));
  const brakeLights = track(new THREE.MeshStandardMaterial({ color: '#ff2030', emissive: '#ff1020', emissiveIntensity: 0.6 }));

  // ---- carrocería inferior: perfil extruido a lo ancho ----
  const shape = new THREE.Shape();
  b.profile.forEach(([fx, fy], i) => {
    const x = zOf(fx), y = clear + fy * beltH;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  });
  const lower = track(new THREE.ExtrudeGeometry(shape, { depth: W, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 1, steps: 1 }));
  lower.rotateY(-Math.PI / 2);
  lower.translate(W / 2, 0, 0);
  const lowerMesh = new THREE.Mesh(lower, paint);
  body.add(lowerMesh);

  // ---- habitáculo (vidrios) y techo ----
  const [c0, c1, c2, c3] = b.cabin;
  const cw = W * b.cabinWidth;
  const roofY = clear + (H - clear);
  const topF = (fx: number) => clear + topAt(b.profile, fx) * beltH;
  const cab = new THREE.Shape();
  cab.moveTo(zOf(c0), topF(c0) - 0.02);
  cab.lineTo(zOf(c1), roofY - 0.04);
  cab.lineTo(zOf(c2), roofY - 0.04);
  cab.lineTo(zOf(c3), topF(c3) - 0.02);
  const cabG = track(new THREE.ExtrudeGeometry(cab, { depth: cw, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 1 }));
  cabG.rotateY(-Math.PI / 2);
  cabG.translate(cw / 2, 0, 0);
  body.add(new THREE.Mesh(cabG, glass));
  // techo y parantes
  const roof = new THREE.Mesh(track(new THREE.BoxGeometry(cw * 0.98, 0.06, (c2 - c1) * L + 0.1)), v.color2 === v.color1 ? paint : paint);
  roof.position.set(0, roofY, zOf((c1 + c2) / 2));
  body.add(roof);
  const pillar = (fxa: number, fxb: number, ya: number, yb: number, side: number) => {
    const za = zOf(fxa), zb = zOf(fxb);
    const len = Math.hypot(za - zb, ya - yb);
    const m = new THREE.Mesh(track(new THREE.BoxGeometry(0.07, len, 0.09)), paint);
    m.position.set(side * cw / 2, (ya + yb) / 2, (za + zb) / 2);
    m.rotation.x = Math.atan2(zb - za, yb - ya);
    body.add(m);
  };
  for (const s of [1, -1]) {
    pillar(c0, c1, topF(c0), roofY, s);
    pillar(c3, c2, topF(c3), roofY, s);
    if (b.doors === 4) pillar((c1 + c2) / 2, (c1 + c2) / 2 + 0.001, topF((c1 + c2) / 2), roofY, s);
  }
  // caja de pickup
  if (b.bed) {
    const bed = new THREE.Mesh(track(new THREE.BoxGeometry(W * 0.86, 0.05, (1 - c3) * L - 0.25)), black);
    bed.position.set(0, clear + beltH * 0.98, zOf((c3 + 1) / 2) + 0.05);
    body.add(bed);
  }
  // franja de color secundario abajo
  const trim = new THREE.Mesh(track(new THREE.BoxGeometry(W + 0.02, 0.1, L * 0.62)), paint2);
  trim.position.set(0, clear + 0.06, zMid);
  body.add(trim);

  // ---- luces ----
  for (const s of [1, -1]) {
    const hl = new THREE.Mesh(track(new THREE.BoxGeometry(W * 0.22, 0.07, 0.05)), headLights);
    hl.position.set(s * W * 0.3, topF(0.02) - 0.08, zOf(0) + 0.04);
    body.add(hl);
    const tl = new THREE.Mesh(track(new THREE.BoxGeometry(W * 0.24, 0.08, 0.05)), brakeLights);
    tl.position.set(s * W * 0.3, topF(0.98) - 0.1, zOf(1) - 0.05);
    body.add(tl);
  }
  // espejos
  for (const s of [1, -1]) {
    const mir = new THREE.Mesh(track(new THREE.BoxGeometry(0.16, 0.09, 0.12)), paint2);
    mir.position.set(s * (cw / 2 + 0.1), topF(c0) + 0.12, zOf(c0) - 0.25);
    body.add(mir);
  }

  // ---- piezas ----
  const noseZ = zOf(0), tailZ = zOf(1);
  if (v.frontBumper === 1) {
    const lip = new THREE.Mesh(track(new THREE.BoxGeometry(W * 0.96, 0.04, 0.22)), carbon);
    lip.position.set(0, clear - 0.01, noseZ - 0.02);
    body.add(lip);
  } else if (v.frontBumper === 2) {
    const sp = new THREE.Mesh(track(new THREE.BoxGeometry(W * 1.02, 0.12, 0.3)), paint2);
    sp.position.set(0, clear + 0.02, noseZ - 0.02);
    body.add(sp);
    for (const s of [1, -1]) {
      const can = new THREE.Mesh(track(new THREE.BoxGeometry(0.2, 0.03, 0.18)), carbon);
      can.position.set(s * W * 0.5, clear + 0.18, noseZ - 0.08);
      can.rotation.z = s * 0.25;
      body.add(can);
    }
  }
  if (v.rearBumper === 1) {
    for (let i = -2; i <= 2; i++) {
      const fin = new THREE.Mesh(track(new THREE.BoxGeometry(0.02, 0.12, 0.3)), carbon);
      fin.position.set(i * W * 0.15, clear + 0.02, tailZ + 0.05);
      body.add(fin);
    }
    const plate = new THREE.Mesh(track(new THREE.BoxGeometry(W * 0.8, 0.03, 0.32)), carbon);
    plate.position.set(0, clear - 0.03, tailZ + 0.05);
    body.add(plate);
  } else if (v.rearBumper === 2) {
    const rb = new THREE.Mesh(track(new THREE.BoxGeometry(W * 1.0, 0.16, 0.18)), black);
    rb.position.set(0, clear + 0.06, tailZ - 0.02);
    body.add(rb);
  }
  if (v.skirts > 0) {
    for (const s of [1, -1]) {
      const sk = new THREE.Mesh(track(new THREE.BoxGeometry(v.skirts === 2 ? 0.12 : 0.06, 0.1, car.wheelbase * 0.72)), v.skirts === 2 ? paint2 : paint);
      sk.position.set(s * (W / 2 + 0.03), clear + 0.02, zMid);
      body.add(sk);
    }
  }
  if (v.hood === 1) {
    for (const s of [1, -1]) {
      const vent = new THREE.Mesh(track(new THREE.BoxGeometry(W * 0.18, 0.04, L * 0.1)), black);
      vent.position.set(s * W * 0.17, topF(c0 * 0.5) + 0.02, zOf(c0 * 0.5));
      vent.rotation.x = 0.08;
      body.add(vent);
    }
  } else if (v.hood === 2) {
    const len = c0 * L * 0.9;
    const hood = new THREE.Mesh(track(new THREE.BoxGeometry(W * 0.84, 0.025, len)), carbon);
    hood.position.set(0, topF(c0 * 0.5) + 0.015, zOf(c0 * 0.5));
    hood.rotation.x = Math.atan2(topF(c0 * 0.9) - topF(c0 * 0.1), len) * 1;
    body.add(hood);
  }
  if (v.spoiler > 0) {
    const ty = topF(0.97);
    const z = tailZ + 0.18;
    if (v.spoiler === 1) {
      const duck = new THREE.Mesh(track(new THREE.BoxGeometry(W * 0.9, 0.06, 0.22)), paint);
      duck.position.set(0, ty + 0.03, tailZ + 0.12);
      duck.rotation.x = 0.35;
      body.add(duck);
    } else {
      const height = v.spoiler === 2 ? 0.22 : v.spoiler === 3 ? 0.3 : 0.5;
      const wing = new THREE.Mesh(track(new THREE.BoxGeometry(W * (v.spoiler === 4 ? 1.0 : 0.95), 0.035, 0.32)), v.spoiler === 2 ? paint2 : carbon);
      wing.position.set(0, ty + height, z);
      wing.rotation.x = -0.12;
      body.add(wing);
      for (const s of [1, -1]) {
        const ep = new THREE.Mesh(track(new THREE.BoxGeometry(0.02, 0.18, 0.36)), carbon);
        ep.position.set(s * W * 0.48, ty + height, z);
        body.add(ep);
        const st = new THREE.Mesh(track(new THREE.BoxGeometry(0.03, height, 0.08)), black);
        st.position.set(s * W * 0.3, ty + height / 2 + (v.spoiler === 3 ? 0.1 : 0), z + (v.spoiler === 3 ? -0.08 : 0));
        if (v.spoiler === 3) st.rotation.x = 0.5;
        body.add(st);
      }
    }
  }

  // ---- vinilos ----
  for (const d of v.decals) addDecal(body, d, { L, W, clear, beltH, zOf, topF, cabin: b.cabin, cw, roofY });

  // ---- ruedas ----
  const rimMat = track(new THREE.MeshStandardMaterial({ color: v.wheelColor, roughness: 0.3, metalness: 0.8, flatShading: true }));
  const tireMat = track(new THREE.MeshStandardMaterial({ color: '#16171b', roughness: 0.92, flatShading: true }));
  const rimR = Math.min(R * 0.86, (v.wheelSize * 0.0254) / 2);
  const wheels: THREE.Group[] = [];
  const steerPivots: THREE.Group[] = [];
  const wheelPos = [[car.track / 2, a], [-car.track / 2, a], [car.track / 2, -bb], [-car.track / 2, -bb]];
  wheelPos.forEach(([x, z], i) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, R, z);
    const left = x > 0;
    const camber = new THREE.Group();
    camber.rotation.z = (left ? -1 : 1) * (v.camber * Math.PI) / 180;
    pivot.add(camber);
    const w = wheelModel(v.wheel, R, rimR, 0.23, rimMat, tireMat);
    if (!left) w.rotation.y = Math.PI; // la cara de la llanta mira hacia afuera
    const spin = new THREE.Group();
    spin.add(w);
    camber.add(spin);
    group.add(pivot);
    wheels.push(spin);
    steerPivots.push(i < 2 ? pivot : new THREE.Group());
  });

  // ---- neón ----
  let underglow: THREE.Mesh | null = null;
  if (v.underglow) {
    const c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    const g = c.getContext('2d')!;
    const grd = g.createRadialGradient(32, 32, 4, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    const tex = track(new THREE.CanvasTexture(c));
    const mat = track(new THREE.MeshBasicMaterial({ color: v.underglow, map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.9 }));
    underglow = new THREE.Mesh(track(new THREE.PlaneGeometry(W * 2.2, L * 1.5)), mat);
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.set(0, 0.03, zMid);
    group.add(underglow);
    const strip = new THREE.Mesh(track(new THREE.BoxGeometry(W * 0.9, 0.02, L * 0.7)), track(new THREE.MeshBasicMaterial({ color: v.underglow })));
    strip.position.set(0, clear - 0.02, zMid);
    body.add(strip);
  }

  body.traverse(o => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; } });
  group.traverse(o => { if ((o as THREE.Mesh).isMesh && o !== underglow) o.castShadow = true; });

  const own = disposables.splice(0);
  return {
    group, body, wheels, steerPivots, brakeLights, headLights, underglow,
    dispose: () => { own.forEach(d => d.dispose()); group.removeFromParent(); },
  };
}

interface DecalCtx {
  L: number; W: number; clear: number; beltH: number; zOf: (fx: number) => number; topF: (fx: number) => number;
  cabin: [number, number, number, number]; cw: number; roofY: number;
}
function addDecal(body: THREE.Group, d: Decal, k: DecalCtx) {
  const tex = decalTexture(d.shape, d.text);
  const mat = track(new THREE.MeshStandardMaterial({ map: tex, color: d.color, transparent: true, alphaTest: 0.3, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false }));
  const size = 0.25 + d.scale * 1.1;
  const geo = track(new THREE.PlaneGeometry(size * (d.shape.includes('ranja') || d.shape === 'Texto' || d.shape === 'Llamas' || d.shape === 'Ola' ? 2.2 : 1), size));
  const rot = (d.rot * Math.PI) / 180;
  if (d.zone === 'side') {
    for (const s of [1, -1]) {
      const m = new THREE.Mesh(geo, mat);
      const fx = 0.08 + d.x * 0.84;
      m.position.set(s * (k.W / 2 + 0.065), k.clear + (0.15 + d.y * 0.7) * k.beltH, k.zOf(fx));
      m.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2;
      m.rotateZ(s > 0 ? rot : -rot);
      body.add(m);
    }
  } else if (d.zone === 'hood') {
    const fx = 0.04 + d.x * (k.cabin[0] - 0.08);
    const m = new THREE.Mesh(geo, mat);
    m.position.set((d.y - 0.5) * k.W * 0.7, k.topF(fx) + 0.065, k.zOf(fx));
    m.rotation.x = -Math.PI / 2;
    m.rotateZ(rot + Math.PI);
    m.scale.setScalar(0.6);
    body.add(m);
  } else {
    const fx = k.cabin[1] + d.x * (k.cabin[2] - k.cabin[1]);
    const m = new THREE.Mesh(geo, mat);
    m.position.set((d.y - 0.5) * k.cw * 0.7, k.roofY + 0.04, k.zOf(fx));
    m.rotation.x = -Math.PI / 2;
    m.rotateZ(rot + Math.PI);
    m.scale.setScalar(0.5);
    body.add(m);
  }
}
