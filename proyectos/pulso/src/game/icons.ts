// Íconos geométricos originales para cada modo. Cada modo tiene 8 diseños:
// la forma base depende del modo y el diseño interior del índice elegido.
import type { Mode } from '../engine/types.ts';

export const ICON_COUNT = 8;
export const ICON_NAMES = ['Liso', 'Núcleo', 'Cruz', 'Ojo', 'Rombo', 'Rayas', 'Puntos', 'Flecha'];

/**
 * Dibuja el ícono centrado en (0,0) con tamaño `s` (lado de la hitbox en px).
 * `t` es el tiempo en segundos (para animaciones como las patas del robot).
 */
export function drawIcon(ctx: CanvasRenderingContext2D, mode: Mode, index: number, c1: string, c2: string, s: number, t = 0) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(1.5, s * 0.07);
  ctx.strokeStyle = '#0a0f1a';
  switch (mode) {
    case 'cube': {
      const h = s / 2;
      shape(ctx, () => ctx.rect(-h, -h, s, s), c1, c2, index, s);
      break;
    }
    case 'ball': {
      shape(ctx, () => ctx.arc(0, 0, s / 2, 0, Math.PI * 2), c1, c2, index, s);
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.18, 0, Math.PI * 2);
      ctx.fillStyle = c2;
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'ship': {
      const w = s * 1.5, hh = s * 0.5;
      shape(ctx, () => {
        ctx.moveTo(w * 0.55, 0);
        ctx.lineTo(-w * 0.35, -hh);
        ctx.lineTo(-w * 0.5, -hh * 0.4);
        ctx.lineTo(-w * 0.3, 0);
        ctx.lineTo(-w * 0.5, hh * 0.4);
        ctx.lineTo(-w * 0.35, hh);
        ctx.closePath();
      }, c1, c2, index, s);
      // cabina
      ctx.beginPath();
      ctx.ellipse(w * 0.05, -hh * 0.15, s * 0.22, s * 0.14, 0, 0, Math.PI * 2);
      ctx.fillStyle = c2;
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'ufo': {
      // cúpula
      ctx.beginPath();
      ctx.ellipse(0, -s * 0.12, s * 0.3, s * 0.3, 0, Math.PI, 0);
      ctx.fillStyle = c2;
      ctx.globalAlpha = 0.9;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.stroke();
      shape(ctx, () => ctx.ellipse(0, s * 0.08, s * 0.62, s * 0.24, 0, 0, Math.PI * 2), c1, c2, index, s);
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.arc(i * s * 0.3, s * 0.1, s * 0.05, 0, Math.PI * 2);
        ctx.fillStyle = Math.sin(t * 8 + i) > 0 ? '#ffffff' : c2;
        ctx.fill();
      }
      break;
    }
    case 'wave': {
      const w = s * 1.3;
      shape(ctx, () => {
        ctx.moveTo(w * 0.55, 0);
        ctx.lineTo(-w * 0.45, -s * 0.55);
        ctx.lineTo(-w * 0.2, 0);
        ctx.lineTo(-w * 0.45, s * 0.55);
        ctx.closePath();
      }, c1, c2, index, s);
      break;
    }
    case 'robot': {
      const h = s / 2;
      // patas animadas
      const step = Math.sin(t * 18) * s * 0.12;
      ctx.fillStyle = c2;
      ctx.fillRect(-h * 0.7 + step * 0.5, h * 0.55, s * 0.22, s * 0.3);
      ctx.strokeRect(-h * 0.7 + step * 0.5, h * 0.55, s * 0.22, s * 0.3);
      ctx.fillRect(h * 0.25 - step * 0.5, h * 0.55, s * 0.22, s * 0.3);
      ctx.strokeRect(h * 0.25 - step * 0.5, h * 0.55, s * 0.22, s * 0.3);
      shape(ctx, () => ctx.roundRect(-h, -h * 1.1, s, s * 0.95, s * 0.12), c1, c2, index, s);
      // visor
      ctx.fillStyle = '#0a0f1a';
      ctx.fillRect(h * 0.05, -h * 0.75, h * 0.8, h * 0.35);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(h * 0.45, -h * 0.68, h * 0.25, h * 0.2);
      break;
    }
  }
  ctx.restore();
}

/** Rellena la forma con c1, dibuja el patrón interior con c2 y el contorno. */
function shape(ctx: CanvasRenderingContext2D, path: () => void, c1: string, c2: string, index: number, s: number) {
  ctx.beginPath();
  path();
  ctx.fillStyle = c1;
  ctx.fill();
  ctx.save();
  ctx.clip();
  pattern(ctx, index, c2, s);
  ctx.restore();
  ctx.beginPath();
  path();
  ctx.stroke();
}

function pattern(ctx: CanvasRenderingContext2D, index: number, c: string, s: number) {
  const h = s / 2;
  ctx.fillStyle = c;
  ctx.strokeStyle = c;
  switch (index % ICON_COUNT) {
    case 0: // Liso: borde interior
      ctx.lineWidth = s * 0.12;
      ctx.strokeRect(-h * 0.8, -h * 0.8, s * 0.8, s * 0.8);
      break;
    case 1: // Núcleo
      ctx.fillRect(-h * 0.45, -h * 0.45, s * 0.45, s * 0.45);
      break;
    case 2: // Cruz
      ctx.fillRect(-h, -s * 0.09, s, s * 0.18);
      ctx.fillRect(-s * 0.09, -h, s * 0.18, s);
      break;
    case 3: // Ojo
      ctx.fillRect(-h * 0.6, -h * 0.4, s * 0.22, s * 0.3);
      ctx.fillRect(h * 0.2, -h * 0.4, s * 0.22, s * 0.3);
      ctx.fillRect(-h * 0.5, h * 0.3, s * 0.5, s * 0.1);
      break;
    case 4: // Rombo
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.7); ctx.lineTo(h * 0.7, 0); ctx.lineTo(0, h * 0.7); ctx.lineTo(-h * 0.7, 0);
      ctx.closePath();
      ctx.fill();
      break;
    case 5: // Rayas diagonales
      ctx.lineWidth = s * 0.1;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * s * 0.3 - s, -s);
        ctx.lineTo(i * s * 0.3 + s, s);
        ctx.stroke();
      }
      break;
    case 6: // Puntos
      for (const [x, y] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45], [0, 0]]) {
        ctx.beginPath();
        ctx.arc(x * h, y * h, s * 0.1, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    case 7: // Flecha
      ctx.beginPath();
      ctx.moveTo(-h * 0.6, -h * 0.6); ctx.lineTo(h * 0.5, 0); ctx.lineTo(-h * 0.6, h * 0.6); ctx.lineTo(-h * 0.2, 0);
      ctx.closePath();
      ctx.fill();
      break;
  }
}
