// Acceso tipado a los datos del juego (data/*.json).
import carsJson from './cars.json';
import enginesJson from './engines.json';
import partsJson from './parts.json';
import tracksJson from './tracks.json';
import type { CarDef, EngineDef, EngineId, Surface, TireCompound, TrackDef, UpgradeId } from '../types.ts';

export const CARS = carsJson as unknown as CarDef[];
export const ENGINES = enginesJson as unknown as EngineDef[];
export const TRACKS = tracksJson as unknown as TrackDef[];
/** Pista principal de cada país (las del globo) */
export const COUNTRY_TRACKS = TRACKS.filter(t => t.id !== 'test' && !t.parent);
/** Todas las pistas de carrera: principales e icónicas */
export const RACE_TRACKS = TRACKS.filter(t => t.id !== 'test');
/** La pista icónica (final) de un país */
export const finalTrack = (countryId: string) => TRACKS.find(t => t.parent === countryId);

export interface TireDef { name: string; price: number; desc: string; grip: Record<Surface, number>; falloff: number }
export interface UpgradeDef { name: string; base: number; desc: string }
export const PARTS = partsJson as unknown as {
  frontBumper: string[]; rearBumper: string[]; skirts: string[]; spoiler: string[]; hood: string[];
  wheels: string[]; finishes: Record<string, string>; decals: string[];
  tires: Record<TireCompound, TireDef>;
  upgrades: Record<UpgradeId, UpgradeDef>;
};

export const carDef = (id: string) => CARS.find(c => c.id === id) ?? CARS[0];
export const engineDef = (id: EngineId) => ENGINES.find(e => e.id === id) ?? ENGINES[0];
export const trackDef = (id: string) => TRACKS.find(t => t.id === id) ?? TRACKS[0];

export const upgradeCost = (id: UpgradeId, level: number) => PARTS.upgrades[id].base * level;

export const SURFACE_NAMES: Record<Surface, string> = {
  asphalt: 'Asfalto', wet: 'Asfalto mojado', cobble: 'Adoquín', dirt: 'Tierra', gravel: 'Ripio', sand: 'Arena', grass: 'Pasto',
};
export const TIME_NAMES: Record<string, string> = {
  dawn: 'Amanecer', morning: 'Mañana', noon: 'Mediodía', afternoon: 'Tarde', sunset: 'Atardecer', night: 'Noche',
};
