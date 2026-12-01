// Una partida de un nivel: bucle con timestep fijo sincronizado con el reloj de audio,
// intentos, modo práctica con checkpoints, cámara, partículas, HUD y pantallas de pausa/fin.
import { music } from '../audio/music.ts';
import { CORRIDOR_HEIGHT, MODE_PARAMS, TPS } from '../engine/constants.ts';
import { Input } from '../engine/input.ts';
import { cloneState, createPlayer, size, step, type StartOptions } from '../engine/physics.ts';
import type { LevelData, LevelObject, Mode, PlayerState } from '../engine/types.ts';
import { World } from '../engine/world.ts';
import { getRecord, profile, settings, updateRecord } from '../storage.ts';
import { keyLabel, t as tr } from '../i18n.ts';
import { drawBackground, drawHitboxes, drawObjects, drawPlayer, mixColor, sx, sy, type Camera, type Visual } from './render.ts';

export interface Ghost {
  id: string;
  name: string;
  c1: string;
  c2: string;
  icons: Record<Mode, number>;
  visual: Visual | null;
  dead?: boolean;
}

export interface SessionOptions {
  level: LevelData;
  recordKey?: string; // null = no guardar récords (p. ej. probando en el editor)
  practice?: boolean;
  practiceAllowed?: boolean;
  start?: StartOptions;
  canPause?: boolean;
  onExit?: () => void;
  onComplete?: (info: { attempts: number; practice: boolean; coins: number }) => void;
  // Hooks para el multijugador
  onState?: (s: PlayerState) => void;
  onDeath?: (tick: number, percent: number) => void;
  onCheckpoint?: (tick: number) => void;
  onAttempt?: (attempt: number) => void;
  deathlink?: boolean; // si es true, el reinicio tras morir lo decide el host
  overlayHtml?: () => string;
}

interface Checkpoint { state: PlayerState; musicT: number }
interface Particle { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number }

const VISIBLE_ROWS = 11.5;

export class GameSession {
  readonly world: World;
  readonly level: LevelData;
  state!: PlayerState;
  attempts = 0;
  practice: boolean;
  private opts: SessionOptions;
  private root: HTMLElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private input: Input;
  private hud: HTMLElement;
  private overlay: HTMLElement;
  private objects: LevelObject[];
  private slotById = new Map<number, number>();
  private checkpoints: Checkpoint[] = [];
  private musicStart = 0;
  private prev = { x: 0, y: 0, rot: 0 };
  private cam: Camera = { x: 0, y: 0, scale: 40, w: 0, h: 0, mirror: false };
  private camYInit = false;
  private particles: Particle[] = [];
  private trail: { x: number; y: number }[] = [];
  private deathTimer = -1;
  private waitingReset = false;
  private paused = false;
  private finished = false;
  private raf = 0;
  private lastFrame = performance.now();
  private fps = 0;
  private lastSend = 0;
  private bgShown = '';
  private groundShown = '';
  private startX: number;
  ghosts: Ghost[] = [];
  ghostOpacity = 0.45;
  showGhostNames = true;
  showGhostIcons = true;

  constructor(container: HTMLElement, opts: SessionOptions) {
    this.opts = opts;
    this.level = opts.level;
    this.world = new World(opts.level);
    this.practice = !!opts.practice;
    this.objects = [...opts.level.objects].sort((a, b) => a.x - b.x);
    for (const it of this.world.interactives) this.slotById.set(it.obj.id, it.slot);
    this.startX = opts.start?.x ?? 0;

    this.root = document.createElement('div');
    this.root.className = 'game';
    this.root.innerHTML = `
      <canvas class="game-canvas"></canvas>
      <div class="hud">
        <div class="progreso"><div class="progreso-barra"><i></i></div><span class="pct">0%</span></div>
        <div class="hud-der">
          <span class="fps"></span>
          <button class="hud-btn" data-a="pausa" title="Pausa (Esc)">❚❚</button>
        </div>
        <div class="practica-info"></div>
      </div>
      <div class="overlay oculto"></div>`;
    container.appendChild(this.root);
    this.canvas = this.root.querySelector('canvas')!;
    this.ctx = this.canvas.getContext('2d')!;
    this.hud = this.root.querySelector('.hud')!;
    this.overlay = this.root.querySelector('.overlay')!;
    this.input = new Input(this.canvas);
    this.input.onKey = (code, e) => this.onKey(code, e);
    this.hud.querySelector('[data-a="pausa"]')!.addEventListener('click', () => this.togglePause());
    this.overlay.addEventListener('click', e => this.onOverlayClick(e));
    window.addEventListener('resize', this.resize);
    this.resize();
    this.startAttempt();
    this.raf = requestAnimationFrame(this.frame);
  }

