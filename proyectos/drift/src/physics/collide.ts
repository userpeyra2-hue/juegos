// Choques entre autos. La hitbox de cada auto son 3 círculos a lo largo de la carrocería
// (cubren el largo y el ancho); el choque usa un impulso con la masa y la inercia de cada uno,
// así que los autos se empujan, rebotan y giran según dónde se tocan.
import type { CarState, VehicleParams } from './vehicle.ts';

export interface Body { s: CarState; p: VehicleParams }

export function hitCircles(s: { x: number; z: number; heading: number }, p: VehicleParams): [number, number, number][] {
  const r = p.width / 2 + 0.02;
  const reach = Math.max(0, p.length / 2 - r);
  const sh = Math.sin(s.heading), ch = Math.cos(s.heading);
  return [-reach, 0, reach].map(o => [s.x + sh * o, s.z + ch * o, r]);
}

export function collideCars(cars: Body[]) {
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
    const A = cars[i], B = cars[j];
    const a = A.s, b = B.s;
    if (Math.abs(a.x - b.x) > 8 || Math.abs(a.z - b.z) > 8 || Math.abs(a.y - b.y) > 2) continue;
    // el par de círculos más metido
    let best: { nx: number; nz: number; pen: number; px: number; pz: number } | null = null;
    for (const [ax, az, ar] of hitCircles(a, A.p)) for (const [bx, bz, br] of hitCircles(b, B.p)) {
      const dx = bx - ax, dz = bz - az, d = Math.hypot(dx, dz);
      const pen = ar + br - d;
      if (pen <= 0 || d < 1e-4) continue;
      if (!best || pen > best.pen) best = { nx: dx / d, nz: dz / d, pen, px: ax + (dx / d) * ar, pz: az + (dz / d) * ar };
    }
    if (!best) continue;
    const { nx, nz, pen, px, pz } = best;
    const ma = A.p.mass, mb = B.p.mass;
    // separar según la masa
    const fa = mb / (ma + mb), fb = ma / (ma + mb);
    a.x -= nx * pen * fa; a.z -= nz * pen * fa;
    b.x += nx * pen * fb; b.z += nz * pen * fb;
    // velocidad relativa en el punto de contacto (incluye el giro)
    const rax = px - a.x, raz = pz - a.z, rbx = px - b.x, rbz = pz - b.z;
    const vax = a.vx + a.yawRate * raz, vaz = a.vz - a.yawRate * rax;
    const vbx = b.vx + b.yawRate * rbz, vbz = b.vz - b.yawRate * rbx;
    const rv = (vbx - vax) * nx + (vbz - vaz) * nz;
    if (rv >= 0) continue;
    const ca = raz * nx - rax * nz, cb = rbz * nx - rbx * nz; // brazo de palanca (r⊥ · n)
    const e = 0.3;
    const jimp = (-(1 + e) * rv) / (1 / ma + 1 / mb + (ca * ca) / A.p.iz + (cb * cb) / B.p.iz);
    a.vx -= (jimp * nx) / ma; a.vz -= (jimp * nz) / ma;
    b.vx += (jimp * nx) / mb; b.vz += (jimp * nz) / mb;
    a.yawRate -= (jimp * ca) / A.p.iz;
    b.yawRate += (jimp * cb) / B.p.iz;
    const hit = -rv * 0.7;
    if (hit > 2) {
      a.wallHit = Math.max(a.wallHit, hit); b.wallHit = Math.max(b.wallHit, hit);
      // un golpe fuerte corta el derrape tipo kart
      if (hit > 5) { a.driftDir = 0; a.driftCharge = 0; b.driftDir = 0; b.driftCharge = 0; }
    }
  }
}
