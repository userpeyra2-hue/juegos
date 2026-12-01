// Tipos compartidos por la física, los datos, el garage, las pistas y el online.

export type Surface = 'asphalt' | 'wet' | 'cobble' | 'dirt' | 'gravel' | 'sand' | 'grass';
export const SURFACES: Surface[] = ['asphalt', 'wet', 'cobble', 'dirt', 'gravel', 'sand', 'grass'];

export type DiffType = 'open' | 'lsd' | 'locked';
export type TireCompound = 'street' | 'semislick' | 'drift' | 'dirt';
export type EngineId = 'i4t' | 'v6' | 'v8' | 'rotary' | 'electric';
export type UpgradeId = 'turbo' | 'exhaust' | 'intake' | 'ecu' | 'gearbox' | 'diff' | 'brakes' | 'suspension' | 'weight';
export const UPGRADES: UpgradeId[] = ['turbo', 'exhaust', 'intake', 'ecu', 'gearbox', 'diff', 'brakes', 'suspension', 'weight'];

export interface BodyStyle {
  length: number; // m
  width: number;
  height: number; // altura total
  /** Perfil lateral: puntos [x (0 = trompa, 1 = cola), y (0..1 de la altura de carrocería)] */
  profile: [number, number][];
  /** Habitáculo: [inicio parabrisas, inicio techo, fin techo, fin luneta] en fracción del largo */
  cabin: [number, number, number, number];
  cabinWidth: number; // fracción del ancho
  doors: 2 | 4;
  bed?: boolean; // caja de pickup
}

export interface CarDef {
  id: string;
  name: string;
  desc: string;
  price: number;
  mass: number; // kg sin motor
  weightFront: number; // 0..1 con el motor de serie
  grip: number; // multiplicador
  steerAngle: number; // grados
  wheelbase: number;
  track: number; // trocha
  cgHeight: number;
  wheelRadius: number;
  engine: EngineId;
  engineTune: number; // multiplicador de potencia de serie
  enginePos: number; // -1 (adelante) .. 1 (atrás): cuánto mueve el reparto un motor pesado
  gears: number[];
  finalDrive: number;
  dragCoef: number;
  body: BodyStyle;
  color: string;
}

export interface EngineDef {
  id: EngineId;
  name: string;
  desc: string;
  price: number;
  mass: number;
  idle: number;
  redline: number;
  /** [rpm, torque Nm] */
  curve: [number, number][];
  inertia: number;
  turbo: { boost: number; lag: number } | null;
  electric: { heatPerKw: number; cool: number; maxTemp: number } | null;
  surface: Record<Surface, number>;
  sound: { kind: 'i4' | 'v6' | 'v8' | 'rotary' | 'electric'; cylinders: number };
}

export interface Tuning {
  pressureF: number; pressureR: number; // psi
  camberF: number; camberR: number; // grados
  toeF: number; toeR: number; // grados (+ = convergencia)
  springF: number; springR: number; // 1..10
  damperF: number; damperR: number; // 1..10
  arbF: number; arbR: number; // 1..10
  finalDrive: number;
  gearSpread: number; // 0.8 (corta) .. 1.2 (larga)
  diffType: DiffType;
  diffLock: number; // 0..1
  steerAngle: number; // grados
  brakeBias: number; // 0..1 adelante
}

export interface Decal {
  shape: string;
  color: string;
  x: number; y: number; // 0..1 sobre la zona
  scale: number;
  rot: number; // grados
  zone: 'side' | 'hood' | 'roof';
  text?: string;
}

export interface Visual {
  color1: string;
  color2: string;
  finish: 'matte' | 'gloss' | 'metallic' | 'pearl';
  frontBumper: number;
  rearBumper: number;
  skirts: number;
  spoiler: number;
  hood: number;
  wheel: number;
  wheelColor: string;
  wheelSize: number; // pulgadas
  rideHeight: number; // -1..1
  camber: number; // grados visuales
  tint: number; // 0..1
  headlight: string;
  underglow: string; // '' = apagado
  decals: Decal[];
}

/** Lo que el jugador tiene de un auto: motor, mejoras, neumáticos, tuning y estética. */
export interface OwnedCar {
  carId: string;
  engine: EngineId;
  upgrades: Record<UpgradeId, number>; // 0..4
  tires: TireCompound;
  tuning: Tuning;
  visual: Visual;
  setups: { name: string; tuning: Tuning }[];
}

// ---------- Pistas ----------
export type TimeOfDay = 'dawn' | 'morning' | 'noon' | 'afternoon' | 'sunset' | 'night';
export type Theme = 'andes' | 'favela' | 'forest' | 'coast' | 'city' | 'village' | 'alps' | 'lagos' | 'outback' | 'canyon' | 'jungle' | 'test';

/** Piezas sólidas sobre la pista (chocan los autos y la IA las esquiva). */
export type PropType = 'obelisco' | 'casas' | 'columna' | 'ruina' | 'fuente' | 'cabina' | 'pilon' | 'macetero' | 'torre' | 'observatorio';
export interface TrackProp { type: PropType; x: number; z: number }
/** Decorado grande (monumentos, puentes): no está sobre la calzada. */
export type DecorType = 'coliseo' | 'puente' | 'puente_arco' | 'puente_atirantado' | 'opera' | 'basilica' | 'piramide' | 'favela';
export interface TrackDecor { type: DecorType; x: number; z: number; x2?: number; z2?: number }

/** Punto de control: [x, z, altura, ancho?, superficie?] (ancho y superficie siguen hasta que cambien) */
export type TrackPoint = [number, number, number, number?, Surface?];

export interface TrackDef {
  id: string;
  country: string;
  name: string;
  desc: string;
  flag: string;
  lat: number;
  lon: number;
  time: TimeOfDay;
  theme: Theme;
  shoulder: Surface;
  wall: 'rail' | 'concrete' | 'tires' | 'rock' | 'fence';
  points: TrackPoint[];
  laps: number;
  price?: number;
  /** Pista icónica de un país: id de la pista principal de ese país. */
  parent?: string;
  props?: TrackProp[];
  decor?: TrackDecor[];
}

export type GameMode = 'free' | 'timeattack' | 'driftattack' | 'tandem' | 'race' | 'battle';
