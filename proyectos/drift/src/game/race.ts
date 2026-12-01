// Una carrera/sesión: física a 120 Hz fija, vueltas y checkpoints, puntaje, cámaras, efectos,
// sonido, HUD con velocímetro/tacómetro/minimapa, fantasma, IA de tándem, pausa y resultados.
// En el online, el host simula todos los autos (servidor autoritativo) y los demás predicen el suyo.
import * as THREE from 'three';
import { Track } from '../track/track.ts';
import { World } from '../render/world.ts';
import { buildCar, type CarModel } from '../render/carmesh.ts';
import { Particles, Skids } from '../render/effects.ts';
import { environment, fit, getRenderer, shouldDraw } from '../render/renderer.ts';
import { buildParams, computeStats } from '../car/stats.ts';
import { carDef, CARS, engineDef, trackDef } from '../data/index.ts';
import { createState, DT, driftLevel, engineRpm, NO_CONTROLS, stepCar, type CarState, type Controls, type VehicleParams } from '../physics/vehicle.ts';
import { AIDriver, makeRivals } from './racers.ts';
import { collideCars, hitCircles } from '../physics/collide.ts';
import { DriftScore, driftGrade, referenceLap, timeGrade, GRADE_COLORS, type Grade } from './scoring.ts';
import { CameraRig, CAM_MODES, CAM_NAMES } from './camera.ts';
import { GhostRecorder, ghostPose, LeaderAI } from './ai.ts';
import { EngineVoice, TireVoice, sfx, stopMusic, applyVolumes } from '../audio/audio.ts';
import { isHeld, pollDevices, pressed, promptFor, readControls, rumble, setInGame, onDeviceChange } from '../input/input.ts';
import { loadGhost, recordKey, save, saveGhost, saveSettings, settings, updateSave, type Ghost } from '../save.ts';
import { el, esc, modal, closeModal } from '../ui/dom.ts';
import type { GameMode, OwnedCar } from '../types.ts';
import { t as tr } from '../i18n.ts';

// ---------- red ----------
export type GameMsg =
  | { t: 'in'; seq: number; c: number[][] }
  | { t: 'snap'; time: number; cars: { id: string; s: number[]; seq: number }[] }
  | { t: 'st'; id: string; score: number; combo: number; drift: number; lap: number; done: boolean; time: number; tandem: number }
  | { t: 'end'; standings: Standing[] };
export interface Standing { id: string; name: string; score: number; time: number; done: boolean; tandem: number; pos: number }

export interface NetAdapter {
  role: 'host' | 'client';
  localId: string;
  players: { id: string; name: string; car: OwnedCar; slot: number }[];
  collisions: boolean;
  send(msg: GameMsg, fast?: boolean): void;
  onMessage: ((from: string, msg: GameMsg) => void) | null;
  onLeave: ((id: string) => void) | null;
}

export interface RaceConfig {
  trackId: string;
  reversed: boolean;
  mode: GameMode;
  laps: number;
  car: OwnedCar;
  name: string;
  online?: NetAdapter;
  careerLabel?: string;
  /** Dificultad de los rivales de la IA (0..1). */
  difficulty?: number;
  onExit: (result: RaceResult | null, retry: boolean) => void;
}

export interface RaceResult {
  mode: GameMode; trackId: string; reversed: boolean;
  score: number; grade: Grade; time: number; bestLap: number; laps: number;
  tandem: number; clips: number; bestCombo: number; maxAngle: number; finished: boolean;
  standings?: Standing[];
}

// ---------- autos en la sesión ----------
interface Progress { lapsDone: number; nextCp: number; lastCp: number; lapStart: number; laps: number[]; finished: boolean; finishTime: number; wrongWay: number }
interface SimCar {
  id: string;
  name: string;
  owned: OwnedCar;
  params: VehicleParams;
  state: CarState;
  prev: { x: number; y: number; z: number; heading: number };
  controls: Controls;
  model: CarModel;
  progress: Progress;
  kind: 'local' | 'sim' | 'remote'; // local: el tuyo; sim: lo simula este equipo (host); remote: llega por red
  ackSeq: number;
  snaps: { at: number; s: number[] }[];
  voice: EngineVoice | null;
  label: HTMLElement | null;
  status: { score: number; combo: number; drift: number; lap: number; done: boolean; time: number; tandem: number };
  visOffset: THREE.Vector3; // corrección suave después de una reconciliación
  visYaw: number;
  ai: AIDriver | null; // piloto de la IA (carreras)
}

const S_FIELDS = 27;
const SPARK_COLORS = ['#fff6d8', '#4dc3ff', '#ffb84d', '#c86bff'];
export function encodeState(s: CarState): number[] {
  const r = (v: number) => Math.round(v * 1e4) / 1e4;
  return [s.x, s.y, s.z, s.vx, s.vy, s.vz, s.heading, s.yawRate, s.steer, s.engineW, s.gear, s.shiftTimer, s.pendingGear,
    s.clutchIn ? 1 : 0, s.boost, s.temp, s.axS, s.ayS, s.wheels[0].w, s.wheels[1].w, s.wheels[2].w, s.wheels[3].w, s.hint,
    s.grounded ? 1 : 0, s.lastGroundY, s.shiftCool, s.reverseTimer, s.stab, s.driftOn ? 1 : 0, s.driftDir, s.driftCharge, s.boostTime, s.driftT].map(r);
}
export function decodeState(a: number[], into: CarState) {
  if (a.length < S_FIELDS) return;
  [into.x, into.y, into.z, into.vx, into.vy, into.vz, into.heading, into.yawRate, into.steer, into.engineW, into.gear, into.shiftTimer, into.pendingGear] = a;
  into.clutchIn = a[13] === 1;
  [into.boost, into.temp, into.axS, into.ayS] = a.slice(14, 18);
  for (let i = 0; i < 4; i++) into.wheels[i].w = a[18 + i];
  into.hint = a[22]; into.grounded = a[23] === 1; into.lastGroundY = a[24]; into.shiftCool = a[25]; into.reverseTimer = a[26];
  into.stab = a[27] ?? 1; into.driftOn = a[28] === 1;
  into.driftDir = a[29] ?? 0; into.driftCharge = a[30] ?? 0; into.boostTime = a[31] ?? 0; into.driftT = a[32] ?? 1;
}
const packControls = (c: Controls) => [c.throttle, c.brake, c.steer, c.handbrake, c.clutch, c.shiftUp ? 1 : 0, c.shiftDown ? 1 : 0, c.drift ?? 0].map(v => Math.round(v * 100) / 100);
const unpackControls = (a: number[]): Controls => ({ throttle: a[0], brake: a[1], steer: a[2], handbrake: a[3], clutch: a[4], shiftUp: a[5] === 1, shiftDown: a[6] === 1, drift: a[7] ?? 0 });

export const MODE_NAMES: Record<GameMode, string> = {
  free: 'Drift libre', timeattack: 'Contrarreloj', driftattack: 'Ataque de drift', tandem: 'Tándem contra la IA', race: 'Carrera', battle: 'Batalla de drift',
};

const fmtTime = (s: number) => {
  if (!isFinite(s) || s <= 0) return '--:--.---';
  const m = Math.floor(s / 60), sec = s - m * 60;
  return `${m}:${sec < 10 ? '0' : ''}${sec.toFixed(3)}`;
};
export { fmtTime };

