// Pequeña librería para diseñar niveles con código (se usa en build-levels.ts).
import type { Difficulty, LevelData, LevelObject, Mode, SpeedKey } from '../src/engine/types.ts';

export class LevelBuilder {
  objects: LevelObject[] = [];
  private nextId = 1;

  add(type: string, x: number, y: number, extra: Partial<LevelObject> = {}): this {
    this.objects.push({ id: this.nextId++, type, x, y, rot: 0, flipX: false, flipY: false, ...extra });
    return this;
  }

  /** n pinchos seguidos apoyados en y (o colgando si `down`). */
  spikes(x: number, n = 1, y = 0, down = false) {
    for (let i = 0; i < n; i++) this.add('spike', x + i, down ? y - 1 : y, { rot: down ? 180 : 0 });
    return this;
  }
  halfSpikes(x: number, n = 1, y = 0) {
    for (let i = 0; i < n; i++) this.add('spike-half', x + i, y);
    return this;
  }
  /** Fila de pinchos bajos en el suelo (hace de "pozo"). */
  pit(x: number, w: number, y = 0) {
    for (let i = 0; i < w; i++) this.add('spike-row', x + i, y);
    return this;
  }
  /** Rectángulo relleno de bloques. */
  blocks(x: number, y: number, w: number, h = 1, type = 'block') {
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) this.add(type, x + i, y + j);
    return this;
  }
  /** Columna de bloques desde el suelo. */
  col(x: number, h: number, type = 'block') { return this.blocks(x, 0, 1, h, type); }
  /** Columna colgando desde y = top hacia abajo. */
  hang(x: number, top: number, h: number, type = 'block') { return this.blocks(x, top - h, 1, h, type); }
  slab(x: number, y: number, w = 1) {
    for (let i = 0; i < w; i++) this.add('slab', x + i, y);
    return this;
  }
  portal(type: string, x: number, y = 0) { return this.add(type, x, y); }
  orb(color: 'yellow' | 'pink' | 'blue' | 'green', x: number, y: number) { return this.add(`orb-${color}`, x, y); }
  pad(color: 'yellow' | 'pink' | 'blue', x: number, y = 0, down = false) {
    return this.add(`pad-${color}`, x, down ? y - 0.25 : y, { rot: down ? 180 : 0 });
  }
  saw(x: number, y: number, small = false) { return this.add(small ? 'saw-small' : 'saw', x, y); }
  coin(index: number, x: number, y: number) { return this.add('coin', x, y, { props: { index } }); }
  color(x: number, target: 'bg' | 'ground', color: string) { return this.add('trigger-color', x, 7, { props: { target, color } }); }
  deco(type: string, x: number, y: number) { return this.add(type, x, y); }

  build(meta: {
    name: string; songId: string; speed?: SpeedKey; mode?: Mode; bg: string; ground: string;
    difficulty: Difficulty; description: string;
  }): LevelData {
    return {
      version: 1,
      meta: {
        name: meta.name,
        author: 'Pulso Neón',
        songId: meta.songId,
        speed: meta.speed ?? 'normal',
        mode: meta.mode ?? 'cube',
        colors: { bg: meta.bg, ground: meta.ground },
        difficulty: meta.difficulty,
        verified: true,
        description: meta.description,
      },
      objects: this.objects,
    };
  }
}
