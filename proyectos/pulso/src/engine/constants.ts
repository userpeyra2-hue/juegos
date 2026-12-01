import type { Mode, SpeedKey } from './types.ts';

/** Ticks de simulación por segundo (timestep fijo). */
export const TPS = 240;
export const DT = 1 / TPS;

/** Tamaño de un bloque en píxeles (unidad base). Toda la física trabaja en bloques. */
export const BLOCK = 30;

/** Velocidad horizontal en bloques/segundo. */
export const BASE_SPEED = 10.4;
export const SPEED_MULT: Record<SpeedKey, number> = {
  slow: 0.8,
  normal: 1,
  fast: 1.25,
  faster: 1.6,
  extreme: 2,
};
export const speedOf = (s: SpeedKey) => BASE_SPEED * SPEED_MULT[s];

export const SPEED_LABEL: Record<SpeedKey, string> = {
  slow: 'Lenta 0.8x', normal: 'Normal 1x', fast: 'Rápida 1.25x', faster: 'Muy rápida 1.6x', extreme: 'Extrema 2x',
};

/** Altura del pasillo para los modos que vuelan (nave, bola, OVNI, onda). */
export const CORRIDOR_HEIGHT = 10;
/** Por encima de esto el jugador muere (salió del nivel). */
export const KILL_HEIGHT = 80;

/** Ticks que dura el buffer de un clic (para orbes y saltos tempranos). */
export const BUFFER_TICKS = Math.round(0.1 * TPS);

export interface ModeParams {
  gravity: number; // bloques/s²
  jump: number; // velocidad de salto (bloques/s)
  maxFall: number;
  size: [number, number]; // hitbox sólida (ancho, alto) en bloques, tamaño normal
  usesCorridor: boolean;
  canTouchCeiling: boolean;
}

/**
 * Cubo: altura de salto = jump² / (2·g) = 20² / 190 ≈ 2.1 bloques, tiempo en el aire ≈ 0.42 s.
 * Robot: salto mínimo ≈ 0.9 bloques, máximo ≈ 3.7 bloques manteniendo.
 */
export const MODE_PARAMS: Record<Mode, ModeParams> = {
  cube: { gravity: 95, jump: 20, maxFall: 26, size: [1, 1], usesCorridor: false, canTouchCeiling: false },
  // Nave: gravity = aceleración al soltar (cae), jump = aceleración al mantener (sube).
  // Respuesta rápida: pasa de caer a subir en ~0.2 s.
  ship: { gravity: 105, jump: 115, maxFall: 13, size: [1, 0.7], usesCorridor: true, canTouchCeiling: true },
  ball: { gravity: 85, jump: 0, maxFall: 22, size: [1, 1], usesCorridor: true, canTouchCeiling: true },
  ufo: { gravity: 70, jump: 13.5, maxFall: 16, size: [1, 0.8], usesCorridor: true, canTouchCeiling: true },
  wave: { gravity: 0, jump: 0, maxFall: 0, size: [0.5, 0.5], usesCorridor: true, canTouchCeiling: true },
  robot: { gravity: 95, jump: 13, maxFall: 26, size: [1, 1], usesCorridor: false, canTouchCeiling: false },
};

export const MINI_SCALE = 0.6;
/** Duración máxima del impulso del robot manteniendo (s). */
export const ROBOT_BOOST_TIME = 0.22;
/** Velocidad de rotación del cubo en el aire: media vuelta por salto. */
export const CUBE_SPIN = 180 / ((2 * 20) / 95); // grados por segundo

/** Hitbox de peligro (pinchos/sierras) relativa a la hitbox sólida. */
export const HAZARD_SCALE = 0.8;
/** Caja interior: si toca un bloque sólido, el jugador chocó de costado y muere. */
export const INNER_SCALE = 0.4;
/** Tolerancia para "subirse" a un bloque al aterrizar (bloques). */
export const SNAP_TOLERANCE = 0.3;
