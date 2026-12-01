// Editor de niveles: grilla de 30 px con zoom y paneo, paleta por categorías,
// selección, mover/rotar/espejar/duplicar/borrar, deshacer/rehacer, configuración,
// línea de inicio, probar, verificar, guardar/cargar y exportar/importar.
import { clickSound, downloadText, el, esc, go, modal, pickFile, registerScreen, toast } from '../ui/dom.ts';
import { CATEGORIES, getDef, OBJECT_LIST, MODE_LABEL, type Category } from '../game/objects.ts';
import { drawBackground, drawObject, drawObjects, type Camera } from '../game/render.ts';
import { GameSession } from '../game/session.ts';
import { SONGS } from '../audio/songs.ts';
import { BLOCK, SPEED_LABEL } from '../engine/constants.ts';
import { MODES, SPEEDS, type LevelData, type LevelObject, type Mode, type SpeedKey } from '../engine/types.ts';
import { objectBox } from '../engine/world.ts';
import { parseLevel } from '../level/schema.ts';
import { newLevelKey, profile, saveMyLevel } from '../storage.ts';

type Tool = 'colocar' | 'seleccionar' | 'borrar';

function emptyLevel(): LevelData {
  return {
    version: 1,
    meta: {
      name: 'Mi nivel', author: profile.name, songId: 'pulso-01', speed: 'normal', mode: 'cube',
      colors: { bg: '#1a2a6c', ground: '#2d5bd7' }, verified: false,
    },
    objects: [],
  };
}

registerScreen('editor', (root, params) => {
  const p = (params ?? {}) as { level?: LevelData; key?: string; cam?: { x: number; y: number; zoom: number } };
  const ed = new Editor(root, p.level ? structuredClone(p.level) : emptyLevel(), p.key ?? newLevelKey(), p.cam);
  return () => ed.destroy();
});

class Editor {
  level: LevelData;
  key: string;
  private root: HTMLElement;
  private screen: HTMLElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private cam = { x: -4, y: -2, zoom: 1 }; // zoom 1 = 30 px por bloque
  private dpr = 1;
  private tool: Tool = 'colocar';
  private category: Category = 'bloques';
  private current = 'block';
  private selected = new Set<number>();
  private undoStack: string[] = [];
  private redoStack: string[] = [];
  private nextId = 1;
  private raf = 0;
  private mouse = { x: 0, y: 0, wx: 0, wy: 0, inside: false };
  private drag: null | { kind: 'pan' | 'box' | 'paint' | 'move' | 'erase'; sx: number; sy: number; cx: number; cy: number; wx: number; wy: number; moved: boolean; last?: string } = null;
  private session: GameSession | null = null;
  private saveTimer = 0;
  private sorted: LevelObject[] = [];
  private dirtySort = true;