  // ---------- Intentos ----------
  startAttempt() {
    this.deathTimer = -1;
    this.waitingReset = false;
    this.particles = [];
    this.trail = [];
    const cp = this.practice ? this.checkpoints[this.checkpoints.length - 1] : undefined;
    if (cp) {
      this.state = cloneState(cp.state);
      this.musicStart = cp.musicT - (cp.state.tick) / TPS;
    } else {
      this.state = createPlayer(this.world, this.opts.start);
      // La canción arranca en el punto que corresponde a esta x (teniendo en cuenta los portales de velocidad)
      this.musicStart = this.world.timeAtX(this.startX);
    }
    this.prev = { x: this.state.x, y: this.state.y, rot: this.state.rot };
    this.attempts++;
    if (!this.practice && this.opts.recordKey) updateRecord(this.opts.recordKey, r => { r.attempts++; });
    void music.play(this.level.meta.songId, this.musicStart + this.state.tick / TPS);
    this.input.reset();
    this.updatePracticeInfo();
    this.opts.onAttempt?.(this.attempts);
  }

  /** Reinicio forzado (deathlink / host). */
  forceReset() {
    if (this.finished) return;
    this.startAttempt();
  }

  private die() {
    const s = this.state;
    music.stop();
    music.sfx('death');
    const [w, h] = size(s);
    for (let i = 0; i < 36; i++) {
      const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 9;
      this.particles.push({
        x: s.x + w / 2, y: s.y + h / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
        life: 0.5 + Math.random() * 0.4, color: i % 2 ? profile.color1 : profile.color2, size: 0.12 + Math.random() * 0.2,
      });
    }
    const pct = this.percent();
    if (this.opts.recordKey) {
      updateRecord(this.opts.recordKey, r => {
        if (this.practice) r.practiceBest = Math.max(r.practiceBest, pct);
        else r.best = Math.max(r.best, pct);
      });
    }
    this.opts.onDeath?.(s.tick, pct);
    if (this.opts.deathlink) this.waitingReset = true; // el host manda el reinicio
    this.deathTimer = 0.45;
  }

  private complete() {
    this.finished = true;
    music.sfx('complete');
    setTimeout(() => music.stop(), 1200);
    const coinsMask = this.state.coins;
    if (this.opts.recordKey) {
      updateRecord(this.opts.recordKey, r => {
        if (this.practice) r.practiceBest = 100;
        else {
          r.best = 100;
          r.completed = true;
          r.coins |= coinsMask;
        }
      });
    }
    const coins = [0, 1, 2].filter(i => coinsMask & (1 << i)).length;
    this.opts.onComplete?.({ attempts: this.attempts, practice: this.practice, coins: coinsMask });
    const rec = this.opts.recordKey ? getRecord(this.opts.recordKey) : null;
    this.showOverlay(`
      <div class="panel-fin">
        <h2>${this.practice ? '¡Práctica completada!' : '¡Nivel completado!'}</h2>
        <p class="grande">${this.level.meta.name}</p>
        <div class="fin-datos">
          <div><b>${this.attempts}</b><span>intentos</span></div>
          <div><b>${'●'.repeat(coins)}${'○'.repeat(Math.max(0, this.world.coinCount - coins))}</b><span>monedas</span></div>
          ${rec ? `<div><b>${rec.attempts}</b><span>intentos totales</span></div>` : ''}
        </div>
        ${this.opts.overlayHtml?.() ?? ''}
        <div class="fila-botones">
          <button class="btn" data-a="reintentar">↻ Otra vez</button>
          <button class="btn btn-sec" data-a="salir">Salir</button>
        </div>
      </div>`);
  }

  percent() {
    return Math.max(0, Math.min(100, Math.floor((this.state.x / this.world.endX) * 100)));
  }

  // ---------- Bucle ----------
  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.1, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.fps = this.fps * 0.9 + (1 / Math.max(dt, 1e-3)) * 0.1;
    let frac = 0;

