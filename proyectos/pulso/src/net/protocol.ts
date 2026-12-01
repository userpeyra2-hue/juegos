// Mensajes que viajan por los DataChannels entre el host y los jugadores.
import type { Mode } from '../engine/types.ts';

export interface RoomSettings {
  name: string;
  deathlink: boolean;
  syncStart: boolean;
  practiceAllowed: boolean;
  maxPlayers: number;
  password: string;
  showNames: boolean;
  showIcons: boolean;
  ghostOpacity: number;
  race: 'off' | 'first' | 'farthest';
  raceAttempts: number;
}

export const DEFAULT_ROOM: RoomSettings = {
  name: '', deathlink: false, syncStart: true, practiceAllowed: true, maxPlayers: 6, password: '',
  showNames: true, showIcons: true, ghostOpacity: 0.45, race: 'off', raceAttempts: 5,
};

export interface PlayerInfo {
  id: string;
  name: string;
  c1: string;
  c2: string;
  icons: Record<Mode, number>;
  ping: number;
  host: boolean;
  best: number;
  attempts: number;
  done: boolean;
  out: boolean; // se quedó sin intentos (carrera)
}

/** Estado compacto del jugador para los fantasmas: [x, y, rot, modo, gravedad, mini, tick] */
export type NetState = [number, number, number, number, number, number, number];
export const MODE_CODE: Mode[] = ['cube', 'ship', 'ball', 'ufo', 'wave', 'robot'];

export interface LevelOffer { official?: string; hash: string; size: number; chunks: number; name: string }

export type Msg =
  // jugador -> host
  | { t: 'hello'; name: string; c1: string; c2: string; icons: Record<Mode, number>; password: string }
  | { t: 'lvl-ok' }
  | { t: 'lvl-bad'; reason: string }
  | { t: 'pong'; n: number }
  // ambos sentidos
  | { t: 'chat'; text: string; from?: string }
  | { t: 'st'; s: NetState; id?: string }
  | { t: 'death'; tick: number; pct: number; id?: string }
  | { t: 'cp'; tick: number; id?: string }
  | { t: 'attempt'; n: number; id?: string }
  | { t: 'done'; attempts: number; id?: string }
  // host -> jugador
  | { t: 'welcome'; you: string; settings: RoomSettings; players: PlayerInfo[] }
  | { t: 'level'; offer: LevelOffer }
  | { t: 'chunk'; i: number; data: string }
  | { t: 'players'; list: PlayerInfo[] }
  | { t: 'settings'; settings: RoomSettings }
  | { t: 'sys'; text: string }
  | { t: 'start'; countdown: boolean }
  | { t: 'reset' }
  | { t: 'winner'; id: string; name: string; reason: string }
  | { t: 'lobby' }
  | { t: 'ping'; n: number }
  | { t: 'kicked' }
  | { t: 'denied'; reason: string };
