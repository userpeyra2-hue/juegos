// Neumático: "Pacejka simplificado" con deslizamiento combinado.
// La fuerza sube con el deslizamiento, llega a un pico y después cae hasta `falloff`:
// esa caída (sobre todo atrás, con las ruedas patinando) es lo que permite sostener el derrape.

export interface TireShape { B: number; C: number }

/** Curva con pico 1 en x = 1 y que tiende a `falloff` cuando x crece. */
export function tireShape(falloff: number): TireShape {
  const f = Math.min(0.95, Math.max(0.3, falloff));
  const C = (Math.PI - Math.asin(f)) / (Math.PI / 2);
  const B = Math.tan(Math.PI / (2 * C));
  return { B, C };
}

/** Fuerza normalizada (0..1) para el deslizamiento combinado normalizado x >= 0. */
export function magic(shape: TireShape, x: number): number {
  return Math.sin(shape.C * Math.atan(shape.B * x));
}

export interface TireResult { fx: number; fy: number; slide: number }

/**
 * Fuerzas de un neumático en su propio marco.
 * @param vLong velocidad del contacto hacia adelante (m/s)
 * @param vLat velocidad lateral (m/s, + = izquierda)
 * @param wheelSpeed velocidad periférica de la rueda (ω·R)
 * @param D fuerza máxima (μ · carga)
 */
export function tireForce(shape: TireShape, vLong: number, vLat: number, wheelSpeed: number, D: number,
  alphaPeak: number, kappaPeak: number, out: TireResult): TireResult {
  const ref = Math.max(Math.abs(vLong), 3);
  const kappa = (wheelSpeed - vLong) / ref;
  const alpha = Math.atan2(vLat, Math.max(Math.abs(vLong), 1.5));
  const sx = kappa / kappaPeak;
  const sy = Math.tan(alpha) / Math.tan(alphaPeak);
  const rho = Math.hypot(sx, sy);
  if (rho < 1e-6 || D <= 0) { out.fx = 0; out.fy = 0; out.slide = 0; return out; }
  const F = D * magic(shape, rho);
  out.fx = (F * sx) / rho;
  out.fy = (-F * sy) / rho;
  out.slide = Math.hypot(wheelSpeed - vLong, vLat); // velocidad de deslizamiento (para humo y sonido)
  return out;
}
