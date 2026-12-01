import type { Mode, SpeedKey } from '../engine/types.ts';

export type Category =
  | 'bloques' | 'pinchos' | 'sierras' | 'plataformas' | 'portales'
  | 'orbes' | 'pads' | 'decoracion' | 'triggers' | 'especiales';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'bloques', label: 'Bloques' },
  { id: 'pinchos', label: 'Pinchos' },
  { id: 'sierras', label: 'Sierras' },
  { id: 'plataformas', label: 'Plataformas' },
  { id: 'portales', label: 'Portales' },
  { id: 'orbes', label: 'Orbes' },
  { id: 'pads', label: 'Pads' },
  { id: 'decoracion', label: 'Decoración' },
  { id: 'triggers', label: 'Color' },
  { id: 'especiales', label: 'Especiales' },
];

export type ObjKind = 'solid' | 'spike' | 'saw' | 'portal' | 'orb' | 'pad' | 'coin' | 'trigger' | 'deco' | 'start';
export type OrbColor = 'yellow' | 'pink' | 'blue' | 'green';
export type PadColor = 'yellow' | 'pink' | 'blue';

export interface PortalEffect {
  gravity?: 1 | -1;
  mode?: Mode;
  speed?: SpeedKey;
  mini?: boolean;
  mirror?: boolean;
}

export interface ObjDef {
  type: string;
  label: string;
  category: Category;
  kind: ObjKind;
  w: number;
  h: number;
  color: string;
  /** Hitbox de peligro relativa (0..w, 0..h) antes de rotar. */
  hit?: [number, number, number, number];
  portal?: PortalEffect;
  orb?: OrbColor;
  pad?: PadColor;
  deco?: 'circle' | 'diamond' | 'bar' | 'ring' | 'chevron';
  defaultProps?: Record<string, unknown>;
}

export const ORB_COLORS: Record<OrbColor, string> = { yellow: '#ffe14d', pink: '#ff6bd6', blue: '#4dc3ff', green: '#5dff8a' };
export const PAD_COLORS: Record<PadColor, string> = { yellow: '#ffe14d', pink: '#ff6bd6', blue: '#4dc3ff' };

const MODE_COLORS: Record<Mode, string> = {
  cube: '#5dff8a', ship: '#ff6bd6', ball: '#ff9a3d', ufo: '#ffe14d', wave: '#4dc3ff', robot: '#ffffff',
};
const MODE_LABEL: Record<Mode, string> = {
  cube: 'Cubo', ship: 'Nave', ball: 'Bola', ufo: 'OVNI', wave: 'Onda', robot: 'Robot',
};
const SPEED_COLORS: Record<SpeedKey, string> = {
  slow: '#ffb347', normal: '#4dc3ff', fast: '#5dff8a', faster: '#ff6bd6', extreme: '#ff4d4d',
};
const SPEED_LABEL: Record<SpeedKey, string> = {
  slow: 'Vel. lenta', normal: 'Vel. normal', fast: 'Vel. rápida', faster: 'Vel. muy rápida', extreme: 'Vel. extrema',
};