    // En online (canPause = false) el menú no detiene la simulación
    if ((!this.paused || this.opts.canPause === false) && !this.finished) {
      if (this.deathTimer >= 0) {
        this.deathTimer -= dt;
        if (this.deathTimer < 0 && !this.waitingReset) this.startAttempt();
        else if (this.deathTimer < 0) this.deathTimer = 0;
      } else {
        const songT = music.time() - settings.audioOffsetMs / 1000;
        const exact = (songT - this.musicStart) * TPS; // tick que corresponde al audio
        let target = Math.floor(exact);
        // Si el desfase es enorme (pestaña en segundo plano), resincronizar la música con la física
        if (target - this.state.tick > TPS) {
          void music.play(this.level.meta.songId, this.musicStart + this.state.tick / TPS);
          target = this.state.tick;
        }
        let steps = 0;
        const firstHeld = this.input.consume();
        while (this.state.tick < target && steps < 60 && !this.state.dead && !this.state.won) {
          this.prev.x = this.state.x; this.prev.y = this.state.y; this.prev.rot = this.state.rot;
          step(this.state, this.world, { held: steps === 0 ? firstHeld : this.input.held });
          steps++;
          this.afterStep();
        }
        // Se dibuja entre el tick anterior y el actual (interpolado, ~4 ms de retraso)
        frac = Math.max(0, Math.min(1, exact - this.state.tick));
        if (this.state.dead) { frac = 1; this.die(); }
        else if (this.state.won) { frac = 1; this.complete(); }
        if (this.opts.onState && now - this.lastSend > 40) {
          this.lastSend = now;
          this.opts.onState(this.state);
        }
      }
    }
    this.updateParticles(dt);
    this.render(this.deathTimer >= 0 || this.paused || this.finished ? 1 : frac, dt);
    this.updateHud();
  };

  private afterStep() {
    const s = this.state;
    if ((s.mode === 'wave' || s.mode === 'ship') && s.tick % 4 === 0) {
      const [w, h] = size(s);
      this.trail.push({ x: s.x + w * 0.2, y: s.y + h / 2 });
      if (this.trail.length > 60) this.trail.shift();
    }
    if (s.mode !== 'wave' && s.mode !== 'ship' && this.trail.length) this.trail.shift();
  }

  private updateParticles(dt: number) {
    for (const p of this.particles) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 12 * dt; p.life -= dt;
    }
    this.particles = this.particles.filter(p => p.life > 0);
  }

  private interp(): Visual {
    return this.visualAt(1);
  }

  private visualAt(f: number): Visual {
    const s = this.state;
    return {
      x: this.prev.x + (s.x - this.prev.x) * f,
      y: this.prev.y + (s.y - this.prev.y) * f,
      rot: this.prev.rot + (s.rot - this.prev.rot) * f,
      mode: s.mode, mini: s.mini, gravity: s.gravity,
    };
  }

  private render(frac: number, dt: number) {
    const { ctx, cam } = this;
    const s = this.state;
    const v = this.visualAt(frac);
    const viewW = cam.w / cam.scale, viewH = cam.h / cam.scale;
    cam.x = v.x - viewW * 0.3;
    // Cámara vertical
    let targetY: number;
    if (MODE_PARAMS[s.mode].usesCorridor) targetY = CORRIDOR_HEIGHT / 2 - viewH / 2;
    else {
      targetY = this.cam.y;
      const top = cam.y + viewH * 0.62, bottom = cam.y + viewH * 0.28;
      if (v.y > top) targetY = v.y - viewH * 0.62;
      else if (v.y < bottom) targetY = v.y - viewH * 0.28;
      targetY = Math.max(targetY, -viewH * 0.24);
    }
    if (!this.camYInit) { cam.y = MODE_PARAMS[s.mode].usesCorridor ? targetY : -viewH * 0.24; this.camYInit = true; }
    cam.y += (targetY - cam.y) * Math.min(1, dt * 5);
    cam.mirror = s.mirror;

    // Colores con transición suave (triggers)
    if (!this.bgShown) { this.bgShown = s.bgColor; this.groundShown = s.groundColor; }
    this.bgShown = mixColor(this.bgShown, s.bgColor, Math.min(1, dt * 3));
    this.groundShown = mixColor(this.groundShown, s.groundColor, Math.min(1, dt * 3));

    music.beat *= Math.pow(0.02, dt);
    const t = performance.now() / 1000;
    ctx.save();
    if (cam.mirror) { ctx.translate(cam.w, 0); ctx.scale(-1, 1); }
    drawBackground(ctx, cam, this.bgShown, this.groundShown, music.beat, t, MODE_PARAMS[s.mode].usesCorridor);

    // Texto de intento al inicio, en el mundo
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = `800 ${Math.round(cam.scale * 0.9)}px system-ui, sans-serif`;
    ctx.textAlign = 'left';
    const attemptX = (this.checkpoints.length && this.practice ? this.checkpoints[this.checkpoints.length - 1].state.x : this.startX) + 3;
    ctx.fillText(`${tr('Intento')} ${this.attempts}`, sx(cam, attemptX), sy(cam, 4.5));

    drawObjects(ctx, cam, this.objects, {
      t, beat: music.beat,
      used: o => { const slot = this.slotById.get(o.id); return slot !== undefined && !!s.used[slot]; },
    });

    // Checkpoints (rombos verdes)
    if (this.practice) for (const cp of this.checkpoints) {
      ctx.fillStyle = '#5dff8a';
      const px = sx(cam, cp.state.x + 0.5), py = sy(cam, cp.state.y + 0.5);
      ctx.beginPath();
      ctx.moveTo(px, py - 12); ctx.lineTo(px + 9, py); ctx.lineTo(px, py + 12); ctx.lineTo(px - 9, py);
      ctx.fill();
    }

    // Fantasmas de otros jugadores
    for (const g of this.ghosts) {
      if (!g.visual || g.dead) continue;
      if (this.showGhostIcons) drawPlayer(ctx, cam, g.visual, g.icons[g.visual.mode] ?? 0, g.c1, g.c2, t, this.ghostOpacity);
      if (this.showGhostNames) {
        ctx.save();
        if (cam.mirror) { ctx.translate(cam.w, 0); ctx.scale(-1, 1); }
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.font = `600 ${Math.round(cam.scale * 0.32)}px system-ui`;
        ctx.textAlign = 'center';
        const gx = sx(cam, g.visual.x + 0.5);
        ctx.fillText(g.name, cam.mirror ? cam.w - gx : gx, sy(cam, g.visual.y + 1.6));
        ctx.restore();
      }
    }

    // Estela
    if (this.trail.length > 1 && this.deathTimer < 0) {
      ctx.strokeStyle = profile.color2;
      ctx.lineWidth = cam.scale * (s.mini ? 0.12 : 0.2);
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      for (const p of this.trail) ctx.lineTo(sx(cam, p.x), sy(cam, p.y));
      const [w, h] = size(s);
      ctx.lineTo(sx(cam, v.x + w * 0.3), sy(cam, v.y + h / 2));
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    if (this.deathTimer < 0) drawPlayer(ctx, cam, v, profile.icons[s.mode] ?? 0, profile.color1, profile.color2, t);

    for (const p of this.particles) {
      ctx.globalAlpha = Math.max(0, p.life * 1.6);
      ctx.fillStyle = p.color;
      const ps = p.size * cam.scale;
      ctx.fillRect(sx(cam, p.x) - ps / 2, sy(cam, p.y) - ps / 2, ps, ps);
    }
    ctx.globalAlpha = 1;
    if (settings.showHitboxes) drawHitboxes(ctx, cam, this.world, { ...s, x: v.x, y: v.y });
    ctx.restore();
  }

  private updateHud() {
    const pct = this.percent();
    (this.hud.querySelector('.progreso-barra i') as HTMLElement).style.width = pct + '%';
    this.hud.querySelector('.pct')!.textContent = pct + '%';
    const fps = this.hud.querySelector('.fps')!;
    fps.textContent = settings.showFps ? `${Math.round(this.fps)} FPS` : '';
  }

  private updatePracticeInfo() {
    const el = this.hud.querySelector('.practica-info') as HTMLElement;
    const k = settings.keys;
    el.setAttribute('translate', 'no');
    el.innerHTML = this.practice
      ? `<b>${tr('MODO PRÁCTICA')}</b>` +
        (k.checkpoint ? ` · <kbd>${keyLabel(k.checkpoint)}</kbd> ${tr('poner checkpoint')}` : '') +
        (k.removeCheckpoint ? ` · <kbd>${keyLabel(k.removeCheckpoint)}</kbd> ${tr('borrar')}` : '') +
        ` (${this.checkpoints.length})`
      : '';
  }

  // ---------- Teclas y pausa ----------
  private onKey(code: string, e: KeyboardEvent) {
    const k = settings.keys;
    if (settings.keys.jump.includes(code)) return; // una tecla de salto nunca hace otra cosa
    if (code === 'Escape' || code === k.pause) {
      e.preventDefault();
      if (this.finished) return;
      this.togglePause();
    } else if (code === k.checkpoint && this.practice && !this.state.dead && !this.paused) {
      this.checkpoints.push({ state: cloneState(this.state), musicT: this.musicStart + this.state.tick / TPS });
      music.sfx('checkpoint');
      this.opts.onCheckpoint?.(this.state.tick);
      this.updatePracticeInfo();
    } else if (code === k.removeCheckpoint && this.practice) {
      this.checkpoints.pop();
      this.updatePracticeInfo();
    } else if (code === k.restart && this.paused) {
      this.togglePause();
      this.restartLevel();
    }
  }

  togglePause() {
    if (this.finished) return;
    const canPause = this.opts.canPause !== false;
    this.paused = !this.paused;
    if (this.paused) {
      if (canPause) music.stop();
      this.input.enabled = false;
      const practiceBtn = this.opts.practiceAllowed !== false
        ? `<button class="btn btn-sec" data-a="practica">${this.practice ? 'Salir de práctica' : 'Modo práctica'}</button>` : '';
      const rec = this.opts.recordKey ? getRecord(this.opts.recordKey) : null;
      this.showOverlay(`
        <div class="panel-fin">
          <h2>Pausa</h2>
          <p class="grande">${this.level.meta.name}</p>
          ${rec ? `<div class="barras-record">
            <label>Normal <span class="barra"><i style="width:${rec.best}%"></i></span> ${rec.best}%</label>
            <label>Práctica <span class="barra verde"><i style="width:${rec.practiceBest}%"></i></span> ${rec.practiceBest}%</label>
          </div>` : ''}
          <div class="fila-botones">
            <button class="btn" data-a="seguir">▶ Seguir</button>
            <button class="btn btn-sec" data-a="reintentar">↻ Reiniciar</button>
            ${practiceBtn}
            <button class="btn btn-sec" data-a="salir">Salir</button>
          </div>
        </div>`);
    } else {
      this.hideOverlay();
      this.input.enabled = true;
      this.input.reset();
      if (canPause && this.deathTimer < 0) void music.play(this.level.meta.songId, this.musicStart + this.state.tick / TPS);
    }
  }

  private restartLevel() {
    this.finished = false;
    this.hideOverlay();
    this.input.enabled = true;
    this.startAttempt();
  }

  private onOverlayClick(e: Event) {
    const a = (e.target as HTMLElement).closest('[data-a]')?.getAttribute('data-a');
    if (!a) return;
    music.sfx('click');
    if (a === 'seguir') this.togglePause();
    else if (a === 'reintentar') { this.paused = false; this.restartLevel(); }
    else if (a === 'practica') {
      this.practice = !this.practice;
      this.checkpoints = [];
      this.paused = false;
      this.restartLevel();
    } else if (a === 'salir') this.exit();
  }

  private showOverlay(html: string) {
    this.overlay.innerHTML = html;
    this.overlay.classList.remove('oculto');
  }
  private hideOverlay() { this.overlay.classList.add('oculto'); }

  exit() {
    this.destroy();
    this.opts.onExit?.();
  }

  private resize = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const r = this.root.getBoundingClientRect();
    this.canvas.width = Math.max(1, Math.round(r.width * dpr));
    this.canvas.height = Math.max(1, Math.round(r.height * dpr));
    this.cam.w = this.canvas.width;
    this.cam.h = this.canvas.height;
    this.cam.scale = this.cam.h / VISIBLE_ROWS;
    this.camYInit = false;
  };

  destroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    this.input.dispose();
    music.stop();
    this.root.remove();
  }

  /** Posición visual actual (para el editor). */
  get visual() { return this.interp(); }
}
