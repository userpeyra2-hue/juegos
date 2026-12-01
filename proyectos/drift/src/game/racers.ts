// Pilotos de la IA para las carreras: manejan un auto con la misma física que el jugador
// (siguen la línea de carrera, frenan antes de las curvas, esquivan al que tienen adelante
// y se reacomodan si quedan trabados).
import type { Track } from '../track/track.ts';
import { NO_CONTROLS, type CarState, type Controls } from '../physics/vehicle.ts';
import { CARS, PARTS } from '../data/index.ts';
import { newOwnedCar } from '../car/stats.ts';
import type { OwnedCar } from '../types.ts';

export const RIVAL_NAMES = [
  'Vera Montes', 'Kenji Arata', 'Lola Ferraz', 'Tomás Quiroga', 'Ade Okafor', 'Mia Lindqvist', 'Rocco Bellini',
  'Sana Haddad', 'Jules Moreau', 'Diego Salas', 'Nia Mensah', 'Ivo Kral', 'Paz Cardozo', 'Theo Brandt',
];
const PAINTS = ['#e8204a', '#1f8bff', '#ffb000', '#2ecc71', '#9b59ff', '#ff6a00', '#00c2c7', '#f4f4f4', '#222428', '#ff4fa3', '#c9a227', '#3d5afe'];

export interface Rival { name: string; car: OwnedCar; skill: number }

/** Arma un grupo de rivales con autos y pinturas distintas. `level` 0..1 sube la dificultad. */
export function makeRivals(count: number, level: number): Rival[] {
  const names = [...RIVAL_NAMES].sort(() => Math.random() - 0.5);
  const pool = CARS.filter(c => c.id !== 'fulgore' || level > 0.6);
  const out: Rival[] = [];
  for (let i = 0; i < count; i++) {
    const def = pool[(i + Math.floor(Math.random() * pool.length)) % pool.length];
    const car = newOwnedCar(def.id);
    const v = car.visual;
    v.color1 = PAINTS[(i * 5 + Math.floor(Math.random() * 3)) % PAINTS.length];
    v.color2 = PAINTS[(i * 7 + 3) % PAINTS.length];
    v.finish = (['gloss', 'metallic', 'pearl', 'matte'] as const)[i % 4];
    v.spoiler = Math.floor(Math.random() * PARTS.spoiler.length);
    v.wheel = Math.floor(Math.random() * PARTS.wheels.length);
    v.frontBumper = Math.floor(Math.random() * 3);
    v.decals = [{ shape: 'Número', color: v.color2, x: 0.5, y: 0.5, scale: 0.45, rot: 0, zone: 'side', text: String(i + 2) }];
    // mejoras según la dificultad
    const up = Math.round(level * 3);
    for (const k of Object.keys(car.upgrades) as (keyof typeof car.upgrades)[]) car.upgrades[k] = Math.max(0, up - (i % 2));
    car.tires = 'drift';
    // habilidad: los primeros de la lista son un poco mejores
    const skill = 0.9 + level * 0.07 - i * 0.008 + (Math.random() - 0.5) * 0.02;
    out.push({ name: names[i % names.length], car, skill });
  }
  return out;
}

export class AIDriver {
  skill: number;
  lane = 0;
  private stuck = 0;
  private backing = 0;
  private wrong = 0;
  /** true cuando hay que reubicar el auto en la pista (quedó trabado o al revés). */
  needsReset = false;
  /** Ajuste de ritmo según la distancia con el jugador (lo pone la carrera). */
  pace = 1;

  constructor(skill: number) { this.skill = skill; }

  drive(s: CarState, t: Track, others: CarState[], dt: number): Controls {
    const n = t.n, i = s.hint;
    const v = s.speed;
    const sinH = Math.sin(s.heading), cosH = Math.cos(s.heading);
    // ---- esquivar al que va adelante ----
    let want = 0;
    for (const o of others) {
      if (o === s) continue;
      const dx = o.x - s.x, dz = o.z - s.z;
      const fwd = dx * sinH + dz * cosH, lat = dx * cosH - dz * sinH; // lat + = a la izquierda
      if (fwd > 0 && fwd < 10 + v * 0.4 && Math.abs(lat) < 2.6) {
        const closing = v - (o.vx * sinH + o.vz * cosH);
        if (closing > -1) want = lat > 0 ? -2.8 : 2.8;
      }
    }
    this.lane += (want - this.lane) * Math.min(1, dt * 1.6);
    // ---- dirección: apuntar a un punto de la línea de carrera más adelante ----
    const look = Math.round(6 + v * 0.5);
    const j = (i + look) % n;
    const lim = Math.max(0, t.half[j] - 1.5);
    const off = Math.max(-lim, Math.min(lim, t.lineOff[j] + this.lane));
    const p = t.point(j, off);
    const dx = p.x - s.x, dz = p.z - s.z;
    const ang = Math.atan2(dx * cosH - dz * sinH, dx * sinH + dz * cosH); // + = el punto está a la izquierda
    let steer = Math.max(-1, Math.min(1, -ang * 2.4 + s.yawRate * 0.08));
    // ---- velocidad: la más baja de la línea en lo que viene ----
    let target = 99;
    for (let k = 0; k <= look + 25; k += 3) target = Math.min(target, t.lineSpeed[(i + k) % n]);
    target *= 1.26 * this.skill * this.pace;
    let throttle = v < target ? 1 : v < target + 1.5 ? 0.35 : 0;
    let brake = v > target + 2 ? Math.min(1, 0.3 + (v - target) / 8) : 0;
    // ---- trabado o al revés: retroceder y, si no alcanza, reubicar ----
    const along = s.vx * t.tx[i] + s.vz * t.tz[i];
    const facing = sinH * t.tx[i] + cosH * t.tz[i];
    this.wrong = facing < -0.2 ? this.wrong + dt : 0;
    this.stuck = v < 1.5 ? this.stuck + dt : Math.max(0, this.stuck - dt * 2);
    if (this.stuck > 1.2 && this.backing <= 0) this.backing = 1.1;
    if (this.backing > 0) {
      this.backing -= dt;
      throttle = 0; brake = 1; steer = -steer;
    }
    if (this.stuck > 4 || this.wrong > 2.5 || (along < -3 && this.wrong > 1)) { this.needsReset = true; this.stuck = 0; this.wrong = 0; this.backing = 0; }
    return { ...NO_CONTROLS, throttle, brake, steer };
  }

  started() { this.stuck = 0; }
}
