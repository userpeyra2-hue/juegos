// Piezas sólidas sobre la calzada (obelisco, columnas, cabinas de peaje...). La forma física es
// la misma para la física, la IA y el dibujo, así que todos ven el mismo obstáculo.
import type { PropType, TrackProp } from '../types.ts';

export interface Obstacle {
  type: PropType;
  x: number; z: number;
  round: boolean;
  /** radio (si es redondo) o radio que lo envuelve (si es caja) */
  r: number;
  /** medio ancho en x y medio largo en z (cajas alineadas a los ejes) */
  hw: number; hd: number;
}

export const PROP_SHAPES: Record<PropType, { round: boolean; r?: number; hw?: number; hd?: number }> = {
  obelisco: { round: true, r: 5.5 },
  casas: { round: false, hw: 3.2, hd: 3.2 },
  columna: { round: true, r: 0.9 },
  ruina: { round: true, r: 2.2 },
  fuente: { round: true, r: 4.5 },
  cabina: { round: false, hw: 1.3, hd: 3.6 },
  pilon: { round: false, hw: 2.2, hd: 3.2 },
  macetero: { round: true, r: 3.2 },
  torre: { round: false, hw: 5, hd: 5 },
  observatorio: { round: false, hw: 9, hd: 6 },
};

export function makeObstacles(props: TrackProp[] | undefined): Obstacle[] {
  return (props ?? []).map(p => {
    const s = PROP_SHAPES[p.type];
    const hw = s.round ? s.r! : s.hw!, hd = s.round ? s.r! : s.hd!;
    return { type: p.type, x: p.x, z: p.z, round: s.round, r: s.round ? s.r! : Math.hypot(hw, hd), hw, hd };
  });
}

/** Penetración de un círculo en un obstáculo: normal (del obstáculo hacia el círculo) y cuánto se mete. */
export function circleVsObstacle(cx: number, cz: number, cr: number, o: Obstacle): { nx: number; nz: number; pen: number } | null {
  const dx = cx - o.x, dz = cz - o.z;
  if (o.round) {
    const d = Math.hypot(dx, dz);
    const pen = cr + o.r - d;
    if (pen <= 0) return null;
    return d < 1e-6 ? { nx: 1, nz: 0, pen } : { nx: dx / d, nz: dz / d, pen };
  }
  const qx = Math.max(-o.hw, Math.min(o.hw, dx)), qz = Math.max(-o.hd, Math.min(o.hd, dz));
  const ex = dx - qx, ez = dz - qz;
  const d = Math.hypot(ex, ez);
  if (d > 1e-6) {
    const pen = cr - d;
    return pen > 0 ? { nx: ex / d, nz: ez / d, pen } : null;
  }
  // el centro quedó adentro de la caja: sacarlo por el lado más cercano
  const px = o.hw - Math.abs(dx), pz = o.hd - Math.abs(dz);
  return px < pz ? { nx: Math.sign(dx) || 1, nz: 0, pen: px + cr } : { nx: 0, nz: Math.sign(dz) || 1, pen: pz + cr };
}