export class RaceSession {
  private cfg: RaceConfig;
  private root: HTMLElement;
  private track: Track;
  private world: World;
  private rig: CameraRig;
  private cars: SimCar[] = [];
  private me!: SimCar;
  private particles: Particles;
  private skids: Skids;
  private tire: TireVoice | null = null;
  private score: DriftScore;
  private leader: LeaderAI | null = null;
  private leaderModel: CarModel | null = null;
  private ghost: Ghost | null = null;
  private ghostModel: CarModel | null = null;
  private recorder = new GhostRecorder();
  private headlight: THREE.SpotLight | null = null;
  private hud!: Record<string, HTMLElement>;
  private tacho!: HTMLCanvasElement;
  private minimap!: HTMLCanvasElement;
  private mapPath: Path2D | null = null;
  private mapXf = { s: 1, ox: 0, oz: 0 };
  private raf = 0;
  private last = 0;
  private acc = 0;
  private time = 0; // s desde la largada
  private countdown = 3.6;
  private started = false;
  private paused = false;
  private finished = false;
  private disposed = false;
  private frameControls: Controls = { ...NO_CONTROLS };
  private edgeUsed = false;
  private seq = 0;
  private inputHistory: { seq: number; c: Controls }[] = [];
  private inputSendAcc = 0;
  private snapAcc = 0;
  private statusAcc = 0;
  private shake = 0;
  private resetCount = 0;
  private refLap: number;
  private bestLap = Infinity;
  private emitAcc = 0;
  private events: { el: HTMLElement; until: number }[] = [];
  private standings: Standing[] | null = null;
  private firstFinish = 0;
  private offDevice: (() => void) | null = null;
  private lastBoost = 0;

