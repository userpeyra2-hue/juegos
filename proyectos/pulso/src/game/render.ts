// Dibujo con Canvas 2D: fondo, suelo, objetos, jugador y fantasmas. Todo el arte es geométrico.
import { CORRIDOR_HEIGHT, HAZARD_SCALE, INNER_SCALE } from '../engine/constants.ts';
import { playerBox, size } from '../engine/physics.ts';
import type { Box, LevelObject, Mode } from '../engine/types.ts';
import type { World } from '../engine/world.ts';
import { drawIcon } from './icons.ts';
import { getDef, ORB_COLORS, MODE_COLORS, type ObjDef } from './objects.ts';

export interface Camera {
  x: number; // bloque en el borde izquierdo
  y: number; // bloque en el borde inferior
  scale: number; // px por bloque
  w: number;
  h: number;
  mirror: boolean;
}

export const sx = (c: Camera, x: number) => (x - c.x) * c.scale;
export const sy = (c: Camera, y: number) => c.h - (y - c.y) * c.scale;

export interface Visual {
  x: number; y: number; rot: number; mode: Mode; mini: boolean; gravity: 1 | -1;
}

// ---------- utilidades de color ----------
export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const v = h.length === 3 ? h.split('').map(c => c + c).join('') : h.padEnd(6, '0');
  return [parseInt(v.slice(0, 2), 16) || 0, parseInt(v.slice(2, 4), 16) || 0, parseInt(v.slice(4, 6), 16) || 0];
}
export function mixColor(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a), [r2, g2, b2] = hexToRgb(b);
  const m = (x: number, y: number) => Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
  return `#${m(r1, r2)}${m(g1, g2)}${m(b1, b2)}`;
}
const rgba = (hex: string, a: number) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
};

// ---------- fondo ----------
export function drawBackground(ctx: CanvasRenderingContext2D, cam: Camera, bg: string, ground: string, beat: number, t: number, corridor: boolean) {
  const g = ctx.createLinearGradient(0, 0, 0, cam.h);
  g.addColorStop(0, mixColor(bg, '#000000', 0.45));
  g.addColorStop(1, mixColor(bg, '#ffffff', 0.08));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, cam.w, cam.h);

  // Formas de fondo con paralaje
  ctx.save();
  const par = cam.x * cam.scale * 0.12;
  ctx.strokeStyle = rgba('#ffffff', 0.05 + beat * 0.05);
  ctx.lineWidth = 2;
  const size = cam.scale * 4;
  for (let i = -1; i < cam.w / size + 2; i++) {
    const baseX = i * size * 1.6 - (par % (size * 1.6));
    const idx = i + Math.floor(par / (size * 1.6));
    const yy = cam.h * 0.25 + ((idx * 97) % 5) * size * 0.35;
    const s = size * (0.6 + ((idx * 31) % 3) * 0.2) * (1 + beat * 0.04);
    ctx.save();
    ctx.translate(baseX, yy);
    ctx.rotate(((idx % 4) * Math.PI) / 8 + t * 0.05);
    ctx.strokeRect(-s / 2, -s / 2, s, s);
    ctx.restore();
  }
  ctx.restore();

  // Suelo
  const gy = sy(cam, 0);
  if (gy < cam.h) {
    const gg = ctx.createLinearGradient(0, gy, 0, cam.h);
    gg.addColorStop(0, mixColor(ground, '#000000', 0.2));
    gg.addColorStop(1, mixColor(ground, '#000000', 0.7));
    ctx.fillStyle = gg;
    ctx.fillRect(0, gy, cam.w, cam.h - gy);
    groundLine(ctx, cam, gy, ground, beat);
    // marcas del suelo
    ctx.strokeStyle = rgba('#ffffff', 0.06);
    const step = cam.scale * 4;
    const off = (cam.x * cam.scale) % step;
    for (let x = -off; x < cam.w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, gy + 4);
      ctx.lineTo(x - cam.scale, cam.h);
      ctx.stroke();
    }
  }
  if (corridor) {
    const cy = sy(cam, CORRIDOR_HEIGHT);
    if (cy > 0) {
      ctx.fillStyle = mixColor(ground, '#000000', 0.45);
      ctx.fillRect(0, 0, cam.w, cy);
      groundLine(ctx, cam, cy, ground, beat);
    }
  }
}

