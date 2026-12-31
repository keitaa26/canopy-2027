export type ShellTier = 'small' | 'medium' | 'large' | 'mega';

export type BurstShape =
  | 'peony'
  | 'chrysanthemum'
  | 'willow'
  | 'ring'
  | 'palm'
  | 'crossette'
  | 'text2027'
  | 'heart'
  | 'star'
  | 'flower'
  | 'waterfall'
  | 'customText';

export interface ParallaxOffset {
  x: number;
  y: number;
}

export type ShowPace = 'normal' | 'calm';

export type ShowPhase =
  | 'prelude'
  | 'rhythm'
  | 'signature2027'
  | 'finale'
  | 'intermission';

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface FireworkPalette {
  id: string;
  name: string;
  primary: RGB;
  secondary: RGB;
  accent: RGB;
  ember: RGB;
}

export interface LightSource {
  x: number;
  y: number;
  color: RGB;
  intensity: number;
  maxIntensity: number;
  radius: number;
  age: number;
  life: number;
}

export interface CameraShake {
  x: number;
  y: number;
}

export interface Rocket {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  gravity: number;
  age: number;
  flightTime: number;
  wobbleAmp: number;
  wobbleFreq: number;
  wobblePhase: number;
  corkscrew: boolean;
  tier: ShellTier;
  shape: BurstShape;
  palette: FireworkPalette;
  multiColor: boolean;
  customText?: string;
  trailTimer: number;
}

export interface Particle {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  drag: number;
  gravity: number;
  age: number;
  life: number;
  size: number;
  alpha: number;
  trailLength: number;
  color: RGB;
  shiftColor: RGB;
  hasColorShift: boolean;
  ember: RGB;
  twinklePhase: number;
  twinkleSpeed: number;
  twinkleAmount: number;
  spin: number;
  secondaryBurst: boolean;
  splitTime: number;
  hasSplit: boolean;
  palmTrail: boolean;
  isCoreSpark: boolean;
  emitTimer: number;
  tier: ShellTier;
  holdColorFactor: number;
}

export interface LaunchOptions {
  targetX?: number;
  targetY?: number;
  startX?: number;
  tier?: ShellTier;
  shape?: BurstShape;
  palette?: FireworkPalette;
  multiColor?: boolean;
  customText?: string;
  instant?: boolean;
}

export interface BurstEvent {
  x: number;
  y: number;
  tier: ShellTier;
  shape: BurstShape;
  palette: FireworkPalette;
}

export interface SpatialPos3D {
  x: number;
  y: number;
  z: number;
}

export interface FireworkCallbacks {
  onLaunch?: (tier: ShellTier, xNorm: number, worldPos?: SpatialPos3D) => void;
  onBurst?: (event: BurstEvent, xNorm: number, worldPos?: SpatialPos3D) => void;
  onCrackle?: (tier: ShellTier, xNorm: number, worldPos?: SpatialPos3D) => void;
}

export interface FireworkLight3D {
  x: number;
  y: number;
  z: number;
  color: RGB;
  intensity: number;
  radius: number;
}

export interface IFireworkEmitter {
  launch(options?: LaunchOptions): void;
  launchFanSalvo(count?: number, reverse?: boolean): void;
  launchSwipeBarrage(points: Array<{ x: number; y: number }>): void;
  spawnCursorSparkle(x: number, y: number, vx: number, vy: number): void;
  spawnTapRipple(x: number, y: number): void;
  getViewportSize(): { width: number; height: number };
}

export interface ISkyInteractor {
  releaseLantern(x: number): void;
  pulseNearbyLanterns(x: number, y: number): void;
}
