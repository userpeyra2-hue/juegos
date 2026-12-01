// Convierte un nivel (JSON) en estructuras listas para la física:
// hitboxes ya rotadas y un índice espacial por columnas.
import { getDef, type ObjDef } from '../game/objects.ts';
import { speedOf } from './constants.ts';
import type { Box, LevelData, LevelObject, SpeedKey } from './types.ts';

export interface Hazard { box: Box; circle?: { cx: number; cy: number; r: number } }
export interface Interactive { slot: number; obj: LevelObject; def: ObjDef; box: Box }

export class World {
  readonly level: LevelData;
  readonly solids: Box[] = [];
  readonly hazards: Hazard[] = [];
  readonly interactives: Interactive[] = [];
  readonly endX: number;
  readonly coinCount: number;
  readonly startPositions: LevelObject[];
  private solidCols = new Map<number, number[]>();
  private hazardCols = new Map<number, number[]>();
  private interCols = new Map<number, number[]>();

  constructor(level: LevelData) {
    this.level = level;
    let maxX = 0;
    let coins = 0;
    for (const o of level.objects) {
      const def = getDef(o.type);
      if (!def) continue;
      const box = objectBox(o, def);
      if (def.kind !== 'deco' && def.kind !== 'start' && def.kind !== 'trigger') maxX = Math.max(maxX, box.x1);
      switch (def.kind) {
        case 'solid':
          this.add(this.solidCols, this.solids.push(box) - 1, box);
          break;
        case 'spike': {
          const hb = rotateBox(def.hit ?? [0, 0, def.w, def.h], o, def);
          this.add(this.hazardCols, this.hazards.push({ box: hb }) - 1, hb);
          break;
        }
        case 'saw': {
          const r = (def.w / 2) * 0.8;
          const cx = o.x + def.w / 2, cy = o.y + def.h / 2;
          const hb = { x0: cx - r, y0: cy - r, x1: cx + r, y1: cy + r };
          this.add(this.hazardCols, this.hazards.push({ box: hb, circle: { cx, cy, r } }) - 1, hb);
          break;
        }
        case 'portal': case 'orb': case 'pad': case 'coin': case 'trigger': {
          let ib = box;
          if (def.kind === 'orb') ib = grow(box, 0.25); // radio de activación generoso
          if (def.kind === 'pad') ib = rotateBox([0, 0, 1, 0.4], o, def);
          if (def.kind === 'coin') coins++;
          const slot = this.interactives.length;
          this.interactives.push({ slot, obj: o, def, box: ib });
          if (def.kind !== 'trigger') this.add(this.interCols, slot, ib);
          break;
        }
      }
    }
    this.endX = Math.max(30, Math.ceil(maxX) + 10);
    this.coinCount = coins;
    this.startPositions = level.objects.filter(o => o.type === 'start-pos').sort((a, b) => a.x - b.x);
    // Los triggers se procesan por orden de x, no por solapamiento.
    this.triggers = this.interactives.filter(i => i.def.kind === 'trigger').sort((a, b) => a.obj.x - b.obj.x);
  }

  readonly triggers: Interactive[];

  private add(map: Map<number, number[]>, index: number, b: Box) {
    for (let c = Math.floor(b.x0); c <= Math.floor(b.x1); c++) {
      let arr = map.get(c);
      if (!arr) map.set(c, arr = []);
      arr.push(index);
    }
  }

  private query(map: Map<number, number[]>, x0: number, x1: number, out: Set<number>) {
    out.clear();
    for (let c = Math.floor(x0); c <= Math.floor(x1); c++) {
      const arr = map.get(c);
      if (arr) for (const i of arr) out.add(i);
    }
    return out;
  }

  private tmpA = new Set<number>();
  private tmpB = new Set<number>();
  private tmpC = new Set<number>();
  solidsNear(x0: number, x1: number) { return this.query(this.solidCols, x0, x1, this.tmpA); }
  hazardsNear(x0: number, x1: number) { return this.query(this.hazardCols, x0, x1, this.tmpB); }
  interactivesNear(x0: number, x1: number) { return this.query(this.interCols, x0, x1, this.tmpC); }

  /** Tiempo (s) que tarda el jugador en llegar a x desde 0, teniendo en cuenta portales de velocidad. */
  timeAtX(x: number, startSpeed: SpeedKey = this.level.meta.speed): number {
    const portals = this.interactives
      .filter(i => i.def.portal?.speed && i.box.x0 < x)
      .sort((a, b) => a.box.x0 - b.box.x0);
    let t = 0, cur = 0, speed = startSpeed;
    for (const p of portals) {
      const px = Math.max(cur, p.box.x0 - 1); // el jugador (1 bloque) lo toca un bloque antes
      t += (px - cur) / speedOf(speed);
      cur = px;
      speed = p.def.portal!.speed!;
    }
    return t + (x - cur) / speedOf(speed);
  }
}

/** Caja del objeto completo (sin reducir), ya rotada. */
export function objectBox(o: LevelObject, def: ObjDef): Box {
  return rotateBox([0, 0, def.w, def.h], o, def);
}

/** Rota/espeja una caja local [x0,y0,x1,y1] (en el espacio 0..w, 0..h del objeto) y la lleva al mundo. */
export function rotateBox(local: [number, number, number, number], o: LevelObject, def: ObjDef): Box {
  let [x0, y0, x1, y1] = local;
  if (o.flipX) [x0, x1] = [def.w - x1, def.w - x0];
  if (o.flipY) [y0, y1] = [def.h - y1, def.h - y0];
  const cx = def.w / 2, cy = def.h / 2;
  const turns = (((Math.round(o.rot / 90) % 4) + 4) % 4);
  // Rotación horaria en pantalla = horaria con y hacia arriba: (dx, dy) -> (dy, -dx)
  const pts: [number, number][] = [[x0, y0], [x1, y1]].map(([px, py]) => {
    let dx = px - cx, dy = py - cy;
    for (let i = 0; i < turns; i++) [dx, dy] = [dy, -dx];
    return [cx + dx, cy + dy];
  });
  return {
    x0: o.x + Math.min(pts[0][0], pts[1][0]),
    y0: o.y + Math.min(pts[0][1], pts[1][1]),
    x1: o.x + Math.max(pts[0][0], pts[1][0]),
    y1: o.y + Math.max(pts[0][1], pts[1][1]),
  };
}

export const grow = (b: Box, m: number): Box => ({ x0: b.x0 - m, y0: b.y0 - m, x1: b.x1 + m, y1: b.y1 + m });
export const overlaps = (a: Box, b: Box) => a.x0 < b.x1 - 1e-7 && a.x1 > b.x0 + 1e-7 && a.y0 < b.y1 - 1e-7 && a.y1 > b.y0 + 1e-7;
export function boxCircle(b: Box, cx: number, cy: number, r: number) {
  const nx = Math.max(b.x0, Math.min(cx, b.x1));
  const ny = Math.max(b.y0, Math.min(cy, b.y1));
  return (nx - cx) ** 2 + (ny - cy) ** 2 < r * r;
}
