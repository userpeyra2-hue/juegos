// Puntaje de drift: ángulo × velocidad × duración, combo por encadenar derrapes,
// bonus por pasar cerca del muro y por las zonas de clipping. Si chocás, perdés el combo.
import type { ClipPoint, DriftZone, Track } from '../track/track.ts';

export interface ScoreEvent { text: string; kind: 'good' | 'bad' | 'info'; points?: number }

export interface ScoreInput {
  speed: number; // m/s
  slip: number; // rad
  grounded: boolean;
  wallGap: number;
  wallHit: number;
  x: number; z: number;
  trackI: number;
  /** distancia al auto líder en tándem (m, + = detrás), o null */
  tandemGap: number | null;
}

const DEG = 180 / Math.PI;
const CHAIN_WINDOW = 1.6; // s sin derrapar antes de cobrar el combo

export class DriftScore {
  total = 0;
  chain = 0; // puntos del combo en curso (sin multiplicar)
  combo = 1;
  current = 0; // puntos del derrape actual
  drifting = false;
  driftTime = 0;
  idle = 0;
  bestDrift = 0;
  bestCombo = 1;
  maxAngle = 0;
  totalDriftTime = 0;
  clipsHit = 0;
  zoneScores = new Map<number, number>();
  tandemPoints = 0;
  events: ScoreEvent[] = [];
  nearWall = false;
  inZone: DriftZone | null = null;
  private clipCooldown = new Set<number>();
  private track: Track;
  private hitCooldown = 0;

  constructor(track: Track) {
    this.track = track;
  }

  /** Multiplicador que se ve en el HUD. */
  get multiplier() { return this.combo; }
  /** Lo que se cobraría ahora si terminara el combo. */
  get pending() { return Math.round(this.chain * this.combo); }

  update(dt: number, s: ScoreInput) {
    if (this.hitCooldown > 0) this.hitCooldown -= dt;
    const angle = Math.abs(s.slip) * DEG;
    const kmh = s.speed * 3.6;
    const isDrift = s.grounded && angle > 12 && angle < 110 && kmh > 28;
    this.inZone = this.track.zoneAt(s.trackI);

    // choque: se pierde el combo
    if (s.wallHit > 2.5 && this.hitCooldown <= 0) {
      this.hitCooldown = 1;
      if (this.chain > 0) this.events.push({ text: '¡Choque! Combo perdido', kind: 'bad', points: -Math.round(this.chain * this.combo) });
      this.chain = 0; this.current = 0; this.combo = 1; this.drifting = false; this.driftTime = 0;
      return;
    }

    if (isDrift) {
      if (!this.drifting) {
        this.drifting = true;
        this.driftTime = 0;
        this.current = 0;
        if (this.chain > 0) {
          this.combo = Math.min(5, this.combo + 0.5);
          this.bestCombo = Math.max(this.bestCombo, this.combo);
        }
      }
      this.idle = 0;
      this.driftTime += dt;
      this.totalDriftTime += dt;
      this.maxAngle = Math.max(this.maxAngle, angle);
      const angleF = Math.min(angle, 65) / 30;
      const speedF = kmh / 60;
      const durF = 1 + Math.min(this.driftTime, 6) * 0.25;
      let mul = 1;
      this.nearWall = s.wallGap < 1.6;
      if (this.nearWall) mul *= 1 + (1.6 - Math.max(0, s.wallGap)) / 1.6;
      if (this.inZone) mul *= 1.5;
      if (s.tandemGap !== null && s.tandemGap > 2 && s.tandemGap < 16) {
        const tm = 1 + (16 - s.tandemGap) / 10;
        mul *= tm;
        this.tandemPoints += 100 * angleF * speedF * tm * dt;
      }
      const pts = 100 * angleF * speedF * durF * mul * dt;
      this.current += pts;
      this.chain += pts;
      if (this.inZone) this.zoneScores.set(this.inZone.id, (this.zoneScores.get(this.inZone.id) ?? 0) + pts * this.combo);
      // zonas de clipping
      for (const c of this.track.clips) {
        if (this.clipCooldown.has(c.i)) continue;
        if ((c.x - s.x) ** 2 + (c.z - s.z) ** 2 < 4.2 * 4.2) {
          const bonus = Math.round(250 * Math.max(1, speedF));
          this.chain += bonus;
          this.clipsHit++;
          this.clipCooldown.add(c.i);
          this.events.push({ text: '¡CLIP!', kind: 'good', points: bonus });
        }
      }
    } else {
      this.nearWall = false;
      if (this.drifting) {
        this.drifting = false;
        this.bestDrift = Math.max(this.bestDrift, this.current);
      }
      if (this.chain > 0) {
        this.idle += dt;
        if (this.idle > CHAIN_WINDOW) this.bank();
      }
    }
    // los clips se rearman cuando te alejás
    for (const i of this.clipCooldown) {
      const c = this.track.clips.find(k => k.i === i) as ClipPoint;
      if ((c.x - s.x) ** 2 + (c.z - s.z) ** 2 > 60 * 60) this.clipCooldown.delete(i);
    }
  }

  /** Cobra el combo en curso. */
  bank() {
    if (this.chain <= 0) return;
    const pts = Math.round(this.chain * this.combo);
    this.total += pts;
    if (pts > 300) this.events.push({ text: this.combo > 1 ? `Combo x${this.combo.toFixed(1)}` : 'Derrape', kind: 'good', points: pts });
    this.chain = 0;
    this.combo = 1;
    this.idle = 0;
  }
}

export type Grade = 'S' | 'A' | 'B' | 'C';

/** Nota por puntos según el largo recorrido. */
export function driftGrade(points: number, meters: number): Grade {
  const perM = points / Math.max(1, meters);
  return perM >= 16 ? 'S' : perM >= 9 ? 'A' : perM >= 4.5 ? 'B' : 'C';
}

/** Nota por tiempo comparado con el de la línea ideal. */
export function timeGrade(time: number, reference: number): Grade {
  const r = time / reference;
  return r <= 1.08 ? 'S' : r <= 1.2 ? 'A' : r <= 1.38 ? 'B' : 'C';
}

/** Tiempo de una vuelta siguiendo la línea ideal (referencia para las notas). */
export function referenceLap(track: Track) {
  let t = 0;
  for (let i = 0; i < track.n; i++) t += 1 / Math.max(5, track.lineSpeed[i]);
  return t;
}

export const GRADE_COLORS: Record<Grade, string> = { S: '#ffd84d', A: '#5dff8a', B: '#4dc3ff', C: '#b9c0cf' };
