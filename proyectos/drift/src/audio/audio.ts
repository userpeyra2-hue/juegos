// Sonido sintetizado con Web Audio: motor (distinto para cada tipo), turbo, neumáticos según el piso,
// viento, golpes, cambios, interfaz y una música de fondo generada por código.
import { settings } from '../save.ts';
import type { Surface } from '../types.ts';

let ctx: AudioContext | null = null;
let master: GainNode, musicBus: GainNode, engineBus: GainNode, sfxBus: GainNode;
let noiseBuf: AudioBuffer;

export function audioCtx(): AudioContext | null {
  if (ctx) return ctx;
  try {
    ctx = new AudioContext();
  } catch { return null; }
  master = ctx.createGain();
  master.connect(ctx.destination);
  musicBus = ctx.createGain(); musicBus.connect(master);
  engineBus = ctx.createGain(); engineBus.connect(master);
  sfxBus = ctx.createGain(); sfxBus.connect(master);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  applyVolumes();
  return ctx;
}
/** Hay que llamarla tras un clic o tecla (política de los navegadores). */
export function unlockAudio() {
  const c = audioCtx();
  if (c && c.state === 'suspended') c.resume();
}
export function applyVolumes() {
  if (!ctx) return;
  master.gain.value = settings.volMaster;
  musicBus.gain.value = settings.volMusic * 0.5;
  engineBus.gain.value = settings.volEngine * 0.6;
  sfxBus.gain.value = settings.volSfx;
}

function noise(): AudioBufferSourceNode {
  const s = ctx!.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  s.loopStart = Math.random();
  return s;
}

function shaper(amount: number) {
  const ws = ctx!.createWaveShaper();
  const n = 256, curve = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; curve[i] = Math.tanh(x * amount); }
  ws.curve = curve;
  return ws;
}

// ---------- Motor ----------
export type EngineKind = 'i4' | 'v6' | 'v8' | 'rotary' | 'electric';
export interface EngineSoundInput { rpm: number; throttle: number; boost: number; limiter: boolean; exhaust: number }

export class EngineVoice {
  private oscs: OscillatorNode[] = [];
  private out: GainNode;
  private filter: BiquadFilterNode;
  private body: GainNode;
  private turbo: OscillatorNode | null = null;
  private turboGain: GainNode | null = null;
  private lope: GainNode | null = null;
  private lopeOsc: OscillatorNode | null = null;
  private pan: StereoPannerNode;
  private kind: EngineKind;
  private lastBoost = 0;
  private lastThrottle = 0;
  private stopped = false;

  constructor(kind: EngineKind, hasTurbo: boolean) {
    const c = audioCtx()!;
    this.kind = kind;
    this.out = c.createGain();
    this.out.gain.value = 0;
    this.pan = c.createStereoPanner();
    this.out.connect(this.pan).connect(engineBus);
    this.filter = c.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.Q.value = kind === 'rotary' ? 6 : 1.2;
    this.body = c.createGain();
    const drive = shaper(kind === 'v8' ? 3 : kind === 'electric' ? 1 : 2.2);
    this.body.connect(drive).connect(this.filter).connect(this.out);
    const add = (type: OscillatorType, gain: number, detune = 0) => {
      const o = c.createOscillator();
      o.type = type;
      o.detune.value = detune;
      const g = c.createGain();
      g.gain.value = gain;
      o.connect(g).connect(this.body);
      o.start();
      this.oscs.push(o);
    };
    if (kind === 'electric') {
      add('sine', 0.5); add('sine', 0.18); add('triangle', 0.08);
    } else if (kind === 'rotary') {
      add('square', 0.35); add('sawtooth', 0.3, 8); add('sawtooth', 0.15, -1200);
    } else if (kind === 'v8') {
      add('sawtooth', 0.45); add('sawtooth', 0.35, -1200); add('square', 0.12, 7);
      // "lope" del V8: el volumen tiembla a la mitad de la frecuencia de giro
      this.lope = c.createGain();
      this.lopeOsc = c.createOscillator();
      this.lopeOsc.type = 'sine';
      const depth = c.createGain(); depth.gain.value = 0.35;
      this.lopeOsc.connect(depth).connect(this.lope.gain);
      this.lopeOsc.start();
    } else if (kind === 'v6') {
      add('sawtooth', 0.4); add('triangle', 0.3, -1200); add('sawtooth', 0.12, 12);
    } else {
      add('sawtooth', 0.4); add('square', 0.25, -1200); add('sawtooth', 0.1, 5);
    }
    if (hasTurbo) {
      this.turbo = c.createOscillator();
      this.turbo.type = 'sine';
      this.turboGain = c.createGain();
      this.turboGain.gain.value = 0;
      this.turbo.connect(this.turboGain).connect(this.out);
      this.turbo.start();
    }
  }

