// Motor de audio con Web Audio API: sintetizador por pasos y reloj de audio.
// El reloj de la canción (time()) es la referencia para sincronizar la física.
import { buildPattern, getSong, type Pattern, type SongDef } from './songs.ts';

const midiToHz = (m: number) => 440 * 2 ** ((m - 69) / 12);

export class Music {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicGain!: GainNode;
  private sfxGain!: GainNode;
  private noise!: AudioBuffer;
  private timer: number | null = null;
  private song: SongDef | null = null;
  private pattern: Pattern | null = null;
  private stepDur = 0.125;
  private startCtx = 0; // ctx.currentTime en el que la canción estaría en t = 0
  private nextStep = 0;
  private playing = false;
  private fileSource: AudioBufferSourceNode | null = null;
  private fileCache = new Map<string, AudioBuffer>();
  private fallbackStart = 0;
  private fallbackOffset = 0;
  /** Intensidad del último golpe de bombo (para efectos visuales). */
  beat = 0;
  private lastKick = -1;

  musicVolume = 0.7;
  sfxVolume = 0.8;

  ensure(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext({ latencyHint: 'interactive' });
      this.master = this.ctx.createGain();
      this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.connect(this.master);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.connect(this.master);
      const len = this.ctx.sampleRate;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      let seed = 12345;
      for (let i = 0; i < len; i++) data[i] = ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  setVolumes(music: number, sfx: number) {
    this.musicVolume = music;
    this.sfxVolume = sfx;
    this.applyVolumes();
  }

  private applyVolumes() {
    if (!this.ctx) return;
    this.musicGain.gain.value = this.musicVolume * 0.6;
    this.sfxGain.gain.value = this.sfxVolume * 0.7;
  }

  /** Empieza a sonar la canción desde `offset` segundos. */
  async play(songId: string, offset = 0) {
    this.stop();
    const ctx = this.ensure();
    this.fallbackStart = performance.now();
    this.fallbackOffset = offset;
    if (songId.startsWith('file:')) {
      const buf = await this.loadFile(songId.slice(5));
      if (buf) {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        src.connect(this.musicGain);
        const when = ctx.currentTime + 0.05;
        src.start(when, offset % buf.duration);
        this.fileSource = src;
        this.startCtx = when - offset;
        this.playing = true;
        return;
      }
      songId = 'pulso-01'; // si el archivo no existe, usar una canción procedural
    }
    const song = getSong(songId) ?? getSong('pulso-01')!;
    this.song = song;
    this.pattern = buildPattern(song);
    this.stepDur = 60 / song.bpm / 4;
    const when = ctx.currentTime + 0.05;
    this.startCtx = when - offset;
    this.nextStep = Math.ceil(offset / this.stepDur - 1e-6);
    this.playing = true;
    this.lastKick = -1;
    this.schedule();
    this.timer = window.setInterval(() => this.schedule(), 25);
  }

  stop() {
    this.playing = false;
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null;
    if (this.fileSource) {
      try { this.fileSource.stop(); } catch { /* ya detenido */ }
      this.fileSource = null;
    }
    // Silencia de golpe las notas ya programadas
    if (this.ctx) {
      const old = this.musicGain;
      old.gain.setTargetAtTime(0, this.ctx.currentTime, 0.01);
      setTimeout(() => old.disconnect(), 200);
      this.musicGain = this.ctx.createGain();
      this.musicGain.connect(this.master);
      this.applyVolumes();
    }
  }

  /** Segundos de canción transcurridos (reloj de audio). */
  time(): number {
    if (this.ctx && this.ctx.state === 'running' && this.playing) {
      // getOutputTimestamp compensa la latencia de salida cuando está disponible
      const ts = this.ctx.getOutputTimestamp?.();
      const now = ts && ts.contextTime ? ts.contextTime : this.ctx.currentTime;
      return Math.max(0, now - this.startCtx);
    }
    return this.fallbackOffset + (performance.now() - this.fallbackStart) / 1000;
  }

  isAudioClock() {
    return !!this.ctx && this.ctx.state === 'running' && this.playing;
  }

  private async loadFile(name: string): Promise<AudioBuffer | null> {
    if (this.fileCache.has(name)) return this.fileCache.get(name)!;
    try {
      const res = await fetch(`assets/music/${encodeURIComponent(name)}`);
      if (!res.ok) return null;
      const buf = await this.ensure().decodeAudioData(await res.arrayBuffer());
      this.fileCache.set(name, buf);
      return buf;
    } catch {
      return null;
    }
  }

  private schedule() {
    if (!this.ctx || !this.playing || !this.pattern) return;
    const horizon = this.ctx.currentTime + 0.15;
    const p = this.pattern;
    while (this.startCtx + this.nextStep * this.stepDur < horizon) {
      const t = this.startCtx + this.nextStep * this.stepDur;
      const i = ((this.nextStep % p.steps) + p.steps) % p.steps;
      if (t >= this.ctx.currentTime - 0.01) this.playStep(i, t);
      this.nextStep++;
    }
    // Decaimiento del indicador de pulso
    const songT = this.time();
    const curStep = Math.floor(songT / this.stepDur);
    const idx = ((curStep % p.steps) + p.steps) % p.steps;
    if (p.kick[idx] && curStep !== this.lastKick) { this.beat = 1; this.lastKick = curStep; }
  }

  private playStep(i: number, t: number) {
    const p = this.pattern!;
    const song = this.song!;
    if (p.kick[i]) this.kick(t);
    if (p.snare[i]) this.snare(t);
    if (p.hat[i]) this.hat(t, p.hat[i] === 2);
    const b = p.bass[i];
    if (b !== null) this.synth(t, midiToHz(b), this.stepDur * 1.8, song.bass, 0.32, 700 + song.energy * 150);
    const l = p.lead[i];
    if (l !== null) this.synth(t, midiToHz(l), this.stepDur * 0.9, song.lead, 0.13, 2600);
    if (i % 16 === 0) {
      for (const n of p.chords[Math.floor(i / 16)]) this.synth(t, midiToHz(n), this.stepDur * 15, 'triangle', 0.045, 1200, 0.4);
    }
  }

  private kick(t: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(0.9, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    o.connect(g).connect(this.musicGain);
    o.start(t);
    o.stop(t + 0.25);
  }

  private noiseHit(t: number, dur: number, freq: number, gain: number, dest: AudioNode, type: BiquadFilterType = 'highpass') {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f).connect(g).connect(dest);
    src.start(t, Math.random() * 0.5);
    src.stop(t + dur + 0.02);
  }

  private snare(t: number) {
    this.noiseHit(t, 0.16, 1500, 0.45, this.musicGain);
    const ctx = this.ctx!;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(220, t);
    g.gain.setValueAtTime(0.25, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.connect(g).connect(this.musicGain);
    o.start(t);
    o.stop(t + 0.12);
  }

  private hat(t: number, open: boolean) {
    this.noiseHit(t, open ? 0.12 : 0.035, 7500, open ? 0.14 : 0.1, this.musicGain);
  }

  private synth(t: number, hz: number, dur: number, type: OscillatorType, gain: number, cutoff: number, attack = 0.005) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = type;
    o.frequency.value = hz;
    f.type = 'lowpass';
    f.frequency.setValueAtTime(cutoff, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(200, cutoff * 0.3), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f).connect(g).connect(this.musicGain);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  // ---------- Efectos de sonido ----------
  sfx(kind: 'death' | 'checkpoint' | 'complete' | 'click' | 'coin') {
    const ctx = this.ensure();
    const t = ctx.currentTime + 0.01;
    const tone = (hz: number, at: number, dur: number, type: OscillatorType = 'square', gain = 0.2) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.value = hz;
      g.gain.setValueAtTime(gain, at);
      g.gain.exponentialRampToValueAtTime(0.001, at + dur);
      o.connect(g).connect(this.sfxGain);
      o.start(at);
      o.stop(at + dur + 0.02);
    };
    switch (kind) {
      case 'death':
        this.noiseHit(t, 0.45, 300, 0.8, this.sfxGain, 'lowpass');
        tone(110, t, 0.3, 'sawtooth', 0.25);
        break;
      case 'checkpoint': tone(880, t, 0.08); tone(1320, t + 0.06, 0.1); break;
      case 'coin': tone(1046, t, 0.08, 'triangle', 0.3); tone(1568, t + 0.07, 0.18, 'triangle', 0.3); break;
      case 'click': tone(660, t, 0.04, 'triangle', 0.15); break;
      case 'complete':
        [523, 659, 784, 1046].forEach((hz, i) => tone(hz, t + i * 0.1, 0.25, 'square', 0.18));
        break;
    }
  }
}

export const music = new Music();