function groundLine(ctx: CanvasRenderingContext2D, cam: Camera, y: number, color: string, beat: number) {
  const line = ctx.createLinearGradient(0, 0, cam.w, 0);
  const bright = mixColor(color, '#ffffff', 0.6);
  line.addColorStop(0, rgba(bright, 0));
  line.addColorStop(0.5, rgba(bright, 0.9));
  line.addColorStop(1, rgba(bright, 0));
  ctx.fillStyle = line;
  ctx.fillRect(0, y - 1.5, cam.w, 3 + beat * 1.5);
}

// ---------- objetos ----------
export interface ObjectDrawOptions {
  t: number;
  beat: number;
  editor?: boolean;
  used?: (o: LevelObject) => boolean;
  selected?: Set<number>;
}

/** Dibuja los objetos visibles. `objects` debe estar ordenado por x. */
export function drawObjects(ctx: CanvasRenderingContext2D, cam: Camera, objects: LevelObject[], opt: ObjectDrawOptions) {
  const minX = cam.x - 3, maxX = cam.x + cam.w / cam.scale + 1;
  // búsqueda binaria del primer objeto visible
  let lo = 0, hi = objects.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (objects[mid].x < minX) lo = mid + 1; else hi = mid;
  }
  const layers: [LevelObject, ObjDef][][] = [[], [], [], []];
  for (let i = lo; i < objects.length && objects[i].x <= maxX; i++) {
    const o = objects[i];
    const def = getDef(o.type);
    if (!def) continue;
    const layer = def.kind === 'deco' ? 0 : def.kind === 'solid' ? 1 : def.kind === 'portal' || def.kind === 'trigger' || def.kind === 'start' ? 3 : 2;
    layers[layer].push([o, def]);
  }
  for (const layer of layers) for (const [o, def] of layer) drawObject(ctx, cam, o, def, opt);
}