  constructor(root: HTMLElement, cfg: RaceConfig) {
    this.cfg = cfg;
    this.root = root;
    const def = trackDef(cfg.trackId);
    this.track = new Track(def, cfg.reversed);
    this.world = new World(this.track, { quality: settings.quality, shadows: settings.shadows });
    this.world.scene.environment = environment();
    this.world.scene.environmentIntensity = this.world.night ? 0.25 : 0.6;
    this.refLap = referenceLap(this.track);
    this.score = new DriftScore(this.track);

    // ---- DOM ----
    root.innerHTML = '';
    const wrap = el('div', 'carrera');
    root.appendChild(wrap);
    const r = getRenderer();
    wrap.appendChild(r.domElement);
    this.rig = new CameraRig(r.domElement);
    this.rig.mode = settings.camera;
    this.buildHud(wrap);
    this.particles = new Particles(this.world.scene, r.getPixelRatio());
    if (def.theme === 'outback' || def.theme === 'lagos') this.particles.redDirt = '#c0623a';
    this.skids = new Skids(this.world.scene);

    // ---- autos ----
    if (cfg.online) {
      for (const p of cfg.online.players) {
        const kind = p.id === cfg.online.localId ? 'local' : cfg.online.role === 'host' ? 'sim' : 'remote';
        this.addCar(p.id, p.name, p.car, p.slot, kind);
      }
    } else if (cfg.mode === 'race') {
      // carrera contra 5 pilotos de la IA con autos parejos al tuyo; el jugador larga en el medio de la grilla
      const rivals = makeRivals(5, cfg.difficulty ?? 0.4, computeStats(cfg.car).pi);
      const mySlot = 3;
      let k = 0;
      for (let slot = 0; slot < 6; slot++) {
        if (slot === mySlot) { this.addCar('local', cfg.name, cfg.car, slot, 'local'); continue; }
        const r = rivals[k++];
        const car = this.addCar('ia' + k, r.name, r.car, slot, 'sim');
        car.ai = new AIDriver(r.skill);
      }
    } else {
      this.addCar('local', cfg.name, cfg.car, 0, 'local');
    }
    this.me = this.cars.find(c => c.kind === 'local')!;
    if (cfg.mode === 'tandem') {
      const startS = this.me.state.hint + 16;
      this.leader = new LeaderAI(this.track, startS, 0.78);
      const other = CARS.filter(c => c.id !== cfg.car.carId)[Math.floor(Math.random() * (CARS.length - 1))];
      this.leaderModel = buildCar(other, { ...this.me.owned.visual, color1: '#f4f4f4', color2: '#e8204a', decals: [{ shape: 'Franja', color: '#e8204a', x: 0.5, y: 0.5, scale: 0.4, rot: 0, zone: 'side' }], underglow: '', spoiler: 2, wheel: 4 }, { lights: this.world.night });
      this.world.scene.add(this.leaderModel.group);
    }
    if (!cfg.online && cfg.mode !== 'tandem' && cfg.mode !== 'race' && settings.showGhost) {
      this.ghost = loadGhost(cfg.trackId, cfg.reversed);
      if (this.ghost) {
        const gd = carDef(this.ghost.carId);
        this.ghostModel = buildCar(gd, { ...this.me.owned.visual, color1: this.ghost.color, decals: [], underglow: '' });
        this.ghostModel.group.traverse(o => {
          const m = o as THREE.Mesh;
          if (m.isMesh) { m.material = new THREE.MeshBasicMaterial({ color: '#9fd8ff', transparent: true, opacity: 0.22, depthWrite: false }); m.castShadow = false; }
        });
        this.ghostModel.group.visible = false;
        this.world.scene.add(this.ghostModel.group);
      }
    }
    if (this.world.night) {
      this.headlight = new THREE.SpotLight('#fff2d6', 60, 90, 0.55, 0.5, 1.2);
      this.headlight.position.set(0, 0.8, 1.6);
      this.headlight.target.position.set(0, 0, 20);
      this.me.model.group.add(this.headlight, this.headlight.target);
    }
    this.buildMinimap();

    // ---- sonido ----
    stopMusic();
    applyVolumes();
    try {
      this.tire = new TireVoice();
      for (const c of this.cars) {
        if (c.kind === 'local' || this.cars.indexOf(c) < 5) {
          const e = engineDef(c.owned.engine);
          c.voice = new EngineVoice(e.sound.kind, !!e.turbo || c.owned.upgrades.turbo > 0);
        }
      }
    } catch { /* sin audio */ }

    // ---- red ----
    if (cfg.online) {
      cfg.online.onMessage = (from, m) => this.onNet(from, m);
      cfg.online.onLeave = id => this.removeCar(id);
    }

    setInGame(true);
    document.body.dataset.ingame = '1';
    this.offDevice = onDeviceChange(() => this.updatePrompts());
    this.updatePrompts();
    window.addEventListener('resize', this.onResize);
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private addCar(id: string, name: string, owned: OwnedCar, slot: number, kind: SimCar['kind']) {
    const def = carDef(owned.carId);
    const params = buildParams(owned);
    const g = this.track.gridSlot(slot);
    const state = createState(this.track, g);
    const model = buildCar(def, owned.visual, { lights: this.world.night });
    model.group.traverse(o => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
    this.world.scene.add(model.group);
    let label: HTMLElement | null = null;
    if (kind !== 'local') {
      label = el('div', 'etiqueta-jugador');
      label.textContent = name;
      label.setAttribute('translate', 'no');
      this.hud.labels.appendChild(label);
    }
    const car: SimCar = {
      id, name, owned, params, state, prev: { x: state.x, y: state.y, z: state.z, heading: state.heading }, controls: { ...NO_CONTROLS },
      model, progress: { lapsDone: -1, nextCp: 0, lastCp: g.i, lapStart: 0, laps: [], finished: false, finishTime: 0, wrongWay: 0 },
      kind, ackSeq: 0, snaps: [], voice: null, label,
      status: { score: 0, combo: 1, drift: 0, lap: 0, done: false, time: 0, tandem: 0 },
      visOffset: new THREE.Vector3(), visYaw: 0, ai: null,
    };
    this.cars.push(car);
    return car;
  }

  private removeCar(id: string) {
    const i = this.cars.findIndex(c => c.id === id);
    if (i < 0) return;
    const c = this.cars[i];
    c.model.dispose();
    c.voice?.stop();
    c.label?.remove();
    this.cars.splice(i, 1);
    this.flash(`${c.name} ${tr('salió')}`, 'info');
  }

  // ---------- bucle ----------
  private frame = (now: number) => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    pollDevices();
    if (pressed('pause') && !this.finished) this.togglePause();
    if (this.paused) { if (shouldDraw(now)) this.render(dt, 1); return; }
    if (pressed('camera')) {
      const i = (CAM_MODES.indexOf(this.rig.mode) + 1) % CAM_MODES.length;
      this.rig.mode = CAM_MODES[i];
      saveSettings({ camera: this.rig.mode });
      this.flash(tr('Cámara') + ': ' + tr(CAM_NAMES[this.rig.mode]), 'info');
    }
    if (pressed('reset') && this.started && !this.finished) this.resetToCheckpoint();
    if (pressed('chat') && this.cfg.online) this.openChat();
    this.frameControls = readControls(dt, this.me.state.speed);
    if (this.finished) this.frameControls = { ...NO_CONTROLS, brake: 0.5 };
    this.edgeUsed = false;
    // stick derecho para la cámara libre
    const pad = [...(navigator.getGamepads?.() ?? [])].find(p => p && p.connected);
    if (pad) this.rig.orbitInput(Math.abs(pad.axes[2]) > 0.15 ? pad.axes[2] : 0, Math.abs(pad.axes[3]) > 0.15 ? pad.axes[3] : 0, dt);

    this.simulate(dt, 30);
    this.updateHud(dt);
    if (shouldDraw(now)) this.render(dt, this.acc / DT);
  };

  private simulate(dt: number, maxSteps: number) {
    this.acc += dt;
    let steps = 0;
    while (this.acc >= DT && steps < maxSteps) {
      this.step();
      this.acc -= DT;
      steps++;
    }
    if (steps >= maxSteps) this.acc = 0;
  }

  /** Online: si la pestaña queda oculta el navegador frena requestAnimationFrame; la partida sigue con un temporizador. */
  private bgTimer = window.setInterval(() => {
    if (!document.hidden || !this.cfg.online || this.disposed) return;
    const now = performance.now();
    const dt = Math.min(1.2, (now - this.last) / 1000);
    this.last = now;
    this.frameControls = { ...NO_CONTROLS };
    this.simulate(dt, 150);
  }, 50);

  private step() {
    const online = this.cfg.online;
    // cuenta regresiva
    if (!this.started) {
      const before = Math.ceil(this.countdown);
      this.countdown -= DT;
      const after = Math.ceil(this.countdown);
      if (after !== before && after > 0 && after <= 3) { sfx('countdown'); this.bigText(String(after)); }
      if (this.countdown <= 0) {
        this.started = true;
        sfx('go');
        this.bigText(tr('¡YA!'));
        if (this.leader) this.leader.started = true;
      }
    }
    const c: Controls = { ...this.frameControls };
    if (this.edgeUsed) { c.shiftUp = false; c.shiftDown = false; }
    this.edgeUsed = true;
    if (!this.started) { c.clutch = 1; c.handbrake = 1; c.brake = 0; } // se puede acelerar en vacío antes de largar
    this.me.controls = c;

    for (const car of this.cars) {
      car.prev.x = car.state.x; car.prev.y = car.state.y; car.prev.z = car.state.z; car.prev.heading = car.state.heading;
    }
    // pilotos de la IA: deciden sus controles
    const states = this.cars.map(x => x.state);
    const myDist = this.raceDist(this.me);
    for (const car of this.cars) {
      if (!car.ai) continue;
      // ritmo: un poco más lentos si te sacan mucha ventaja, un poco más rápidos si quedan muy atrás
      const gap = myDist - this.raceDist(car);
      car.ai.pace = Math.max(0.95, Math.min(1.05, 1 + gap * 0.0003));
      car.controls = car.ai.drive(car.state, this.track, states, DT);
      if (car.ai.needsReset) { car.ai.needsReset = false; this.respawn(car); }
    }
    // autos simulados acá
    for (const car of this.cars) {
      if (car.kind === 'remote') continue;
      const ctl = car.kind === 'local' ? c : (this.started ? car.controls : { ...car.controls, clutch: 1, handbrake: 1 });
      const assist = car.ai ? { autoGear: true, countersteer: 0.5, arcade: true } : { autoGear: car.kind === 'local' ? settings.autoGear : true, countersteer: settings.countersteer, arcade: settings.arcade };
      stepCar(car.state, car.params, ctl, assist, this.track);
      if (car.kind === 'sim') { car.controls.shiftUp = false; car.controls.shiftDown = false; }
    }
    if (online?.role === 'client') {
      this.seq++;
      this.inputHistory.push({ seq: this.seq, c });
      if (this.inputHistory.length > 240) this.inputHistory.shift();
    }
    // choques entre autos: offline contra la IA, y online en el host si la sala los tiene activados
    if (online ? online.role === 'host' && online.collisions : this.cars.length > 1) this.carCollisions();
    if (this.leader && this.started) this.leaderCollision();

    if (this.started) {
      this.time += DT;
      for (const car of this.cars) if (car.kind !== 'remote' || true) this.updateProgress(car);
      const s = this.me.state;
      let tandemGap: number | null = null;
      if (this.leader) {
        this.leader.step(DT);
        const lp = this.leader.pose();
        const d = Math.hypot(lp.x - s.x, lp.z - s.z);
        const behind = (lp.x - s.x) * Math.sin(lp.heading) + (lp.z - s.z) * Math.cos(lp.heading);
        tandemGap = behind > 0 ? d : null;
      } else if (online && this.cfg.mode === 'tandem') {
        // tándem online: seguir al que va adelante más cerca
        let best: number | null = null;
        for (const o of this.cars) {
          if (o === this.me) continue;
          const dx = o.state.x - s.x, dz = o.state.z - s.z;
          const ahead = dx * Math.sin(s.heading) + dz * Math.cos(s.heading);
          const d = Math.hypot(dx, dz);
          if (ahead > 0 && (best === null || d < best)) best = d;
        }
        tandemGap = best;
      }
      if (!this.finished) {
        const prevChain = this.score.chain;
        this.score.update(DT, { speed: s.speed, slip: s.slipAngle, grounded: s.grounded, wallGap: s.wallGap, wallHit: s.wallHit, x: s.x, z: s.z, trackI: s.hint, tandemGap });
        if (prevChain > 0 && this.score.chain === 0 && s.wallHit > 2.5) sfx('lost');
        this.recorder.add(DT, s);
      }
    }
    // turbo del derrape (tuyo)
    const b = this.me.state.boostTime;
    if (b > this.lastBoost + 0.2) { sfx('go'); this.flash(tr('¡Turbo!'), 'good'); rumble(0.5, 0.3, 200); }
    this.lastBoost = b;
    // golpes
    const hit = this.me.state.wallHit;
    if (hit > 1.5) {
      sfx('hit', hit);
      this.shake = Math.min(0.5, hit * 0.04);
      rumble(Math.min(1, hit / 10), 0.4, 180);
    }
    // red
    if (online) this.netTick();
  }

  /** Choques entre autos (hitbox e impulso en physics/collide.ts). */
  private carCollisions() {
    collideCars(this.cars.map(c => ({ s: c.state, p: c.params })));
  }

  /** En el tándem, el líder de la IA también es sólido (no se lo puede atravesar). */
  private leaderCollision() {
    const lp = this.leader!.pose();
    const fake = { x: lp.x, z: lp.z, heading: lp.heading };
    const s = this.me.state, P = this.me.params;
    for (const [ax, az, ar] of hitCircles(s, P)) for (const [bx, bz, br] of hitCircles(fake, P)) {
      const dx = ax - bx, dz = az - bz, d = Math.hypot(dx, dz);
      const pen = ar + br - d;
      if (pen <= 0 || d < 1e-4) continue;
      const nx = dx / d, nz = dz / d; // del líder hacia vos
      s.x += nx * pen; s.z += nz * pen;
      const lvx = Math.sin(lp.heading) * lp.speed, lvz = Math.cos(lp.heading) * lp.speed;
      const rv = (s.vx - lvx) * nx + (s.vz - lvz) * nz;
      if (rv < 0) {
        s.vx -= 1.3 * rv * nx; s.vz -= 1.3 * rv * nz;
        if (-rv > 2) s.wallHit = Math.max(s.wallHit, -rv * 0.7);
      }
      return;
    }
  }

  /** Distancia recorrida en la carrera (para el orden y el ritmo de la IA). */
  private raceDist(c: SimCar) {
    // en la grilla (vuelta -1, detrás de la línea) da un número negativo chico, como corresponde
    return c.progress.lapsDone * this.track.length + this.track.ahead(0, c.state.hint);
  }

  /** Vuelve a poner un auto en la pista, mirando para adelante (IA trabada). */
  private respawn(car: SimCar) {
    const t = this.track, s = car.state;
    const i = s.hint;
    const p = t.point(i, t.clampFree(i, t.lineOff[i] * 0.5));
    Object.assign(s, createState(t, { ...p, heading: t.headingAt(i), i }));
    car.prev = { x: s.x, y: s.y, z: s.z, heading: s.heading };
  }

  private updateProgress(car: SimCar) {
    const p = car.progress;
    if (p.finished) return;
    const t = this.track, s = car.state;
    const i = s.hint;
    const cp = t.checkpoints[p.nextCp];
    const ah = t.ahead(cp, i);
    if (ah < 25) {
      p.lastCp = cp;
      if (p.nextCp === 0) {
        p.lapsDone++;
        if (p.lapsDone > 0) {
          const lap = this.time - p.lapStart;
          p.laps.push(lap);
          if (car === this.me) this.onLap(lap);
        }
        p.lapStart = this.time;
        if (car === this.me) this.recorder.reset();
        if (this.cfg.mode !== 'free' && p.lapsDone >= this.cfg.laps) {
          p.finished = true;
          p.finishTime = this.time;
          if (car === this.me) this.finishLocal();
        }
      } else if (car === this.me) sfx('checkpoint');
      p.nextCp = (p.nextCp + 1) % t.checkpoints.length;
    }
    // contramano
    const dot = (s.vx * t.tx[i] + s.vz * t.tz[i]);
    p.wrongWay = dot < -4 ? p.wrongWay + DT : 0;
  }

  private onLap(lap: number) {
    const best = lap < this.bestLap;
    if (best) this.bestLap = lap;
    this.flash(`${tr('Vuelta')} ${fmtTime(lap)}${best ? ' · ' + tr('¡mejor vuelta!') : ''}`, best ? 'good' : 'info');
    // fantasma: guardar si es tu mejor vuelta en esta pista
    if (!this.cfg.online && this.recorder.frames.length > 20) {
      const old = loadGhost(this.cfg.trackId, this.cfg.reversed);
      if (!old || lap < old.lap) {
        saveGhost(this.cfg.trackId, this.cfg.reversed, { lap, carId: this.cfg.car.carId, color: this.cfg.car.visual.color1, frames: this.recorder.frames.slice() });
        if (old) this.flash(tr('Nuevo fantasma guardado'), 'info');
      }
    }
  }

  private resetToCheckpoint() {
    const s = this.me.state;
    const i = this.me.progress.lastCp;
    const t = this.track;
    const p = t.point(i, t.clampFree(i, 0));
    const fresh = createState(t, { ...p, heading: t.headingAt(i), i });
    Object.assign(s, fresh);
    this.me.prev = { x: s.x, y: s.y, z: s.z, heading: s.heading };
    this.score.chain = 0; this.score.combo = 1; this.score.current = 0; this.score.drifting = false;
    this.resetCount++;
    for (let w = 0; w < 4; w++) this.skids.lift(w);
    this.rig.snap();
    this.flash(tr('Volviste al último checkpoint'), 'info');
  }

  // ---------- red ----------
  private netTick() {
    const net = this.cfg.online!;
    if (net.role === 'client') {
      this.inputSendAcc += DT;
      if (this.inputSendAcc >= 1 / 60) {
        this.inputSendAcc = 0;
        const recent = this.inputHistory.slice(-6);
        if (recent.length) net.send({ t: 'in', seq: recent[recent.length - 1].seq, c: recent.map(h => packControls(h.c)) }, true);
      }
    } else {
      this.snapAcc += DT;
      if (this.snapAcc >= 1 / 30) {
        this.snapAcc = 0;
        net.send({ t: 'snap', time: this.time, cars: this.cars.map(c => ({ id: c.id, s: encodeState(c.state), seq: c.ackSeq })) }, true);
      }
    }
    this.statusAcc += DT;
    if (this.statusAcc >= 0.2) {
      this.statusAcc = 0;
      const st = { t: 'st' as const, id: net.localId, score: this.score.total + this.score.pending, combo: this.score.combo, drift: Math.round(this.score.current), lap: Math.max(0, this.me.progress.lapsDone), done: this.me.progress.finished, time: this.me.progress.finishTime || this.time, tandem: Math.round(this.score.tandemPoints) };
      this.me.status = { ...st };
      net.send(st);
      if (net.role === 'host') this.hostCheckEnd();
    }
  }

  private onNet(from: string, m: GameMsg) {
    const net = this.cfg.online!;
    if (m.t === 'in' && net.role === 'host') {
      const car = this.cars.find(c => c.id === from);
      if (!car || m.seq <= car.ackSeq) return;
      const n = Math.min(m.c.length, m.seq - car.ackSeq);
      // aplica el último; si se perdieron cambios de marcha en el medio, también
      const newest = unpackControls(m.c[m.c.length - 1]);
      for (let k = m.c.length - n; k < m.c.length; k++) {
        const c = unpackControls(m.c[k]);
        if (c.shiftUp) newest.shiftUp = true;
        if (c.shiftDown) newest.shiftDown = true;
      }
      car.controls = newest;
      car.ackSeq = m.seq;
    } else if (m.t === 'snap' && net.role === 'client') {
      const now = performance.now();
      for (const cs of m.cars) {
        const car = this.cars.find(c => c.id === cs.id);
        if (!car) continue;
        if (car === this.me) this.reconcile(cs.s, cs.seq);
        else {
          car.snaps.push({ at: now, s: cs.s });
          if (car.snaps.length > 12) car.snaps.shift();
        }
      }
    } else if (m.t === 'st') {
      const car = this.cars.find(c => c.id === m.id);
      if (car && car !== this.me) car.status = { score: m.score, combo: m.combo, drift: m.drift, lap: m.lap, done: m.done, time: m.time, tandem: m.tandem };
    } else if (m.t === 'end') {
      this.standings = m.standings;
      if (!this.finished) this.finishLocal();
      else this.showResults();
    }
  }

  /** Predicción del lado del cliente: se corrige con el estado del host y se re-simulan los controles pendientes. */
  private reconcile(s: number[], ackSeq: number) {
    const st = this.me.state;
    const before = { x: st.x, y: st.y, z: st.z, h: st.heading };
    decodeState(s, st);
    const pending = this.inputHistory.filter(h => h.seq > ackSeq);
    for (const h of pending) stepCar(st, this.me.params, h.c, { autoGear: settings.autoGear, countersteer: settings.countersteer, arcade: settings.arcade }, this.track);
    const err = Math.hypot(st.x - before.x, st.z - before.z);
    if (err > 8) { // muy lejos: teletransporte
      this.me.visOffset.set(0, 0, 0);
      this.me.visYaw = 0;
      this.rig.snap();
    } else {
      this.me.visOffset.x += before.x - st.x;
      this.me.visOffset.y += before.y - st.y;
      this.me.visOffset.z += before.z - st.z;
      let dh = before.h - st.heading;
      while (dh > Math.PI) dh -= 2 * Math.PI;
      while (dh < -Math.PI) dh += 2 * Math.PI;
      this.me.visYaw += dh;
    }
    this.me.prev = { x: st.x, y: st.y, z: st.z, heading: st.heading };
  }

  private hostCheckEnd() {
    if (this.standings || this.cfg.mode === 'free') return;
    const all = this.cars;
    const anyDone = all.some(c => c.status.done || c.progress.finished);
    if (anyDone && !this.firstFinish) this.firstFinish = this.time;
    const allDone = all.every(c => c.status.done || c.progress.finished);
    if (allDone || (this.firstFinish && this.time - this.firstFinish > 45)) {
      const st = this.computeStandings();
      this.cfg.online!.send({ t: 'end', standings: st });
      this.onNet(this.cfg.online!.localId, { t: 'end', standings: st });
    }
  }

  private computeStandings(): Standing[] {
    const rows = this.cars.map(c => {
      const st = c === this.me ? this.me.status : c.status;
      const done = c.progress.finished || st.done;
      return { id: c.id, name: c.name, score: st.score, time: c.progress.finished ? c.progress.finishTime : done ? st.time : Infinity, done, tandem: st.tandem, pos: 0,
        dist: c.progress.lapsDone * this.track.n + this.track.ahead(0, c.state.hint) };
    });
    const mode = this.cfg.mode;
    rows.sort((a, b) => mode === 'race' ? (a.done !== b.done ? (a.done ? -1 : 1) : a.done ? a.time - b.time : b.dist - a.dist)
      : mode === 'tandem' ? b.tandem - a.tandem : b.score - a.score);
    return rows.map((r, i) => ({ id: r.id, name: r.name, score: r.score, time: isFinite(r.time) ? r.time : 0, done: r.done, tandem: r.tandem, pos: i + 1 }));
  }

  // ---------- fin ----------
  private finishLocal() {
    if (this.finished && !this.standings) return;
    this.finished = true;
    this.score.bank();
    sfx('finish');
    if (this.cfg.online && !this.standings) {
      this.bigText(tr('¡Terminaste!'));
      this.flash(tr('Esperando a los demás…'), 'info');
      return;
    }
    // contra la IA: el orden de llegada queda fijo al cruzar la meta
    if (!this.cfg.online && this.cfg.mode === 'race') {
      this.standings = this.computeStandings();
      const pos = this.standings.find(s => s.id === this.me.id)?.pos ?? 8;
      this.bigText(pos === 1 ? tr('¡GANASTE!') : `${pos}º`);
    }
    setTimeout(() => this.showResults(), 1200);
  }

  result(): RaceResult {
    const p = this.me.progress;
    const mode = this.cfg.mode;
    const meters = this.track.length * Math.max(1, this.cfg.laps);
    const total = p.finished ? p.finishTime : this.time;
    let grade: Grade;
    const myPos = this.standings?.find(s => s.id === this.me.id)?.pos;
    if (mode === 'race' && myPos) grade = myPos === 1 ? 'S' : myPos === 2 ? 'A' : myPos === 3 ? 'B' : 'C'; // por puesto
    else if (mode === 'timeattack' || mode === 'race') grade = timeGrade(total, this.refLap * this.cfg.laps + 4);
    else if (mode === 'tandem') grade = driftGrade(this.score.tandemPoints * 1.6, meters);
    else grade = driftGrade(this.score.total, meters);
    return {
      mode, trackId: this.cfg.trackId, reversed: this.cfg.reversed, score: this.score.total, grade, time: total,
      bestLap: this.bestLap, laps: this.cfg.laps, tandem: Math.round(this.score.tandemPoints), clips: this.score.clipsHit,
      bestCombo: this.score.bestCombo, maxAngle: this.score.maxAngle, finished: p.finished, standings: this.standings ?? undefined,
    };
  }

  private showResults() {
    const r = this.result();
    // récords locales
    const key = recordKey(r.trackId, r.reversed, r.mode);
    const rec = save.records[key] ?? {};
    const newScore = r.score > (rec.score ?? 0);
    const newLap = isFinite(r.bestLap) && r.bestLap < (rec.lap ?? Infinity);
    if (!this.cfg.online && (newScore || newLap)) {
      updateSave(sv => {
        const cur = sv.records[key] ?? {};
        sv.records[key] = { ...cur, score: Math.max(cur.score ?? 0, r.score), lap: Math.min(cur.lap ?? Infinity, r.bestLap), grade: r.grade };
      });
    }
    const showTime = r.mode === 'timeattack' || r.mode === 'race';
    const standings = r.standings ? `<table class="tabla-pos" translate="no">${r.standings.map(s => `<tr class="${s.id === this.me.id ? 'yo' : ''}"><td>${s.pos}</td><td>${esc(s.name)}</td><td>${this.cfg.mode === 'race' ? (s.done ? fmtTime(s.time) : '—') : this.cfg.mode === 'tandem' ? s.tandem.toLocaleString() : s.score.toLocaleString()}</td></tr>`).join('')}</table>` : '';
    const box = modal(`
      <div class="resultado">
        <div class="nota" style="--c:${GRADE_COLORS[r.grade]}">${r.grade}</div>
        <div>
          <h2>${esc(tr(MODE_NAMES[r.mode]))}</h2>
          ${this.cfg.careerLabel ? `<p class="suave">${esc(this.cfg.careerLabel)}</p>` : ''}
          <dl class="datos">
            ${r.mode !== 'timeattack' && r.mode !== 'race' ? `<dt>${tr('Puntaje')}</dt><dd>${r.score.toLocaleString()}${newScore && !this.cfg.online ? ' <b class="nuevo">' + tr('¡Récord!') + '</b>' : ''}</dd>` : ''}
            ${r.mode === 'tandem' ? `<dt>${tr('Puntos de tándem')}</dt><dd>${r.tandem.toLocaleString()}</dd>` : ''}
            ${showTime ? `<dt>${tr('Tiempo total')}</dt><dd>${fmtTime(r.time)}</dd>` : ''}
            <dt>${tr('Mejor vuelta')}</dt><dd>${fmtTime(r.bestLap)}${newLap && !this.cfg.online ? ' <b class="nuevo">' + tr('¡Récord!') + '</b>' : ''}</dd>
            <dt>${tr('Mejor combo')}</dt><dd>x${r.bestCombo.toFixed(1)}</dd>
            <dt>${tr('Ángulo máximo')}</dt><dd>${Math.round(r.maxAngle)}°</dd>
            <dt>${tr('Clips')}</dt><dd>${r.clips}</dd>
          </dl>
          ${standings}
          <div class="premio"></div>
        </div>
      </div>`, this.cfg.online ? [
      { text: tr('Volver a la sala'), cls: 'btn-pri', action: () => this.exit(r, false) },
    ] : [
      { text: tr('Reintentar'), cls: 'btn-sec', action: () => this.exit(r, true) },
      { text: tr('Continuar'), cls: 'btn-pri', action: () => this.exit(r, false) },
    ]);
    box.querySelector('.modal-botones button:last-child')?.setAttribute('data-back', '');
    this.resultBox = box;
  }
  resultBox: HTMLElement | null = null;

  private exit(r: RaceResult | null, retry: boolean) {
    const cb = this.cfg.onExit;
    this.dispose();
    cb(r, retry);
  }

  private togglePause() {
    this.paused = !this.paused;
    if (this.paused) {
      for (const c of this.cars) c.voice?.update({ rpm: 0, throttle: 0, boost: 0, limiter: false, exhaust: 0 }, 0);
      this.tire?.update(0, 0, 'asphalt', 0);
      const box = modal(`<h2>${tr('Pausa')}</h2><p class="suave">${esc(trackDef(this.cfg.trackId).name)} · ${tr(MODE_NAMES[this.cfg.mode])}</p>`, [
        { text: tr('Seguir'), cls: 'btn-pri', action: () => { this.paused = false; } },
        ...(this.cfg.online ? [] : [{ text: tr('Reiniciar'), cls: 'btn-sec', action: () => this.exit(null, true) }]),
        { text: tr('Salir'), cls: 'btn-sec', action: () => this.exit(this.cfg.online ? null : null, false) },
      ]);
      box.querySelector('.btn-pri')?.setAttribute('data-back', '');
      if (this.cfg.online) box.insertAdjacentHTML('afterbegin', `<p class="suave">${tr('En el online la partida sigue mientras estás en pausa.')}</p>`);
    } else closeModal();
    // en el online no se detiene la simulación: el menú queda abierto pero el auto sigue
    if (this.cfg.online && this.paused) this.paused = false;
  }

  private openChat() {
    const net = this.cfg.online;
    if (!net) return;
    const ev = new CustomEvent('derrape-chat');
    window.dispatchEvent(ev);
  }

  // ---------- dibujo ----------
  private render(dt: number, alpha: number) {
    const r = getRenderer();
    const wrap = this.root.querySelector('.carrera') as HTMLElement;
    fit(wrap, this.rig.camera);
    const nowMs = performance.now();
    const night = this.world.night;
    for (const car of this.cars) {
      let x: number, y: number, z: number, h: number;
      const s = car.state;
      if (car.kind === 'remote') {
        // interpolación con 100 ms de retraso
        const target = nowMs - 110;
        const snaps = car.snaps;
        let a = snaps[0], b = snaps[0];
        for (let i = 0; i < snaps.length - 1; i++) if (snaps[i].at <= target && snaps[i + 1].at >= target) { a = snaps[i]; b = snaps[i + 1]; break; }
        if (snaps.length && target > snaps[snaps.length - 1].at) a = b = snaps[snaps.length - 1];
        if (!a) continue;
        const f = b.at > a.at ? (target - a.at) / (b.at - a.at) : 0;
        const lerp = (k: number) => a.s[k] + (b.s[k] - a.s[k]) * f;
        let dh = b.s[6] - a.s[6];
        while (dh > Math.PI) dh -= 2 * Math.PI;
        while (dh < -Math.PI) dh += 2 * Math.PI;
        decodeState(b.s, s);
        x = lerp(0); y = lerp(1); z = lerp(2); h = a.s[6] + dh * f;
        s.x = x; s.y = y; s.z = z; s.heading = h;
        const u = s.vx * Math.sin(h) + s.vz * Math.cos(h), w = s.vx * Math.cos(h) - s.vz * Math.sin(h);
        s.speed = Math.hypot(u, w);
        s.slipAngle = s.speed > 3 ? Math.atan2(w, Math.max(0.1, u)) : 0;
        for (const wh of s.wheels) wh.angle += wh.w * dt;
      } else {
        x = car.prev.x + (s.x - car.prev.x) * alpha;
        y = car.prev.y + (s.y - car.prev.y) * alpha;
        z = car.prev.z + (s.z - car.prev.z) * alpha;
        let dh = s.heading - car.prev.heading;
        while (dh > Math.PI) dh -= 2 * Math.PI;
        while (dh < -Math.PI) dh += 2 * Math.PI;
        h = car.prev.heading + dh * alpha;
      }
      // corrección suave de la predicción
      car.visOffset.multiplyScalar(Math.max(0, 1 - dt * 8));
      car.visYaw *= Math.max(0, 1 - dt * 8);
      x += car.visOffset.x; y += car.visOffset.y; z += car.visOffset.z; h += car.visYaw;
      this.placeModel(car.model, car.params, s, x, y, z, h, car.kind === 'remote' ? s.wheels.map(() => 0) : null, car === this.me ? this.me.controls.brake > 0.1 || this.me.controls.handbrake > 0.1 : false, night);
      if (s.grounded) this.effects(car, x, y, z, h, dt);
      if (car.label) {
        const v = new THREE.Vector3(x, y + 2.2, z).project(this.rig.camera);
        const vis = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
        car.label.style.display = vis ? '' : 'none';
        if (vis) car.label.style.transform = `translate(${(v.x * 0.5 + 0.5) * wrap.clientWidth}px, ${(-v.y * 0.5 + 0.5) * wrap.clientHeight}px) translate(-50%, -100%)`;
      }
    }
    // líder del tándem
    if (this.leader && this.leaderModel) {
      const p = this.leader.pose();
      const fake = { ...this.me.state, wheels: this.me.state.wheels.map(w => ({ ...w, w: p.speed / 0.33 })), steer: -this.leader.drift * 0.9, axS: 0, ayS: 0 };
      this.placeModel(this.leaderModel, this.me.params, fake, p.x, p.y, p.z, p.heading, null, false, night);
      if (Math.abs(this.leader.drift) > 0.15 && p.speed > 8) {
        this.emitAcc += dt;
        const sinH = Math.sin(p.heading), cosH = Math.cos(p.heading);
        if (Math.random() < 0.8) for (const side of [1, -1]) this.particles.emit(p.x - sinH * 1.3 + cosH * side * 0.75, p.y, p.z - cosH * 1.3 - sinH * side * 0.75, 0, 0, this.track.surfaceAt(Math.floor(this.leader.s)), 0.9);
      }
    }
    // fantasma
    if (this.ghost && this.ghostModel && this.started) {
      const gp = ghostPose(this.ghost, this.time - this.me.progress.lapStart);
      this.ghostModel.group.visible = !!gp && this.me.progress.lapsDone >= 0;
      if (gp) {
        this.ghostModel.group.position.set(gp.x, gp.y, gp.z);
        this.ghostModel.group.rotation.set(0, gp.heading, 0);
      }
    }
    this.particles.update(dt);
    // cámara
    const me = this.me;
    const s = me.state;
    const pos = me.model.group.position;
    this.shake = Math.max(0, this.shake - dt * 1.5);
    this.rig.lookBack = isHeld('lookBack') && !this.paused;
    this.rig.update(dt, { x: pos.x, y: pos.y, z: pos.z, heading: me.model.group.rotation.y, vx: s.vx, vz: s.vz, speed: s.speed }, this.shake);
    this.world.follow(pos.x, pos.y, pos.z);
    // sonido
    this.updateAudio();
    r.render(this.world.scene, this.rig.camera);
  }

  private placeModel(m: CarModel, p: VehicleParams, s: CarState, x: number, y: number, z: number, h: number, _w: number[] | null, braking: boolean, night: boolean) {
    const t = this.track;
    const i = s.hint, n = t.n;
    const grade = (t.y[(i + 3) % n] - t.y[(i - 3 + n) % n]) / 6;
    const along = Math.sin(h) * t.tx[i] + Math.cos(h) * t.tz[i];
    m.group.position.set(x, y, z);
    m.group.rotation.order = 'YXZ';
    m.group.rotation.set(-Math.atan(grade * along), h, 0);
    m.body.rotation.x = -s.axS * 0.0045 * (1 + p.rollGain * 6);
    m.body.rotation.z = s.ayS * p.rollGain * 0.05;
    m.body.position.y = Math.abs(s.ayS) * 0.002;
    for (let k = 0; k < 4; k++) m.wheels[k].rotation.x = s.wheels[k].angle;
    m.steerPivots[0].rotation.y = s.steer;
    m.steerPivots[1].rotation.y = s.steer;
    m.brakeLights.emissiveIntensity = braking ? 3 : night ? 1.2 : 0.5;
  }

  private effects(car: SimCar, x: number, y: number, z: number, h: number, dt: number) {
    const s = car.state;
    const sinH = Math.sin(h), cosH = Math.cos(h);
    const p = car.params;
    const pos = [[p.a, p.track / 2], [p.a, -p.track / 2], [-p.b, p.track / 2], [-p.b, -p.track / 2]];
    const base = this.cars.indexOf(car) * 4;
    // los rivales largan menos humo (con 8 autos juntos taparía todo)
    const budget = (settings.quality === 'low' ? 0.5 : settings.quality === 'medium' ? 0.8 : 1) * (car === this.me ? 1 : 0.3);
    for (let k = 0; k < 4; k++) {
      const wh = s.wheels[k];
      const [px, py] = pos[k];
      const wx = x + sinH * px + cosH * py, wz = z + cosH * px - sinH * py;
      const slide = car.kind === 'remote' ? (Math.abs(s.slipAngle) > 0.2 && k >= 2 ? Math.abs(s.slipAngle) * s.speed * 0.6 : 0) : wh.slide;
      const loose = wh.surface === 'dirt' || wh.surface === 'gravel' || wh.surface === 'sand';
      const marks = slide > (k < 2 ? 5 : 3.5);
      if (marks) this.skids.add(base + k, wx, y, wz, Math.sin(h), Math.cos(h), wh.surface, Math.min(1, slide / 10));
      else this.skids.lift(base + k);
      const strength = Math.min(1, (slide - 2.5) / 9);
      let rate = slide > 2.5 ? strength * 45 * budget : 0;
      if (loose && k >= 2 && s.speed > 8) rate += Math.min(25, s.speed) * 0.6 * budget;
      const count = rate * dt + Math.random();
      for (let e = 0; e < Math.floor(count); e++) this.particles.emit(wx, y, wz, s.vx, s.vz, wh.surface, Math.max(0.35, strength));
      // chispas del derrape tipo kart: el color muestra cuánto turbo cargaste
      if (k >= 2 && s.driftDir !== 0) {
        const lvl = driftLevel(s.driftCharge);
        const n = lvl > 0 ? 3 : 1;
        for (let e = 0; e < n; e++) this.particles.spark(wx, y, wz, s.vx, s.vz, SPARK_COLORS[lvl]);
      }
    }
    // turbo: fuego por el escape
    if (s.boostTime > 0) {
      const ex = x - sinH * (p.b + 0.9), ez = z - cosH * (p.b + 0.9);
      for (let e = 0; e < 4; e++) this.particles.spark(ex, y + 0.25, ez, -sinH * 8, -cosH * 8, e % 2 ? '#ffd34d' : '#ff6a2a');
    }
  }

  private updateAudio() {
    const me = this.me;
    const camPos = this.rig.camera.position;
    for (const c of this.cars) {
      if (!c.voice) continue;
      const s = c.state;
      const d = Math.hypot(s.x - camPos.x, s.z - camPos.z);
      const vol = c === me ? 1 : Math.max(0, 1 - d / 120) * 0.8;
      const dx = s.x - camPos.x, dz = s.z - camPos.z;
      const camF = new THREE.Vector3();
      this.rig.camera.getWorldDirection(camF);
      const pan = c === me ? 0 : (dx * -camF.z + dz * camF.x) / Math.max(1, d) * -1;
      c.voice.update({ rpm: engineRpm(s), throttle: c === me ? me.controls.throttle : Math.min(1, Math.abs(s.axS) / 3 + 0.3), boost: s.boost, limiter: s.limiter, exhaust: c.owned.upgrades.exhaust }, vol, pan);
    }
    const sl = Math.max(me.state.wheels[2].slide, me.state.wheels[3].slide, me.state.wheels[0].slide * 0.7);
    this.tire?.update(me.state.grounded ? sl : 0, me.state.speed, me.state.wheels[2].surface, 1);
    if (sl > 6) rumble(0, Math.min(0.6, sl / 25), 60);
  }

  // ---------- HUD ----------
  private buildHud(wrap: HTMLElement) {
    const h = el('div', 'hud', `
      <div class="hud-izq">
        <div class="hud-caja"><small>${tr('VUELTA')}</small><b class="h-vuelta">-</b></div>
        <div class="hud-caja"><small>${tr('TIEMPO')}</small><b class="h-tiempo">0:00.000</b><small class="h-mejor"></small></div>
        <div class="hud-caja h-pos-caja" style="display:none"><small>${tr('POSICIÓN')}</small><b class="h-pos">-</b></div>
        <div class="h-tabla" translate="no"></div>
      </div>
      <div class="hud-centro">
        <div class="h-total"><small>${tr('PUNTAJE')}</small><b>0</b></div>
        <div class="h-drift"><b class="h-actual"></b><span class="h-combo"></span></div>
        <div class="h-zona"></div>
        <div class="h-eventos"></div>
      </div>
      <canvas class="h-mapa" width="220" height="220"></canvas>
      <div class="h-grande"></div>
      <div class="h-contramano">${tr('¡CONTRAMANO!')}</div>
      <div class="h-tandem"></div>
      <div class="hud-der">
        <canvas class="h-tacometro" width="260" height="260"></canvas>
      </div>
      <div class="hud-ayuda"></div>
      <div class="h-etiquetas"></div>`);
    wrap.appendChild(h);
    const q = (s: string) => h.querySelector(s) as HTMLElement;
    this.hud = {
      root: h, lap: q('.h-vuelta'), time: q('.h-tiempo'), best: q('.h-mejor'), posBox: q('.h-pos-caja'), pos: q('.h-pos'), table: q('.h-tabla'),
      total: q('.h-total b'), drift: q('.h-drift'), cur: q('.h-actual'), combo: q('.h-combo'), zone: q('.h-zona'), events: q('.h-eventos'),
      big: q('.h-grande'), wrong: q('.h-contramano'), tandem: q('.h-tandem'), help: q('.hud-ayuda'), labels: q('.h-etiquetas'),
    };
    this.tacho = q('.h-tacometro') as HTMLCanvasElement;
    this.minimap = q('.h-mapa') as HTMLCanvasElement;
    if (!settings.showMinimap) this.minimap.style.display = 'none';
  }

  private updatePrompts() {
    this.hud.help.innerHTML = `<span><kbd translate="no">${esc(promptFor('reset'))}</kbd> ${tr('checkpoint')}</span><span><kbd translate="no">${esc(promptFor('camera'))}</kbd> ${tr('cámara')}</span><span><kbd translate="no">${esc(promptFor('drift'))}</kbd> ${tr('derrapar')}</span><span><kbd translate="no">${esc(promptFor('lookBack'))}</kbd> ${tr('mirar atrás')}</span><span><kbd translate="no">${esc(promptFor('handbrake'))}</kbd> ${tr('freno de mano')}</span>${settings.autoGear ? '' : `<span><kbd translate="no">${esc(promptFor('clutch'))}</kbd> ${tr('embrague')}</span>`}<span><kbd translate="no">${esc(promptFor('pause'))}</kbd> ${tr('pausa')}</span>`;
  }

  private buildMinimap() {
    const t = this.track, bb = t.bounds;
    const size = 220, pad = 14;
    const s = (size - pad * 2) / Math.max(bb.maxX - bb.minX, bb.maxZ - bb.minZ);
    const ox = pad + ((size - pad * 2) - (bb.maxX - bb.minX) * s) / 2 - bb.minX * s;
    const oz = pad + ((size - pad * 2) - (bb.maxZ - bb.minZ) * s) / 2 - bb.minZ * s;
    this.mapXf = { s, ox, oz };
    const path = new Path2D();
    for (let i = 0; i <= t.n; i += 3) {
      const k = i % t.n;
      const X = ox + t.x[k] * s, Z = oz + t.z[k] * s;
      if (i === 0) path.moveTo(X, Z); else path.lineTo(X, Z);
    }
    path.closePath();
    this.mapPath = path;
  }

  private drawMinimap() {
    const g = this.minimap.getContext('2d')!;
    const { s, ox, oz } = this.mapXf;
    g.clearRect(0, 0, 220, 220);
    g.fillStyle = 'rgba(8,10,16,.55)';
    g.beginPath(); g.roundRect(0, 0, 220, 220, 16); g.fill();
    g.lineJoin = 'round';
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 9; g.stroke(this.mapPath!);
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 3; g.stroke(this.mapPath!);
    // zonas de drift
    g.strokeStyle = '#ff3b6b'; g.lineWidth = 3;
    for (const zn of this.track.zones) {
      g.beginPath();
      const len = this.track.ahead(zn.start, zn.end);
      for (let k = 0; k <= len; k += 3) { const i = (zn.start + k) % this.track.n; const X = ox + this.track.x[i] * s, Z = oz + this.track.z[i] * s; if (k === 0) g.moveTo(X, Z); else g.lineTo(X, Z); }
      g.stroke();
    }
    // largada
    g.fillStyle = '#fff'; g.fillRect(ox + this.track.x[0] * s - 3, oz + this.track.z[0] * s - 3, 6, 6);
    const dot = (x: number, z: number, color: string, r: number) => { g.fillStyle = color; g.beginPath(); g.arc(ox + x * s, oz + z * s, r, 0, Math.PI * 2); g.fill(); };
    if (this.ghostModel?.group.visible) dot(this.ghostModel.group.position.x, this.ghostModel.group.position.z, '#9fd8ff', 3.5);
    if (this.leader) { const p = this.leader.pose(); dot(p.x, p.z, '#e8204a', 5); }
    for (const c of this.cars) if (c !== this.me) dot(c.model.group.position.x, c.model.group.position.z, c.owned.visual.color1, 4.5);
    const mp = this.me.model.group.position;
    g.strokeStyle = '#000'; g.lineWidth = 2;
    dot(mp.x, mp.z, '#5dff8a', 6);
    g.beginPath(); g.arc(ox + mp.x * s, oz + mp.z * s, 6, 0, Math.PI * 2); g.stroke();
  }

  private drawTacho() {
    const g = this.tacho.getContext('2d')!;
    const s = this.me.state, e = this.me.params.engine;
    const W = 260, cx = 140, cy = 140, R = 108;
    g.clearRect(0, 0, W, W);
    const rpm = engineRpm(s), max = Math.ceil((e.redline + 500) / 1000) * 1000;
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
    const ang = (r: number) => a0 + (a1 - a0) * Math.min(1, r / max);
    g.fillStyle = 'rgba(8,10,16,.6)'; g.beginPath(); g.arc(cx, cy, R + 14, 0, Math.PI * 2); g.fill();
    g.lineWidth = 10; g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(cx, cy, R, a0, a1); g.stroke();
    g.strokeStyle = '#ff2e4d'; g.beginPath(); g.arc(cx, cy, R, ang(e.redline), a1); g.stroke();
    const grd = g.createLinearGradient(0, 0, W, 0); grd.addColorStop(0, '#4dc3ff'); grd.addColorStop(1, '#5dff8a');
    g.strokeStyle = s.limiter ? '#ff2e4d' : grd; g.lineWidth = 10;
    g.beginPath(); g.arc(cx, cy, R, a0, ang(rpm)); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.7)'; g.font = '600 13px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let k = 0; k <= max; k += 1000) {
      const a = ang(k);
      g.fillText(String(k / 1000), cx + Math.cos(a) * (R - 22), cy + Math.sin(a) * (R - 22));
    }
    const kmh = Math.round(s.speed * 3.6);
    g.fillStyle = '#fff'; g.font = '800 54px system-ui'; g.fillText(String(kmh), cx, cy - 4);
    g.font = '600 13px system-ui'; g.fillStyle = 'rgba(255,255,255,.6)'; g.fillText('km/h', cx, cy + 28);
    const gear = s.shiftTimer > 0 ? '·' : s.gear === -1 ? 'R' : s.gear === 0 ? 'N' : String(s.gear);
    g.font = '800 30px system-ui'; g.fillStyle = s.limiter ? '#ff2e4d' : '#5dff8a';
    g.fillText(gear, cx, cy + 62);
    // turbo o temperatura
    if (e.turboBoost > 0 || e.electric) {
      const v = e.electric ? Math.min(1, (s.temp - 20) / 80) : s.boost;
      g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(cx - 50, cy + 86, 100, 6);
      g.fillStyle = e.electric ? (v > 0.7 ? '#ff2e4d' : '#ffb84d') : '#4dc3ff'; g.fillRect(cx - 50, cy + 86, 100 * v, 6);
      g.font = '600 10px system-ui'; g.fillStyle = 'rgba(255,255,255,.6)'; g.fillText(e.electric ? tr('TEMP') : 'TURBO', cx, cy + 100);
    }
  }

  private flash(text: string, kind: 'good' | 'bad' | 'info') {
    const e = el('div', 'h-evento ' + kind);
    e.textContent = text;
    this.hud.events.prepend(e);
    this.events.push({ el: e, until: performance.now() + 2200 });
    while (this.hud.events.children.length > 4) this.hud.events.lastElementChild?.remove();
  }
  private bigText(text: string) {
    const b = this.hud.big;
    b.textContent = text;
    b.classList.remove('anim');
    void b.offsetWidth;
    b.classList.add('anim');
  }

  private updateHud(_dt: number) {
    const h = this.hud, me = this.me, p = me.progress, sc = this.score;
    const laps = this.cfg.laps;
    h.lap.textContent = this.cfg.mode === 'free' ? String(Math.max(0, p.lapsDone) + 1) : `${Math.min(laps, Math.max(0, p.lapsDone) + 1)}/${laps}`;
    const lapTime = this.started && p.lapsDone >= 0 ? this.time - p.lapStart : 0;
    h.time.textContent = fmtTime(this.cfg.mode === 'race' || this.cfg.mode === 'timeattack' ? (p.finished ? p.finishTime : this.time) : lapTime);
    h.best.textContent = isFinite(this.bestLap) ? `${tr('Mejor')} ${fmtTime(this.bestLap)}` : '';
    h.total.textContent = (sc.total).toLocaleString();
    if (sc.chain > 0) {
      h.drift.style.opacity = '1';
      h.cur.textContent = Math.round(sc.chain).toLocaleString();
      h.combo.textContent = `x${sc.combo.toFixed(1)}${sc.nearWall ? ' · ' + tr('¡AL MURO!') : ''}`;
      h.drift.classList.toggle('activo', sc.drifting);
    } else h.drift.style.opacity = '0';
    h.zone.textContent = sc.inZone && sc.drifting ? `${tr('ZONA DE DRIFT')} ${sc.inZone.id + 1}` : '';
    // eventos del puntaje
    for (const ev of sc.events.splice(0)) {
      this.flash(tr(ev.text.startsWith('Combo') ? 'Combo' : ev.text) + (ev.text.startsWith('Combo') ? ev.text.slice(5) : '') + (ev.points ? ` ${ev.points > 0 ? '+' : ''}${ev.points.toLocaleString()}` : ''), ev.kind === 'bad' ? 'bad' : 'good');
      if (ev.text === '¡CLIP!') sfx('clip'); else if (ev.kind === 'good') sfx('combo'); else if (ev.kind === 'bad') sfx('lost');
    }
    const now = performance.now();
    this.events = this.events.filter(e => { if (now > e.until) { e.el.classList.add('fuera'); setTimeout(() => e.el.remove(), 400); return false; } return true; });
    h.wrong.style.display = p.wrongWay > 1.5 ? '' : 'none';
    // tándem
    if (this.leader) {
      const lp = this.leader.pose();
      const d = Math.hypot(lp.x - me.state.x, lp.z - me.state.z);
      const close = d < 16;
      h.tandem.innerHTML = `${tr('Distancia al líder')}: <b>${d.toFixed(1)} m</b> ${close ? '· ' + tr('¡Pegado!') : d > 40 ? '· ' + tr('¡Te quedás atrás!') : ''}<br><small>${tr('Tándem')}: ${Math.round(sc.tandemPoints).toLocaleString()}</small>`;
      h.tandem.classList.toggle('cerca', close);
    }
    // online o contra la IA: tabla y posición
    if (this.cfg.online || this.cfg.mode === 'race') {
      const st = this.computeStandings();
      const mine = st.find(s => s.id === this.me.id);
      if (this.cfg.mode === 'race' && mine) { h.posBox.style.display = ''; h.pos.textContent = `${mine.pos}/${st.length}`; }
      h.table.innerHTML = st.map(s => `<div class="${s.id === this.me.id ? 'yo' : ''}"><span>${s.pos}. ${esc(s.name)}</span><b>${this.cfg.mode === 'race' ? (s.done ? '🏁' : '') : this.cfg.mode === 'tandem' ? s.tandem.toLocaleString() : s.score.toLocaleString()}</b></div>`).join('');
    }
    this.drawTacho();
    if (settings.showMinimap) this.drawMinimap();
    if (!this.started && this.countdown > 3) this.hud.big.textContent = '';
    void isHeld;
  }

  private onResize = () => { /* se ajusta en cada frame */ };

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    clearInterval(this.bgTimer);
    closeModal();
    setInGame(false);
    delete document.body.dataset.ingame;
    this.offDevice?.();
    window.removeEventListener('resize', this.onResize);
    if (this.cfg.online) { this.cfg.online.onMessage = null; this.cfg.online.onLeave = null; }
    for (const c of this.cars) { c.voice?.stop(); c.model.dispose(); }
    this.tire?.stop();
    this.leaderModel?.dispose();
    this.ghostModel?.dispose();
    this.particles.dispose();
    this.skids.dispose();
    this.rig.dispose();
    this.world.dispose();
    getRenderer().domElement.remove();
  }
}