const defs: ObjDef[] = [
  // Bloques
  { type: 'block', label: 'Bloque', category: 'bloques', kind: 'solid', w: 1, h: 1, color: '#4dc3ff' },
  { type: 'block-grid', label: 'Bloque rejilla', category: 'bloques', kind: 'solid', w: 1, h: 1, color: '#a87bff' },
  { type: 'block-glow', label: 'Bloque brillo', category: 'bloques', kind: 'solid', w: 1, h: 1, color: '#5dff8a' },
  // Plataformas
  { type: 'slab', label: 'Losa', category: 'plataformas', kind: 'solid', w: 1, h: 0.5, color: '#4dc3ff' },
  { type: 'thin', label: 'Plataforma fina', category: 'plataformas', kind: 'solid', w: 1, h: 0.25, color: '#ffe14d' },
  // Pinchos
  { type: 'spike', label: 'Pincho', category: 'pinchos', kind: 'spike', w: 1, h: 1, color: '#ffffff', hit: [0.38, 0.05, 0.62, 0.55] },
  { type: 'spike-half', label: 'Pincho chico', category: 'pinchos', kind: 'spike', w: 1, h: 0.5, color: '#ffffff', hit: [0.38, 0.03, 0.62, 0.3] },
  { type: 'spike-row', label: 'Pinchos de suelo', category: 'pinchos', kind: 'spike', w: 1, h: 0.35, color: '#ffffff', hit: [0.1, 0, 0.9, 0.2] },
  // Sierras
  { type: 'saw', label: 'Sierra', category: 'sierras', kind: 'saw', w: 2, h: 2, color: '#ff4d6d' },
  { type: 'saw-small', label: 'Sierra chica', category: 'sierras', kind: 'saw', w: 1, h: 1, color: '#ff4d6d' },
  // Orbes
  { type: 'orb-yellow', label: 'Orbe amarillo', category: 'orbes', kind: 'orb', w: 1, h: 1, color: ORB_COLORS.yellow, orb: 'yellow' },
  { type: 'orb-pink', label: 'Orbe rosa', category: 'orbes', kind: 'orb', w: 1, h: 1, color: ORB_COLORS.pink, orb: 'pink' },
  { type: 'orb-blue', label: 'Orbe azul', category: 'orbes', kind: 'orb', w: 1, h: 1, color: ORB_COLORS.blue, orb: 'blue' },
  { type: 'orb-green', label: 'Orbe verde', category: 'orbes', kind: 'orb', w: 1, h: 1, color: ORB_COLORS.green, orb: 'green' },
  // Pads
  { type: 'pad-yellow', label: 'Pad amarillo', category: 'pads', kind: 'pad', w: 1, h: 0.25, color: PAD_COLORS.yellow, pad: 'yellow' },
  { type: 'pad-pink', label: 'Pad rosa', category: 'pads', kind: 'pad', w: 1, h: 0.25, color: PAD_COLORS.pink, pad: 'pink' },
  { type: 'pad-blue', label: 'Pad azul', category: 'pads', kind: 'pad', w: 1, h: 0.25, color: PAD_COLORS.blue, pad: 'blue' },
  // Portales de gravedad
  { type: 'portal-gravity-up', label: 'Gravedad invertida', category: 'portales', kind: 'portal', w: 1, h: 3, color: '#ffe14d', portal: { gravity: -1 } },
  { type: 'portal-gravity-down', label: 'Gravedad normal', category: 'portales', kind: 'portal', w: 1, h: 3, color: '#4dc3ff', portal: { gravity: 1 } },
  // Portales de tamaño y espejo
  { type: 'portal-mini', label: 'Mini', category: 'portales', kind: 'portal', w: 1, h: 3, color: '#ff6bd6', portal: { mini: true } },
  { type: 'portal-big', label: 'Tamaño normal', category: 'portales', kind: 'portal', w: 1, h: 3, color: '#5dff8a', portal: { mini: false } },
  { type: 'portal-mirror', label: 'Espejo', category: 'portales', kind: 'portal', w: 1, h: 3, color: '#ff9a3d', portal: { mirror: true } },
  { type: 'portal-unmirror', label: 'Sin espejo', category: 'portales', kind: 'portal', w: 1, h: 3, color: '#4dc3ff', portal: { mirror: false } },
  // Decoración
  { type: 'deco-circle', label: 'Círculo', category: 'decoracion', kind: 'deco', w: 1, h: 1, color: '#4dc3ff', deco: 'circle' },
  { type: 'deco-ring', label: 'Anillo', category: 'decoracion', kind: 'deco', w: 2, h: 2, color: '#ff6bd6', deco: 'ring' },
  { type: 'deco-diamond', label: 'Rombo', category: 'decoracion', kind: 'deco', w: 1, h: 1, color: '#ffe14d', deco: 'diamond' },
  { type: 'deco-bar', label: 'Barra', category: 'decoracion', kind: 'deco', w: 1, h: 0.2, color: '#5dff8a', deco: 'bar' },
  { type: 'deco-chevron', label: 'Flecha', category: 'decoracion', kind: 'deco', w: 1, h: 1, color: '#ffffff', deco: 'chevron' },
  // Triggers de color
  { type: 'trigger-color', label: 'Trigger de color', category: 'triggers', kind: 'trigger', w: 1, h: 1, color: '#ffffff',
    defaultProps: { target: 'bg', color: '#2a1050' } },
  // Especiales
  { type: 'coin', label: 'Moneda secreta', category: 'especiales', kind: 'coin', w: 1, h: 1, color: '#ffd700', defaultProps: { index: 0 } },
  { type: 'start-pos', label: 'Línea de inicio', category: 'especiales', kind: 'start', w: 1, h: 2, color: '#5dff8a' },
];

for (const m of ['cube', 'ship', 'ball', 'ufo', 'wave', 'robot'] as Mode[]) {
  defs.push({
    type: `portal-${m}`, label: `Modo ${MODE_LABEL[m]}`, category: 'portales', kind: 'portal',
    w: 1, h: 3, color: MODE_COLORS[m], portal: { mode: m },
  });
}
for (const s of ['slow', 'normal', 'fast', 'faster', 'extreme'] as SpeedKey[]) {
  defs.push({
    type: `speed-${s}`, label: SPEED_LABEL[s], category: 'portales', kind: 'portal',
    w: 1, h: 2, color: SPEED_COLORS[s], portal: { speed: s },
  });
}

export const OBJECTS: Record<string, ObjDef> = Object.fromEntries(defs.map(d => [d.type, d]));
export const OBJECT_LIST = defs;
export const getDef = (type: string): ObjDef | undefined => OBJECTS[type];
export { MODE_COLORS, MODE_LABEL };