export function drawObject(ctx: CanvasRenderingContext2D, cam: Camera, o: LevelObject, def: ObjDef, opt: ObjectDrawOptions) {
  if ((def.kind === 'trigger' || def.kind === 'start') && !opt.editor) return;
  const s = cam.scale;
  const used = opt.used?.(o) ?? false;
  const color = typeof o.props?.color === 'string' && def.kind !== 'trigger' ? (o.props.color as string) : def.color;
  ctx.save();
  // Centro del objeto en pantalla y transformaciones (rotación horaria, espejos)
  const cx = sx(cam, o.x + def.w / 2), cy = sy(cam, o.y + def.h / 2);
  ctx.translate(cx, cy);
  ctx.rotate((o.rot * Math.PI) / 180);
  ctx.scale(o.flipX ? -1 : 1, o.flipY ? -1 : 1);
  const w = def.w * s, h = def.h * s;
  const x0 = -w / 2, y0 = -h / 2;
  ctx.lineJoin = 'round';

  switch (def.kind) {
    case 'solid': {
      ctx.fillStyle = rgba(mixColor(color, '#000000', 0.75), 0.92);
      ctx.fillRect(x0, y0, w, h);
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.5, s * 0.07);
      ctx.strokeRect(x0 + 1, y0 + 1, w - 2, h - 2);
      if (o.type === 'block-grid') {
        ctx.strokeStyle = rgba(color, 0.35);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y0); ctx.lineTo(0, y0 + h); ctx.moveTo(x0, 0); ctx.lineTo(x0 + w, 0);
        ctx.stroke();
      } else if (o.type === 'block-glow') {
        const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.7);
        gr.addColorStop(0, rgba(color, 0.35 + opt.beat * 0.2));
        gr.addColorStop(1, rgba(color, 0));
        ctx.fillStyle = gr;
        ctx.fillRect(x0, y0, w, h);
      } else if (def.h >= 1) {
        ctx.strokeStyle = rgba(color, 0.3);
        ctx.lineWidth = 1;
        ctx.strokeRect(x0 + w * 0.25, y0 + h * 0.25, w * 0.5, h * 0.5);
      }
      break;
    }
    case 'spike': {
      const grad = ctx.createLinearGradient(0, y0, 0, y0 + h);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(1, '#3a4256');
      ctx.fillStyle = o.type === 'spike-row' ? '#161c2a' : '#0d1220';
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.5, s * 0.06);
      if (o.type === 'spike-row') {
        ctx.beginPath();
        const n = 4;
        ctx.moveTo(x0, y0 + h);
        for (let i = 0; i < n; i++) {
          ctx.lineTo(x0 + (w / n) * (i + 0.5), y0);
          ctx.lineTo(x0 + (w / n) * (i + 1), y0 + h);
        }
        ctx.closePath();
      } else {
        ctx.beginPath();
        ctx.moveTo(x0 + w * 0.08, y0 + h);
        ctx.lineTo(0, y0);
        ctx.lineTo(x0 + w * 0.92, y0 + h);
        ctx.closePath();
      }
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, y0 + h * 0.2);
      ctx.lineTo(0, y0 + h * 0.85);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;
      ctx.stroke();
      break;
    }
    case 'saw': {
      const r = w / 2;
      ctx.rotate(opt.t * 6);
      ctx.beginPath();
      const teeth = 12;
      for (let i = 0; i < teeth * 2; i++) {
        const a = (i / (teeth * 2)) * Math.PI * 2;
        const rr = i % 2 === 0 ? r : r * 0.78;
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = '#1a0a12';
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.5, s * 0.06);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      break;
    }
    case 'portal': {
      ctx.globalAlpha = used ? 0.45 : 1;
      ctx.shadowColor = color;
      ctx.shadowBlur = s * 0.5;
      ctx.strokeStyle = color;
      ctx.lineWidth = s * 0.16;
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.32, h * 0.5 - s * 0.08, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.lineWidth = s * 0.05;
      ctx.strokeStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.18, h * 0.5 - s * 0.25, 0, 0, Math.PI * 2);
      ctx.stroke();
      // símbolo del portal
      const p = def.portal!;
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.round(s * 0.55)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let label = '';
      if (p.gravity) label = p.gravity > 0 ? '▼' : '▲';
      else if (p.speed) label = { slow: '‹', normal: '›', fast: '»', faster: '⋙', extreme: '⇶' }[p.speed];
      else if (p.mini !== undefined) label = p.mini ? '•' : '●';
      else if (p.mirror !== undefined) label = p.mirror ? '⇄' : '⇆';
      if (label) ctx.fillText(label, 0, 0);
      else if (p.mode) {
        ctx.save();
        ctx.scale(0.5, 0.5);
        drawIcon(ctx, p.mode, 0, MODE_COLORS[p.mode], '#ffffff', s, opt.t);
        ctx.restore();
      }
      break;
    }
    case 'orb': {
      const r = w * 0.38;
      const pulse = 1 + Math.sin(opt.t * 6) * 0.06 + opt.beat * 0.08;
      ctx.globalAlpha = used ? 0.35 : 1;
      ctx.shadowColor = color;
      ctx.shadowBlur = s * 0.6;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, r * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = rgba(color, 0.6);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.45 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = rgba('#ffffff', 0.7);
      ctx.beginPath();
      ctx.arc(-r * 0.3, -r * 0.3, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      if (def.orb === 'blue' || def.orb === 'green') {
        ctx.fillStyle = '#0a0f1a';
        ctx.font = `bold ${Math.round(s * 0.4)}px system-ui`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⇅', 0, 1);
      }
      break;
    }
    case 'pad': {
      ctx.globalAlpha = used ? 0.5 : 1;
      ctx.shadowColor = color;
      ctx.shadowBlur = s * 0.5;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, y0 + h, w * 0.42, h * 1.1, 0, Math.PI, 0);
      ctx.fill();
      ctx.shadowBlur = 0;
      break;
    }
    case 'coin': {
      if (used) break;
      const r = w * 0.42;
      ctx.rotate(Math.sin(opt.t * 2) * 0.3);
      ctx.shadowColor = '#ffd700';
      ctx.shadowBlur = s * 0.5;
      ctx.fillStyle = '#ffd700';
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#b8860b';
      star(ctx, r * 0.6);
      break;
    }
    case 'deco': {
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = color;
      ctx.fillStyle = rgba(color, 0.25);
      ctx.lineWidth = 2;
      ctx.beginPath();
      switch (def.deco) {
        case 'circle': ctx.arc(0, 0, w * 0.35, 0, Math.PI * 2); ctx.fill(); break;
        case 'ring': ctx.arc(0, 0, w * 0.4, 0, Math.PI * 2); ctx.stroke(); break;
        case 'diamond': ctx.moveTo(0, y0); ctx.lineTo(w / 2, 0); ctx.lineTo(0, -y0); ctx.lineTo(x0, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); break;
        case 'bar': ctx.fillRect(x0, y0, w, h); break;
        case 'chevron': ctx.moveTo(x0 + w * 0.2, y0 + h * 0.15); ctx.lineTo(w * 0.25, 0); ctx.lineTo(x0 + w * 0.2, -y0 - h * 0.15); ctx.stroke(); break;
      }
      break;
    }
    case 'trigger': {
      const c = typeof o.props?.color === 'string' ? (o.props.color as string) : '#ffffff';
      ctx.fillStyle = c;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#000';
      ctx.font = `bold ${Math.round(s * 0.35)}px system-ui`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(o.props?.target === 'ground' ? 'S' : 'F', 0, 1);
      ctx.restore();
      // línea vertical para ver dónde se activa
      ctx.save();
      ctx.strokeStyle = rgba(c, 0.5);
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, cam.h);
      ctx.stroke();
      break;
    }
    case 'start': {
      ctx.fillStyle = rgba(color, 0.25);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.fillRect(x0, y0, w, h);
      ctx.strokeRect(x0, y0, w, h);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x0 + w * 0.3, y0 + h * 0.3); ctx.lineTo(x0 + w * 0.75, 0); ctx.lineTo(x0 + w * 0.3, -y0 - h * 0.3);
      ctx.fill();
      break;
    }
  }
  if (opt.selected?.has(o.id)) {
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#00ff9d';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(x0 - 2, y0 - 2, w + 4, h + 4);
  }
  ctx.restore();
}

