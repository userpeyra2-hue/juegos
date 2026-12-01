// IA del modo tándem (sigue la línea ideal derrapando) y fantasma de tu mejor vuelta.
import type { Track } from '../track/track.ts';
import { GHOST_HZ, type Ghost } from '../save.ts';

export interface Pose { x: number; y: number; z: number; heading: number; slip: number; speed: number }

/** Líder del tándem: se mueve sobre la línea ideal con un ángulo de derrape según la curva. */
export class LeaderAI {
  s: number; // posición en muestras (puede pasar de n: vueltas)
  v = 0;
  drift = 0;
  started = false;
  private track: Track;
  readonly pace: number;

  constructor(track: Track, startSample: number, pace = 0.8) {
    this.track = track;
    this.s = startSample;
    this.pace = pace;
  }

  get lap() { return Math.floor(this.s / this.track.n); }

  step(dt: number) {
    if (!this.started) return;
    const t = this.track, n = t.n;
    const i = ((Math.floor(this.s) % n) + n) % n;
    // mirar un poco adelante para frenar a tiempo
    let target = Infinity;
    for (let k = 0; k < 30; k += 5) target = Math.min(target, t.lineSpeed[(i + k) % n]);
    target *= this.pace;
    const acc = target > this.v ? 4 : -7;
    this.v += Math.max(-7 * dt, Math.min(4 * dt, (target - this.v))) * (acc > 0 ? 1 : 1);
    this.v = Math.max(0, this.v);
    this.s += this.v * dt; // 1 muestra = 1 m
    // ángulo de derrape según la aceleración lateral
    const k = t.curv[i];
    const aLat = this.v * this.v * k;
    const want = Math.abs(aLat) > 2.2 && this.v > 9 ? Math.sign(k) * Math.min(0.68, (Math.abs(aLat) / 9.81) * 0.9) : 0;
    this.drift += (want - this.drift) * Math.min(1, dt * 2.2);
  }

  pose(): Pose {
    const t = this.track, n = t.n;
    const f = this.s - Math.floor(this.s);
    const i = ((Math.floor(this.s) % n) + n) % n, j = (i + 1) % n;
    const off = t.lineOff[i] + (t.lineOff[j] - t.lineOff[i]) * f;
    const a = t.point(i, off), b = t.point(j, t.lineOff[j]);
    const x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f, y = a.y + (b.y - a.y) * f;
    const heading = Math.atan2(b.x - a.x, b.z - a.z) + this.drift;
    return { x, y, z, heading, slip: -this.drift, speed: this.v };
  }
}

/** Graba poses a 20 Hz. */
export class GhostRecorder {
  frames: number[] = [];
  private acc = 0;
  add(dt: number, p: { x: number; y: number; z: number; heading: number }) {
    this.acc += dt;
    while (this.acc >= 1 / GHOST_HZ) {
      this.acc -= 1 / GHOST_HZ;
      this.frames.push(p.x, p.y, p.z, p.heading);
    }
  }
  reset() { this.frames = []; this.acc = 0; }
}

/** Reproduce un fantasma en el tiempo t (s desde el inicio de la vuelta). */
export function ghostPose(g: Ghost, t: number): Pose | null {
  const f = t * GHOST_HZ;
  const i = Math.floor(f);
  const count = g.frames.length / 4;
  if (i < 0 || i >= count - 1) return null;
  const k = f - i, a = i * 4, b = a + 4, fr = g.frames;
  let dh = fr[b + 3] - fr[a + 3];
  while (dh > Math.PI) dh -= 2 * Math.PI;
  while (dh < -Math.PI) dh += 2 * Math.PI;
  return {
    x: fr[a] + (fr[b] - fr[a]) * k, y: fr[a + 1] + (fr[b + 1] - fr[a + 1]) * k, z: fr[a + 2] + (fr[b + 2] - fr[a + 2]) * k,
    heading: fr[a + 3] + dh * k, slip: 0, speed: 0,
  };
}