  update(s: EngineSoundInput, volume: number, pan = 0) {
    if (!ctx || this.stopped) return;
    const t = ctx.currentTime;
    const rpm = Math.max(this.kind === 'electric' ? 300 : 600, s.rpm);
    const fires = this.kind === 'v8' ? 4 : this.kind === 'v6' ? 3 : this.kind === 'electric' ? 6 : 2;
    const f = (rpm / 60) * fires;
    const mults = this.kind === 'electric' ? [1, 2, 3.01] : [1, 1, 1];
    this.oscs.forEach((o, i) => o.frequency.setTargetAtTime(f * mults[i] * (this.kind === 'electric' ? 1 : 1), t, 0.02));
    if (this.lopeOsc) this.lopeOsc.frequency.setTargetAtTime(rpm / 120, t, 0.05);
    const load = 0.35 + 0.65 * s.throttle;
    const cutoff = (this.kind === 'electric' ? 2000 : 500) + s.throttle * 2600 + (rpm / 9000) * 1800 + s.exhaust * 300;
    this.filter.frequency.setTargetAtTime(cutoff, t, 0.04);
    let g = volume * load * (0.55 + s.exhaust * 0.06);
    if (s.limiter) g *= 0.6 + Math.random() * 0.4;
    this.out.gain.setTargetAtTime(g * 0.5, t, 0.03);
    this.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, pan)), t, 0.05);
    if (this.turbo && this.turboGain) {
      this.turbo.frequency.setTargetAtTime(1800 + s.boost * 4200, t, 0.05);
      this.turboGain.gain.setTargetAtTime(s.boost * 0.05 * volume, t, 0.05);
      // válvula de descarga al soltar el acelerador con presión
      if (this.lastBoost > 0.4 && s.throttle < 0.2 && this.lastThrottle > 0.6) blowOff(volume);
    }
    // petardeo al levantar en altas
    if (this.kind !== 'electric' && this.lastThrottle > 0.8 && s.throttle < 0.1 && rpm > 5000 && Math.random() < 0.5 + s.exhaust * 0.1) pops(volume * (0.5 + s.exhaust * 0.15));
    this.lastBoost = s.boost;
    this.lastThrottle = s.throttle;
  }

  stop() {
    if (this.stopped) return;
    this.stopped = true;
    const t = ctx!.currentTime;
    this.out.gain.setTargetAtTime(0, t, 0.05);
    setTimeout(() => {
      this.oscs.forEach(o => o.stop());
      this.turbo?.stop();
      this.lopeOsc?.stop();
      this.out.disconnect();
    }, 300);
  }
}