function star(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
}

// ---------- jugador ----------
export function drawPlayer(ctx: CanvasRenderingContext2D, cam: Camera, v: Visual, icon: number, c1: string, c2: string, t: number, alpha = 1) {
  const [w, h] = size(v);
  const px = sx(cam, v.x + w / 2), py = sy(cam, v.y + h / 2);
  const base = cam.scale * (v.mini ? 0.6 : 1);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(px, py);
  if (v.gravity < 0 && (v.mode === 'ship' || v.mode === 'ufo' || v.mode === 'robot' || v.mode === 'wave')) ctx.scale(1, -1);
  ctx.rotate(((v.gravity < 0 && v.mode !== 'cube' && v.mode !== 'ball' ? -v.rot : v.rot) * Math.PI) / 180);
  if (alpha >= 1) {
    ctx.shadowColor = c1;
    ctx.shadowBlur = base * 0.4;
  }
  drawIcon(ctx, v.mode, icon, c1, c2, base, t);
  ctx.restore();
}

export function drawHitboxes(ctx: CanvasRenderingContext2D, cam: Camera, world: World, player?: Parameters<typeof playerBox>[0]) {
  const rect = (b: Box, c: string) => {
    ctx.strokeStyle = c;
    ctx.strokeRect(sx(cam, b.x0), sy(cam, b.y1), (b.x1 - b.x0) * cam.scale, (b.y1 - b.y0) * cam.scale);
  };
  ctx.save();
  ctx.lineWidth = 1;
  const x0 = cam.x - 2, x1 = cam.x + cam.w / cam.scale + 2;
  for (const i of world.solidsNear(x0, x1)) rect(world.solids[i], '#4dc3ff');
  for (const i of world.hazardsNear(x0, x1)) {
    const hz = world.hazards[i];
    if (hz.circle) {
      ctx.strokeStyle = '#ff4d4d';
      ctx.beginPath();
      ctx.arc(sx(cam, hz.circle.cx), sy(cam, hz.circle.cy), hz.circle.r * cam.scale, 0, Math.PI * 2);
      ctx.stroke();
    } else rect(hz.box, '#ff4d4d');
  }
  for (const i of world.interactivesNear(x0, x1)) rect(world.interactives[i].box, '#5dff8a');
  if (player) {
    rect(playerBox(player), '#ffffff');
    rect(playerBox(player, HAZARD_SCALE), '#ff4d4d');
    rect(playerBox(player, INNER_SCALE), '#ffe14d');
  }
  ctx.restore();
}

export const orbColor = ORB_COLORS;