  constructor(root: HTMLElement, level: LevelData, key: string, cam?: { x: number; y: number; zoom: number }) {
    this.root = root;
    this.level = level;
    this.key = key;
    if (cam) this.cam = { ...cam };
    this.nextId = Math.max(0, ...level.objects.map(o => o.id)) + 1;
    this.screen = el('div', 'pantalla editor', `
      <div class="editor-lienzo">
        <canvas></canvas>
        <div class="editor-barra">
          <button class="herr" data-a="salir" title="Salir">←</button>
          <button class="herr" data-tool="colocar" title="Colocar (1)">✚ Colocar</button>
          <button class="herr" data-tool="seleccionar" title="Seleccionar (2)">⬚ Selec.</button>
          <button class="herr" data-tool="borrar" title="Borrar (3)">⌫ Borrar</button>
          <span class="separador"></span>
          <button class="herr" data-a="deshacer" title="Deshacer (Ctrl+Z)">↶</button>
          <button class="herr" data-a="rehacer" title="Rehacer (Ctrl+Y)">↷</button>
          <button class="herr" data-a="rotar" title="Rotar (R)">⟳</button>
          <button class="herr" data-a="espejo" title="Espejar (F)">⇋</button>
          <button class="herr" data-a="duplicar" title="Duplicar (Ctrl+D)">⧉</button>
          <button class="herr" data-a="eliminar" title="Borrar selección (Supr)">🗑</button>
          <span class="separador"></span>
          <button class="herr primario" data-a="probar" title="Probar (desde la línea de inicio si hay)">▶ Probar</button>
          <button class="herr" data-a="verificar" title="Completar en modo normal para publicar">✔ Verificar</button>
          <button class="herr" data-a="config" title="Configuración del nivel">⚙</button>
          <button class="herr" data-a="guardar" title="Guardar (Ctrl+S)">💾</button>
          <button class="herr" data-a="exportar" title="Exportar .json">⇩</button>
          <button class="herr" data-a="importar" title="Importar .json">⇪</button>
        </div>
        <div class="editor-estado"></div>
      </div>
      <div class="editor-lado">
        <div class="cats">${CATEGORIES.map(c => `<button data-cat="${c.id}">${c.label}</button>`).join('')}</div>
        <div class="paleta-obj"></div>
        <div class="props"></div>
      </div>`);
    root.appendChild(this.screen);
    this.canvas = this.screen.querySelector('canvas')!;
    this.ctx = this.canvas.getContext('2d')!;
    this.screen.addEventListener('click', this.onClick);
    this.canvas.addEventListener('mousedown', this.onDown);
    window.addEventListener('mousemove', this.onMove);
    window.addEventListener('mouseup', this.onUp);
    this.canvas.addEventListener('wheel', this.onWheel, { passive: false });
    this.canvas.addEventListener('contextmenu', e => e.preventDefault());
    this.canvas.addEventListener('mouseleave', () => { this.mouse.inside = false; });
    window.addEventListener('keydown', this.onKey);
    this.renderPalette();
    this.updateToolbar();
    this.renderProps();
    this.raf = requestAnimationFrame(this.frame);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('mousemove', this.onMove);
    window.removeEventListener('mouseup', this.onUp);
    window.removeEventListener('keydown', this.onKey);
    this.session?.destroy();
    clearTimeout(this.saveTimer);
  }

  // ---------- Coordenadas ----------
  private get scale() { return BLOCK * this.cam.zoom * this.dpr; }
  private camera(): Camera {
    return { x: this.cam.x, y: this.cam.y, scale: this.scale, w: this.canvas.width, h: this.canvas.height, mirror: false };
  }
  private toWorld(px: number, py: number) {
    const r = this.canvas.getBoundingClientRect();
    const x = (px - r.left) * this.dpr, y = (py - r.top) * this.dpr;
    return { wx: this.cam.x + x / this.scale, wy: this.cam.y + (this.canvas.height - y) / this.scale };
  }