function blowOff(vol: number) {
  const c = ctx!;
  const n = noise();
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 3000; f.Q.value = 1.5;
  const g = c.createGain();
  const t = c.currentTime;
  g.gain.setValueAtTime(0.18 * vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
  f.frequency.exponentialRampToValueAtTime(900, t + 0.35);
  n.connect(f).connect(g).connect(sfxBus);
  n.start(); n.stop(t + 0.4);
}

function pops(vol: number) {
  const c = ctx!;
  const t = c.currentTime;
  const count = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < count; i++) {
    const n = noise();
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
    const g = c.createGain();
    const st = t + 0.05 + i * (0.06 + Math.random() * 0.05);
    g.gain.setValueAtTime(0, st);
    g.gain.linearRampToValueAtTime(0.35 * vol, st + 0.005);
    g.gain.exponentialRampToValueAtTime(0.001, st + 0.07);
    n.connect(f).connect(g).connect(sfxBus);
    n.start(st); n.stop(st + 0.1);
  }
}

// ---------- Neumáticos y viento ----------
export class TireVoice {
  private squeal: GainNode;
  private squealF: BiquadFilterNode;
  private crunch: GainNode;
  private crunchF: BiquadFilterNode;
  private wind: GainNode;
  private srcs: AudioBufferSourceNode[] = [];

  constructor() {
    const c = audioCtx()!;
    const mk = (type: BiquadFilterType, freq: number, q: number) => {
      const n = noise();
      const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = c.createGain(); g.gain.value = 0;
      n.connect(f).connect(g).connect(sfxBus);
      n.start();
      this.srcs.push(n);
      return { f, g };
    };
    const sq = mk('bandpass', 1100, 7); this.squeal = sq.g; this.squealF = sq.f;
    const cr = mk('lowpass', 500, 0.7); this.crunch = cr.g; this.crunchF = cr.f;
    this.wind = mk('lowpass', 400, 0.5).g;
  }

  /** slide: m/s de deslizamiento de las ruedas, surface: piso de las traseras */
  update(slide: number, speed: number, surface: Surface, volume: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const paved = surface === 'asphalt' || surface === 'wet' || surface === 'cobble';
    const s = Math.min(1, Math.max(0, (slide - 2) / 10));
    const wet = surface === 'wet' ? 0.4 : 1;
    this.squeal.gain.setTargetAtTime(paved ? s * 0.22 * volume * wet : 0, t, 0.05);
    this.squealF.frequency.setTargetAtTime(900 + s * 500 + Math.sin(t * 7) * 60, t, 0.05);
    const loose = paved ? (surface === 'cobble' ? 0.15 : 0) : 1;
    const roll = Math.min(1, speed / 30);
    this.crunch.gain.setTargetAtTime((roll * 0.12 + s * 0.3) * loose * volume, t, 0.06);
    this.crunchF.frequency.setTargetAtTime(surface === 'gravel' ? 1400 : surface === 'sand' ? 450 : 800, t, 0.1);
    this.wind.gain.setTargetAtTime(Math.min(1, speed / 60) ** 2 * 0.25 * volume, t, 0.1);
  }

  stop() {
    this.srcs.forEach(s => { try { s.stop(); } catch { /* ya parado */ } });
    this.squeal.disconnect(); this.crunch.disconnect(); this.wind.disconnect();
  }
}

