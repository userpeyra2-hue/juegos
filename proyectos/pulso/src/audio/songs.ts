// Canciones originales generadas proceduralmente (sin samples ni música de terceros).
// Cada canción se describe con unos pocos parámetros y una semilla; los patrones
// de batería, bajo y melodía se generan de forma determinista a partir de ellos.

export interface SongDef {
  id: string;
  name: string;
  bpm: number;
  root: number; // nota MIDI de la tónica
  scale: 'minor' | 'major' | 'dorian' | 'phrygian' | 'lydian';
  seed: number;
  energy: 1 | 2 | 3 | 4 | 5;
  lead: OscillatorType;
  bass: OscillatorType;
}

export const SONGS: SongDef[] = [
  { id: 'pulso-01', name: 'Primer Latido', bpm: 120, root: 57, scale: 'major', seed: 11, energy: 1, lead: 'square', bass: 'sawtooth' },
  { id: 'pulso-02', name: 'Saltos de Luz', bpm: 124, root: 59, scale: 'dorian', seed: 23, energy: 2, lead: 'triangle', bass: 'sawtooth' },
  { id: 'pulso-03', name: 'Turbina', bpm: 128, root: 55, scale: 'minor', seed: 37, energy: 2, lead: 'sawtooth', bass: 'square' },
  { id: 'pulso-04', name: 'Cielo al Revés', bpm: 126, root: 60, scale: 'lydian', seed: 41, energy: 3, lead: 'square', bass: 'sawtooth' },
  { id: 'pulso-05', name: 'Rebote', bpm: 130, root: 52, scale: 'dorian', seed: 53, energy: 3, lead: 'triangle', bass: 'square' },
  { id: 'pulso-06', name: 'Marchas', bpm: 132, root: 58, scale: 'minor', seed: 67, energy: 3, lead: 'square', bass: 'sawtooth' },
  { id: 'pulso-07', name: 'Platillo', bpm: 134, root: 56, scale: 'phrygian', seed: 71, energy: 4, lead: 'sawtooth', bass: 'square' },
  { id: 'pulso-08', name: 'Reflejo Chico', bpm: 136, root: 61, scale: 'major', seed: 83, energy: 3, lead: 'square', bass: 'triangle' },
  { id: 'pulso-09', name: 'Zigzag', bpm: 140, root: 53, scale: 'minor', seed: 97, energy: 4, lead: 'sawtooth', bass: 'sawtooth' },
  { id: 'pulso-10', name: 'Engranaje', bpm: 138, root: 50, scale: 'phrygian', seed: 101, energy: 4, lead: 'square', bass: 'sawtooth' },
  { id: 'pulso-11', name: 'Todo a la Vez', bpm: 145, root: 57, scale: 'dorian', seed: 113, energy: 5, lead: 'sawtooth', bass: 'square' },
  { id: 'pulso-12', name: 'Núcleo Rojo', bpm: 150, root: 49, scale: 'phrygian', seed: 127, energy: 5, lead: 'square', bass: 'sawtooth' },
];

export const getSong = (id: string) => SONGS.find(s => s.id === id);

const SCALES: Record<SongDef['scale'], number[]> = {
  minor: [0, 2, 3, 5, 7, 8, 10],
  major: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
};

export interface Pattern {
  steps: number; // pasos de semicorchea por vuelta
  kick: boolean[];
  snare: boolean[];
  hat: (0 | 1 | 2)[]; // 0 nada, 1 cerrado, 2 abierto
  bass: (number | null)[]; // notas MIDI
  lead: (number | null)[];
  chords: number[][]; // notas MIDI por compás (pad)
}

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

const PROGRESSIONS = [[0, 5, 3, 4], [0, 3, 5, 4], [0, 4, 5, 3], [0, 6, 5, 4], [0, 2, 5, 4], [5, 3, 0, 4]];

/** Genera 4 compases (64 semicorcheas) de música a partir de la definición. */
export function buildPattern(song: SongDef): Pattern {
  const r = rng(song.seed);
  const scale = SCALES[song.scale];
  const note = (degree: number, octave = 0) => {
    const d = ((degree % 7) + 7) % 7;
    const o = Math.floor(degree / 7);
    return song.root + scale[d] + 12 * (o + octave);
  };
  const prog = PROGRESSIONS[Math.floor(r() * PROGRESSIONS.length)];
  const steps = 64;
  const kick: boolean[] = [], snare: boolean[] = [], hat: (0 | 1 | 2)[] = [];
  const bass: (number | null)[] = [], lead: (number | null)[] = [];
  const e = song.energy;
  const kickVariant = Math.floor(r() * 3);
  const leadRhythm = Array.from({ length: 16 }, (_, i) => (i % 4 === 0 ? 0.95 : i % 2 === 0 ? 0.55 + e * 0.05 : 0.15 + e * 0.07) > r());
  const arp = [0, 2, 4, 7, 4, 2, 9, 7].map(x => x + (r() < 0.3 ? 1 : 0));

  for (let i = 0; i < steps; i++) {
    const bar = Math.floor(i / 16);
    const pos = i % 16;
    const chordRoot = prog[bar];
    // Batería
    let k = pos % 4 === 0;
    if (kickVariant === 1 && pos === 10) k = true;
    if (kickVariant === 2 && (pos === 6 || pos === 14) && e >= 3) k = true;
    if (e === 1 && pos % 8 === 4) k = false;
    kick.push(k);
    snare.push(pos === 4 || pos === 12 || (e >= 4 && bar === 3 && pos >= 12));
    hat.push(e >= 3 ? (pos % 4 === 2 ? 2 : 1) : (pos % 2 === 0 ? (pos % 4 === 2 ? 2 : 1) : 0));
    // Bajo: corcheas con saltos de octava
    if (pos % 2 === 0) bass.push(note(chordRoot, (pos % 8 === 6 && e >= 2) ? 0 : -1));
    else bass.push(e >= 4 && pos % 4 === 3 ? note(chordRoot + 4, -1) : null);
    // Melodía: arpegio sobre el acorde con ritmo de la semilla
    if (leadRhythm[pos] && !(e === 1 && bar % 2 === 1 && pos > 8)) {
      lead.push(note(chordRoot + arp[(pos + bar * 3) % arp.length], 1));
    } else lead.push(null);
  }
  const chords = prog.map(d => [note(d), note(d + 2), note(d + 4)]);
  return { steps, kick, snare, hat, bass, lead, chords };
}