  // ---------- Historial ----------
  private snapshot() {
    this.undoStack.push(JSON.stringify(this.level.objects));
    if (this.undoStack.length > 150) this.undoStack.shift();
    this.redoStack = [];
  }
  private changed() {
    this.dirtySort = true;
    if (this.level.meta.verified) {
      this.level.meta.verified = false;
      toast('El nivel cambió: hay que verificarlo de nuevo para publicarlo.');
    }
    clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => this.save(false), 800);
  }
  private undo() {
    const prev = this.undoStack.pop();
    if (!prev) return;
    this.redoStack.push(JSON.stringify(this.level.objects));
    this.level.objects = JSON.parse(prev);
    this.selected.clear();
    this.changed();
  }
  private redo() {
    const next = this.redoStack.pop();
    if (!next) return;
    this.undoStack.push(JSON.stringify(this.level.objects));
    this.level.objects = JSON.parse(next);
    this.selected.clear();
    this.changed();
  }

  // ---------- Objetos ----------
  private objectAt(wx: number, wy: number): LevelObject | undefined {
    for (let i = this.level.objects.length - 1; i >= 0; i--) {
      const o = this.level.objects[i];
      const def = getDef(o.type);
      if (!def) continue;
      const b = objectBox(o, def);
      if (wx >= b.x0 && wx <= b.x1 && wy >= b.y0 && wy <= b.y1) return o;
    }
    return undefined;
  }

  private place(wx: number, wy: number) {
    const def = getDef(this.current);
    if (!def) return;
    const x = Math.floor(wx), y = Math.max(def.kind === 'deco' ? -3 : 0, Math.floor(wy));
    const key = `${this.current}@${x},${y}`;
    if (this.drag?.last === key) return;
    if (this.drag) this.drag.last = key;
    if (this.level.objects.some(o => o.type === this.current && o.x === x && o.y === y)) return;
    const o: LevelObject = { id: this.nextId++, type: this.current, x, y, rot: 0, flipX: false, flipY: false };
    if (def.defaultProps) o.props = structuredClone(def.defaultProps);
    if (def.kind === 'coin') {
      const used = new Set(this.level.objects.filter(c => c.type === 'coin').map(c => Number(c.props?.index)));
      const free = [0, 1, 2].find(i => !used.has(i));
      if (free === undefined) { toast('Máximo 3 monedas por nivel.', true); return; }
      o.props = { index: free };
    }
    this.level.objects.push(o);
    this.changed();
  }

  private eraseAt(wx: number, wy: number) {
    const o = this.objectAt(wx, wy);
    if (!o) return;
    this.level.objects = this.level.objects.filter(x => x !== o);
    this.selected.delete(o.id);
    this.changed();
  }

  private selectedObjects() { return this.level.objects.filter(o => this.selected.has(o.id)); }

  private moveSelection(dx: number, dy: number) {
    const sel = this.selectedObjects();
    if (!sel.length) return;
    this.snapshot();
    for (const o of sel) { o.x = round2(o.x + dx); o.y = round2(o.y + dy); }
    this.changed();
  }

  private rotateSelection(dir = 1) {
    const sel = this.selectedObjects();
    if (!sel.length) return;
    this.snapshot();
    // rotar alrededor del centro de la selección (de a 90°)
    const cx = avg(sel.map(o => o.x + (getDef(o.type)?.w ?? 1) / 2)), cy = avg(sel.map(o => o.y + (getDef(o.type)?.h ?? 1) / 2));
    for (const o of sel) {
      const def = getDef(o.type)!;
      const ox = o.x + def.w / 2 - cx, oy = o.y + def.h / 2 - cy;
      const [nx, ny] = dir > 0 ? [oy, -ox] : [-oy, ox];
      o.x = round2(Math.round((cx + nx - def.w / 2) * 2) / 2);
      o.y = round2(Math.round((cy + ny - def.h / 2) * 2) / 2);
      o.rot = (((o.rot + 90 * dir) % 360) + 360) % 360;
    }
    this.changed();
  }

  private mirrorSelection() {
    const sel = this.selectedObjects();
    if (!sel.length) return;
    this.snapshot();
    const minX = Math.min(...sel.map(o => o.x)), maxX = Math.max(...sel.map(o => o.x + (getDef(o.type)?.w ?? 1)));
    for (const o of sel) {
      const w = getDef(o.type)?.w ?? 1;
      o.x = round2(minX + maxX - o.x - w);
      o.flipX = !o.flipX;
    }
    this.changed();
  }

  private duplicateSelection() {
    const sel = this.selectedObjects();
    if (!sel.length) return;
    this.snapshot();
    const width = Math.ceil(Math.max(...sel.map(o => o.x + (getDef(o.type)?.w ?? 1))) - Math.min(...sel.map(o => o.x)));
    this.selected.clear();
    for (const o of sel) {
      const c: LevelObject = { ...structuredClone(o), id: this.nextId++, x: o.x + width };
      this.level.objects.push(c);
      this.selected.add(c.id);
    }
    this.changed();
  }

  private deleteSelection() {
    if (!this.selected.size) return;
    this.snapshot();
    this.level.objects = this.level.objects.filter(o => !this.selected.has(o.id));
    this.selected.clear();
    this.changed();
  }

  // ---------- Eventos ----------
  private onDown = (e: MouseEvent) => {
    const { wx, wy } = this.toWorld(e.clientX, e.clientY);
    const base = { sx: e.clientX, sy: e.clientY, cx: this.cam.x, cy: this.cam.y, wx, wy, moved: false };
    if (e.button === 2 || e.button === 1 || (e.button === 0 && e.altKey)) {
      this.drag = { kind: 'pan', ...base };
      return;
    }
    if (e.button !== 0) return;
    if (this.tool === 'colocar') {
      this.snapshot();
      this.drag = { kind: 'paint', ...base };
      this.place(wx, wy);
    } else if (this.tool === 'borrar') {
      this.snapshot();
      this.drag = { kind: 'erase', ...base };
      this.eraseAt(wx, wy);
    } else {
      const o = this.objectAt(wx, wy);
      if (o && this.selected.has(o.id) && !e.shiftKey) {
        this.snapshot();
        this.drag = { kind: 'move', ...base };
      } else if (o) {
        if (!e.shiftKey) this.selected.clear();
        if (this.selected.has(o.id)) this.selected.delete(o.id); else this.selected.add(o.id);
        this.snapshot();
        this.drag = { kind: 'move', ...base };
        this.renderProps();
      } else {
        if (!e.shiftKey) this.selected.clear();
        this.drag = { kind: 'box', ...base };
        this.renderProps();
      }
    }
  };

  private onMove = (e: MouseEvent) => {
    const r = this.canvas.getBoundingClientRect();
    this.mouse.inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    const { wx, wy } = this.toWorld(e.clientX, e.clientY);
    this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.wx = wx; this.mouse.wy = wy;
    const d = this.drag;
    if (!d) return;
    if (Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) > 3) d.moved = true;
    if (d.kind === 'pan') {
      this.cam.x = d.cx - ((e.clientX - d.sx) * this.dpr) / this.scale;
      this.cam.y = d.cy + ((e.clientY - d.sy) * this.dpr) / this.scale;
    } else if (d.kind === 'paint') this.place(wx, wy);
    else if (d.kind === 'erase') this.eraseAt(wx, wy);
    else if (d.kind === 'move') {
      const step = e.shiftKey ? 0.5 : 1;
      const dx = Math.round((wx - d.wx) / step) * step, dy = Math.round((wy - d.wy) / step) * step;
      if (dx || dy) {
        for (const o of this.selectedObjects()) { o.x = round2(o.x + dx); o.y = round2(o.y + dy); }
        d.wx += dx; d.wy += dy;
        this.changed();
      }
    }
  };

  private onUp = () => {
    const d = this.drag;
    this.drag = null;
    if (!d) return;
    if (d.kind === 'box' && d.moved) {
      const x0 = Math.min(d.wx, this.mouse.wx), x1 = Math.max(d.wx, this.mouse.wx);
      const y0 = Math.min(d.wy, this.mouse.wy), y1 = Math.max(d.wy, this.mouse.wy);
      for (const o of this.level.objects) {
        const def = getDef(o.type);
        if (!def) continue;
        const b = objectBox(o, def);
        if (b.x1 > x0 && b.x0 < x1 && b.y1 > y0 && b.y0 < y1) this.selected.add(o.id);
      }
      this.renderProps();
    }
    if (d.kind === 'move' && !d.moved) this.undoStack.pop(); // no hubo cambios
  };

  private onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const before = this.toWorld(e.clientX, e.clientY);
    if (e.ctrlKey || !e.shiftKey) {
      this.cam.zoom = Math.max(0.3, Math.min(3, this.cam.zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
      const after = this.toWorld(e.clientX, e.clientY);
      this.cam.x += before.wx - after.wx;
      this.cam.y += before.wy - after.wy;
    } else {
      this.cam.x += (e.deltaY / this.scale) * this.dpr;
    }
  };

  private onKey = (e: KeyboardEvent) => {
    if (this.session || document.querySelector('.modal-fondo')) return;
    if ((e.target as HTMLElement)?.closest?.('input, textarea, select')) return;
    const ctrl = e.ctrlKey || e.metaKey;
    const step = e.shiftKey ? 0.5 : 1;
    let handled = true;
    if (ctrl && e.code === 'KeyZ') e.shiftKey ? this.redo() : this.undo();
    else if (ctrl && e.code === 'KeyY') this.redo();
    else if (ctrl && e.code === 'KeyD') this.duplicateSelection();
    else if (ctrl && e.code === 'KeyS') this.save(true);
    else if (ctrl && e.code === 'KeyA') this.level.objects.forEach(o => this.selected.add(o.id));
    else if (e.code === 'ArrowLeft') this.moveSelection(-step, 0);
    else if (e.code === 'ArrowRight') this.moveSelection(step, 0);
    else if (e.code === 'ArrowUp') this.moveSelection(0, step);
    else if (e.code === 'ArrowDown') this.moveSelection(0, -step);
    else if (e.code === 'KeyR') this.rotateSelection(e.shiftKey ? -1 : 1);
    else if (e.code === 'KeyF') this.mirrorSelection();
    else if (e.code === 'Delete' || e.code === 'Backspace') this.deleteSelection();
    else if (e.code === 'Digit1') this.setTool('colocar');
    else if (e.code === 'Digit2') this.setTool('seleccionar');
    else if (e.code === 'Digit3') this.setTool('borrar');
    else if (e.code === 'Escape') { this.selected.clear(); this.renderProps(); }
    else if (e.code === 'Enter') this.play(false);
    else handled = false;
    if (handled) { e.preventDefault(); this.renderProps(); }
  };

  private onClick = async (e: MouseEvent) => {
    const t = e.target as HTMLElement;
    const tool = t.closest<HTMLElement>('[data-tool]')?.dataset.tool as Tool | undefined;
    const cat = t.closest<HTMLElement>('[data-cat]')?.dataset.cat as Category | undefined;
    const type = t.closest<HTMLElement>('[data-type]')?.dataset.type;
    const a = t.closest<HTMLElement>('[data-a]')?.dataset.a;
    if (tool) { this.setTool(tool); return; }
    if (cat) { this.category = cat; this.renderPalette(); clickSound(); return; }
    if (type) { this.current = type; this.setTool('colocar'); this.renderPalette(); return; }
    switch (a) {
      case 'salir': this.save(false); go('levels', { tab: 'mios' }); break;
      case 'deshacer': this.undo(); break;
      case 'rehacer': this.redo(); break;
      case 'rotar': this.rotateSelection(); break;
      case 'espejo': this.mirrorSelection(); break;
      case 'duplicar': this.duplicateSelection(); break;
      case 'eliminar': this.deleteSelection(); break;
      case 'probar': this.play(false); break;
      case 'verificar': this.play(true); break;
      case 'config': this.openSettings(); break;
      case 'guardar': this.save(true); break;
      case 'exportar':
        downloadText(`${this.level.meta.name.replace(/[^\w\-áéíóúñ ]/gi, '').trim() || 'nivel'}.json`, JSON.stringify(this.level, null, 1));
        break;
      case 'importar': {
        const text = await pickFile();
        if (!text) return;
        const r = parseLevel(text);
        if (!r.ok) { toast(r.error, true); return; }
        this.snapshot();
        this.level = r.level;
        this.level.meta.verified = false;
        this.nextId = Math.max(0, ...this.level.objects.map(o => o.id)) + 1;
        this.selected.clear();
        this.changed();
        toast('Nivel importado.');
        break;
      }
    }
    this.renderProps();
  };

  private setTool(t: Tool) {
    this.tool = t;
    this.updateToolbar();
  }

  private updateToolbar() {
    this.screen.querySelectorAll<HTMLElement>('[data-tool]').forEach(b => b.classList.toggle('activo', b.dataset.tool === this.tool));
  }

  // ---------- Paleta y propiedades ----------
  private renderPalette() {
    this.screen.querySelectorAll<HTMLElement>('[data-cat]').forEach(b => b.classList.toggle('activo', b.dataset.cat === this.category));
    const pal = this.screen.querySelector('.paleta-obj') as HTMLElement;
    pal.innerHTML = '';
    for (const def of OBJECT_LIST.filter(d => d.category === this.category)) {
      const b = el('button', def.type === this.current ? 'activo' : '');
      b.dataset.type = def.type;
      b.title = def.label;
      const c = el('canvas');
      c.width = 88; c.height = 88;
      const ctx = c.getContext('2d')!;
      const size = Math.max(def.w, def.h);
      const s = 70 / size;
      const cam: Camera = { x: -(size - def.w) / 2 - (88 / s - size) / 2, y: -(size - def.h) / 2 - (88 / s - size) / 2, scale: s, w: 88, h: 88, mirror: false };
      drawObject(ctx, cam, { id: 0, type: def.type, x: 0, y: 0, rot: 0, flipX: false, flipY: false, props: def.defaultProps }, def, { t: 0, beat: 0, editor: true });
      b.appendChild(c);
      b.appendChild(el('span', '', esc(def.label)));
      pal.appendChild(b);
    }
  }

  private renderProps() {
    const box = this.screen.querySelector('.props') as HTMLElement;
    const sel = this.selectedObjects();
    if (sel.length !== 1) {
      box.innerHTML = sel.length ? `<b>${sel.length} objetos seleccionados</b><small style="color:var(--suave)">Flechas: mover (Shift = ½ bloque) · R: rotar · F: espejar · Ctrl+D: duplicar · Supr: borrar</small>` : '';
      return;
    }
    const o = sel[0];
    const def = getDef(o.type)!;
    let html = `<b>${esc(def.label)}</b><small style="color:var(--suave)">x ${o.x} · y ${o.y} · ${o.rot}°${o.flipX ? ' · espejado' : ''}</small>`;
    if (def.kind === 'trigger') {
      html += `<div class="campo"><label>Cambia</label><select data-p="target"><option value="bg">Fondo</option><option value="ground">Suelo</option></select></div>
        <div class="campo"><label>Color</label><input type="color" data-p="color"></div>`;
    } else if (def.kind === 'coin') {
      html += `<div class="campo"><label>Moneda número</label><select data-p="index"><option value="0">1</option><option value="1">2</option><option value="2">3</option></select></div>`;
    } else if (def.kind === 'start') {
      html += `<div class="campo"><label>Modo</label><select data-p="mode">${MODES.map(m => `<option value="${m}">${MODE_LABEL[m]}</option>`).join('')}</select></div>
        <div class="campo"><label>Velocidad</label><select data-p="speed">${SPEEDS.map(s => `<option value="${s}">${SPEED_LABEL[s]}</option>`).join('')}</select></div>
        <div class="campo"><label>Gravedad</label><select data-p="gravity"><option value="1">Normal</option><option value="-1">Invertida</option></select></div>`;
    }
    box.innerHTML = html;
    box.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-p]').forEach(inp => {
      const k = inp.dataset.p!;
      const fallback: Record<string, unknown> = { mode: this.level.meta.mode, speed: this.level.meta.speed, gravity: 1, target: 'bg', color: '#2a1050', index: 0 };
      inp.value = String(o.props?.[k] ?? fallback[k]);
      inp.addEventListener('change', () => {
        this.snapshot();
        const v = k === 'index' || k === 'gravity' ? Number(inp.value) : inp.value;
        o.props = { ...(o.props ?? {}), [k]: v };
        this.changed();
      });
    });
  }

  // ---------- Configuración ----------
  private openSettings() {
    const m = this.level.meta;
    const isFile = m.songId.startsWith('file:');
    modal(`
      <h3>Configuración del nivel</h3>
      <div class="campo"><label>Nombre</label><input data-f="name" maxlength="60" value="${esc(m.name)}"></div>
      <div class="campo"><label>Autor</label><input data-f="author" maxlength="40" value="${esc(m.author)}"></div>
      <div class="campo"><label>Música</label><select data-f="song">
        ${SONGS.map(s => `<option value="${s.id}" ${s.id === m.songId ? 'selected' : ''}>${esc(s.name)} · ${s.bpm} BPM</option>`).join('')}
        <option value="file" ${isFile ? 'selected' : ''}>Archivo propio (assets/music)…</option>
      </select></div>
      <div class="campo"><label>Archivo de música (si elegiste "archivo propio")</label><input data-f="file" placeholder="mi-cancion.mp3" value="${isFile ? esc(m.songId.slice(5)) : ''}"></div>
      <div class="campos-2">
        <div class="campo"><label>Velocidad inicial</label><select data-f="speed">${SPEEDS.map(s => `<option value="${s}" ${s === m.speed ? 'selected' : ''}>${SPEED_LABEL[s]}</option>`).join('')}</select></div>
        <div class="campo"><label>Modo inicial</label><select data-f="mode">${MODES.map(x => `<option value="${x}" ${x === m.mode ? 'selected' : ''}>${MODE_LABEL[x]}</option>`).join('')}</select></div>
        <div class="campo"><label>Color de fondo</label><input type="color" data-f="bg" value="${normHex(m.colors.bg)}"></div>
        <div class="campo"><label>Color del suelo</label><input type="color" data-f="ground" value="${normHex(m.colors.ground)}"></div>
      </div>
      <div class="campo"><label>Descripción</label><textarea data-f="desc" rows="2" maxlength="300">${esc(m.description ?? '')}</textarea></div>
      <p style="color:var(--suave);font-size:.85rem">Estado: ${m.verified ? '✔ verificado' : 'sin verificar'} · ${this.level.objects.length} objetos</p>
      <div class="fila-botones"><button class="btn" data-a="ok">Guardar</button><button class="btn btn-sec" data-a="cancelar">Cancelar</button></div>`,
    (act, box) => {
      if (act !== 'ok') return;
      const v = (f: string) => (box.querySelector(`[data-f="${f}"]`) as HTMLInputElement).value;
      const song = v('song');
      const before = JSON.stringify(m);
      m.name = v('name').trim() || 'Mi nivel';
      m.author = v('author').trim() || profile.name;
      m.songId = song === 'file' ? 'file:' + (v('file').trim() || 'cancion.mp3') : song;
      m.speed = v('speed') as SpeedKey;
      m.mode = v('mode') as Mode;
      m.colors = { bg: v('bg'), ground: v('ground') };
      m.description = v('desc').trim();
      const verified = m.verified;
      if (before !== JSON.stringify({ ...m, verified })) this.changed();
      this.save(false);
    });
  }

  // ---------- Probar / verificar ----------
  private play(verify: boolean) {
    this.save(false);
    const sp = verify ? undefined : this.startPos();
    const level = structuredClone(this.level);
    this.screen.classList.add('oculto');
    const holder = el('div', 'pantalla');
    this.root.appendChild(holder);
    const back = () => {
      this.session = null;
      holder.remove();
      this.screen.classList.remove('oculto');
    };
    this.session = new GameSession(holder, {
      level,
      practiceAllowed: !verify,
      start: sp ? {
        x: sp.x, y: sp.y,
        mode: (sp.props?.mode as Mode) ?? undefined,
        speed: (sp.props?.speed as SpeedKey) ?? undefined,
        gravity: Number(sp.props?.gravity) === -1 ? -1 : 1,
      } : undefined,
      onExit: back,
      overlayHtml: () => verify ? '<p style="color:var(--verde);font-weight:800">✔ Nivel verificado: ya se puede publicar y usar online.</p>' : '',
      onComplete: info => {
        if (verify && !info.practice) {
          this.level.meta.verified = true;
          this.save(false);
        }
      },
    });
    if (verify) toast('Verificación: completa el nivel de principio a fin, sin checkpoints.');
  }

  /** La línea de inicio más a la derecha que esté a la izquierda del centro de la vista (o la última). */
  private startPos(): LevelObject | undefined {
    const sps = this.level.objects.filter(o => o.type === 'start-pos').sort((a, b) => a.x - b.x);
    if (!sps.length) return undefined;
    const sel = sps.find(o => this.selected.has(o.id));
    return sel ?? sps[sps.length - 1];
  }

  private save(notify: boolean) {
    clearTimeout(this.saveTimer);
    saveMyLevel(this.key, this.level);
    if (notify) toast('Guardado en este navegador.');
  }

  // ---------- Dibujo ----------
  private frame = () => {
    this.raf = requestAnimationFrame(this.frame);
    if (this.session) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    this.dpr = dpr;
    const w = Math.round(this.canvas.clientWidth * dpr), h = Math.round(this.canvas.clientHeight * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    const ctx = this.ctx;
    const cam = this.camera();
    const t = performance.now() / 1000;
    drawBackground(ctx, cam, this.level.meta.colors.bg, this.level.meta.colors.ground, 0, t, false);
    this.drawGrid(cam);
    if (this.dirtySort) { this.sorted = [...this.level.objects].sort((a, b) => a.x - b.x); this.dirtySort = false; }
    drawObjects(ctx, cam, this.sorted, { t, beat: 0, editor: true, selected: this.selected });

    // Línea de inicio del nivel
    ctx.strokeStyle = 'rgba(93,255,138,.6)';
    ctx.lineWidth = 2;
    const x0 = (0 - cam.x) * cam.scale;
    ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0, cam.h); ctx.stroke();

    // Vista previa del objeto a colocar
    if (this.tool === 'colocar' && this.mouse.inside && !this.drag) {
      const def = getDef(this.current);
      if (def) {
        ctx.globalAlpha = 0.5;
        drawObject(ctx, cam, { id: -1, type: this.current, x: Math.floor(this.mouse.wx), y: Math.floor(this.mouse.wy), rot: 0, flipX: false, flipY: false, props: def.defaultProps }, def, { t, beat: 0, editor: true });
        ctx.globalAlpha = 1;
      }
    }
    // Caja de selección
    if (this.drag?.kind === 'box' && this.drag.moved) {
      const ax = (this.drag.wx - cam.x) * cam.scale, ay = cam.h - (this.drag.wy - cam.y) * cam.scale;
      const bx = (this.mouse.wx - cam.x) * cam.scale, by = cam.h - (this.mouse.wy - cam.y) * cam.scale;
      ctx.fillStyle = 'rgba(93,255,138,.1)';
      ctx.strokeStyle = '#5dff8a';
      ctx.setLineDash([6, 4]);
      ctx.fillRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
      ctx.strokeRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
      ctx.setLineDash([]);
    }
    const status = this.screen.querySelector('.editor-estado')!;
    status.textContent = `${this.level.meta.name} · ${this.level.objects.length} objetos · x ${Math.floor(this.mouse.wx)} y ${Math.floor(this.mouse.wy)} · zoom ${Math.round(this.cam.zoom * 100)}% · ${this.level.meta.verified ? '✔ verificado' : 'sin verificar'} · clic derecho: mover vista · rueda: zoom`;
  };

  private drawGrid(cam: Camera) {
    const ctx = this.ctx;
    const s = cam.scale;
    ctx.lineWidth = 1;
    const startX = Math.floor(cam.x), endX = Math.ceil(cam.x + cam.w / s);
    const startY = Math.floor(cam.y), endY = Math.ceil(cam.y + cam.h / s);
    for (let x = startX; x <= endX; x++) {
      ctx.strokeStyle = x % 10 === 0 ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.06)';
      const px = Math.round((x - cam.x) * s) + 0.5;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, cam.h); ctx.stroke();
      if (x % 10 === 0 && s > 12) {
        ctx.fillStyle = 'rgba(255,255,255,.35)';
        ctx.font = `${Math.round(11 * this.dpr)}px system-ui`;
        ctx.fillText(String(x), px + 3, cam.h - (0 - cam.y) * s + 14 * this.dpr);
      }
    }
    for (let y = startY; y <= endY; y++) {
      ctx.strokeStyle = y === 0 ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.06)';
      const py = Math.round(cam.h - (y - cam.y) * s) + 0.5;
      ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(cam.w, py); ctx.stroke();
    }
  }
}

const round2 = (n: number) => Math.round(n * 2) / 2;
const avg = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length;
function normHex(c: string) {
  return c.length === 4 ? '#' + c.slice(1).split('').map(x => x + x).join('') : c;
}