// ---------- Efectos ----------
export function sfx(name: 'click' | 'hit' | 'shift' | 'money' | 'combo' | 'clip' | 'lost' | 'countdown' | 'go' | 'checkpoint' | 'finish', strength = 1) {
  const c = audioCtx();
  if (!c) return;
  const t = c.currentTime;
  const tone = (freq: number, dur: number, type: OscillatorType = 'sine', gain = 0.2, at = 0, slide = 0) => {
    const o = c.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(freq, t + at);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + at + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0, t + at);
    g.gain.linearRampToValueAtTime(gain, t + at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + at + dur);
    o.connect(g).connect(sfxBus);
    o.start(t + at); o.stop(t + at + dur + 0.05);
  };
  switch (name) {
    case 'click': tone(900, 0.05, 'square', 0.06); break;
    case 'shift': tone(180, 0.06, 'square', 0.08); break;
    case 'hit': {
      const n = noise(); const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600;
      const g = c.createGain(); g.gain.setValueAtTime(Math.min(0.8, 0.2 + strength * 0.06), t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      n.connect(f).connect(g).connect(sfxBus); n.start(); n.stop(t + 0.4);
      tone(70, 0.25, 'sine', Math.min(0.6, strength * 0.05));
      break;
    }
    case 'money': tone(1320, 0.12, 'square', 0.07); tone(1760, 0.25, 'square', 0.07, 0.08); break;
    case 'combo': tone(660, 0.1, 'triangle', 0.12); tone(990, 0.18, 'triangle', 0.12, 0.07); break;
    case 'clip': tone(1200, 0.08, 'square', 0.08); tone(1800, 0.12, 'square', 0.08, 0.05); break;
    case 'lost': tone(300, 0.35, 'sawtooth', 0.1, 0, 0.5); break;
    case 'countdown': tone(660, 0.15, 'square', 0.1); break;
    case 'go': tone(1320, 0.4, 'square', 0.12); break;
    case 'checkpoint': tone(880, 0.08, 'triangle', 0.1); tone(1175, 0.1, 'triangle', 0.1, 0.06); break;
    case 'finish': [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'square', 0.08, i * 0.1)); break;
  }
}

// ---------- Música ----------
let musicTimer = 0;
let musicOn = false;
const CHORDS = [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]]; // Am F G Em
export function startMusic() {
  const c = audioCtx();
  if (!c || musicOn) return;
  musicOn = true;
  let step = 0;
  let next = c.currentTime + 0.1;
  const bpm = 104, s16 = 60 / bpm / 4;
  const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
  const note = (freq: number, at: number, dur: number, type: OscillatorType, gain: number, cutoff = 3000) => {
    const o = c.createOscillator(); o.type = type; o.frequency.value = freq;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff;
    const g = c.createGain();
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(gain, at + 0.01); g.gain.exponentialRampToValueAtTime(0.001, at + dur);
    o.connect(f).connect(g).connect(musicBus);
    o.start(at); o.stop(at + dur + 0.05);
  };
  const drum = (at: number, kind: 'k' | 's' | 'h') => {
    if (kind === 'k') { note(110, at, 0.18, 'sine', 0.5); return; }
    const n = noise(); const f = c.createBiquadFilter();
    f.type = kind === 'h' ? 'highpass' : 'bandpass'; f.frequency.value = kind === 'h' ? 7000 : 1800;
    const g = c.createGain(); g.gain.setValueAtTime(kind === 'h' ? 0.05 : 0.18, at); g.gain.exponentialRampToValueAtTime(0.001, at + (kind === 'h' ? 0.04 : 0.15));
    n.connect(f).connect(g).connect(musicBus); n.start(at); n.stop(at + 0.2);
  };
  const tick = () => {
    if (!musicOn) return;
    while (next < c.currentTime + 0.25) {
      const bar = Math.floor(step / 16) % 4, s = step % 16;
      const chord = CHORDS[bar];
      if (s % 4 === 0) drum(next, 'k');
      if (s === 4 || s === 12) drum(next, 's');
      if (s % 2 === 1) drum(next, 'h');
      if (s % 2 === 0) note(midi(chord[0] - 24), next, s16 * 1.6, 'sawtooth', 0.12, 500);
      if (s === 0) chord.forEach(m => note(midi(m), next, s16 * 15, 'sawtooth', 0.035, 1800));
      if ([0, 3, 6, 10, 12].includes(s) && step % 64 >= 32) note(midi(chord[(s / 3) % 3 | 0] + 12), next, s16 * 2, 'square', 0.03, 2500);
      next += s16;
      step++;
    }
    musicTimer = window.setTimeout(tick, 60);
  };
  tick();
}
export function stopMusic() {
  musicOn = false;
  clearTimeout(musicTimer);
}
