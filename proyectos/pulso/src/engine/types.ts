// Tipos compartidos por el motor, el juego, el editor y la red.

export type Mode = 'cube' | 'ship' | 'ball' | 'ufo' | 'wave' | 'robot';
export const MODES: Mode[] = ['cube', 'ship', 'ball', 'ufo', 'wave', 'robot'];

export type SpeedKey = 'slow' | 'normal' | 'fast' | 'faster' | 'extreme';
export const SPEEDS: SpeedKey[] = ['slow', 'normal', 'fast', 'faster', 'extreme'];

export type Difficulty = 'facil' | 'normal' | 'dificil' | 'mas-dificil' | 'insano' | 'demon';

/** Objeto de nivel. Coordenadas en bloques (1 bloque = 30 px). y = 0 es el suelo. */
export interface LevelObject {
  id: number;
  type: string;
  x: number;
  y: number;
  rot: number; // grados, múltiplos de 90
  flipX: boolean;
  flipY: boolean;
  props?: Record<string, unknown>;
}

export interface LevelMeta {
  name: string;
  author: string;
  songId: string;
  speed: SpeedKey;
  mode: Mode;
  colors: { bg: string; ground: string };
  difficulty?: Difficulty;
  verified?: boolean;
  description?: string;
}

export interface LevelData {
  version: 1;
  meta: LevelMeta;
  objects: LevelObject[];
}

/** Entrada del jugador en un tick. */
export interface TickInput {
  held: boolean;
}

/** Caja alineada a los ejes (en bloques). */
export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/** Estado completo del jugador; copiable para checkpoints y red. */
export interface PlayerState {
  tick: number;
  x: number;
  y: number; // borde inferior de la hitbox (en coordenadas de mundo)
  vy: number; // velocidad vertical LOCAL (+ = alejándose del suelo según la gravedad)
  mode: Mode;
  gravity: 1 | -1;
  mini: boolean;
  mirror: boolean;
  speed: SpeedKey;
  rot: number; // rotación visual en grados
  grounded: boolean;
  onCeiling: boolean;
  dead: boolean;
  won: boolean;
  wasHeld: boolean;
  buffer: number; // ticks restantes del buffer de "clic"
  boost: number; // ticks restantes de impulso del robot
  used: Uint8Array; // objetos interactivos ya activados (portales, orbes, pads, monedas, triggers)
  coins: number; // máscara de bits de monedas recogidas en este intento
  bgColor: string;
  groundColor: string;
}
