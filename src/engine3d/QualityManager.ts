import { clamp } from '../utils/math';

export type QualityTier = 'ultra' | 'balanced' | 'mobile';

export interface QualitySettings {
  tier: QualityTier;
  dprCap: number;
  antialias: boolean;
  maxParticles: number;
  cloudScale: number;
  cloudSteps: number;
  grassCount: number;
  starCount: number;
  enableBloom: boolean;
  anisotropyCap: number;
  textureSize: number;
}

const QUALITY_STORAGE_KEY = 'canopy2027_quality';

const QUALITY_PRESETS: Record<QualityTier, QualitySettings> = {
  ultra: {
    tier: 'ultra',
    dprCap: 2.0,
    antialias: true,
    maxParticles: 40000,
    cloudScale: 0.5,
    cloudSteps: 20,
    grassCount: 12000,
    starCount: 3200,
    enableBloom: true,
    anisotropyCap: 8,
    textureSize: 512,
  },
  balanced: {
    tier: 'balanced',
    dprCap: 1.5,
    antialias: true,
    maxParticles: 25000,
    cloudScale: 0.4,
    cloudSteps: 12,
    grassCount: 6000,
    starCount: 2400,
    enableBloom: true,
    anisotropyCap: 6,
    textureSize: 512,
  },
  mobile: {
    tier: 'mobile',
    dprCap: 1.25,
    antialias: false,
    maxParticles: 14000,
    cloudScale: 0.33,
    cloudSteps: 8,
    grassCount: 2400,
    starCount: 1500,
    enableBloom: false,
    anisotropyCap: 4,
    textureSize: 256,
  },
};

function isQualityTier(value: string | null | undefined): value is QualityTier {
  return value === 'ultra' || value === 'balanced' || value === 'mobile';
}

function readStoredTier(): QualityTier | null {
  try {
    const raw = window.localStorage.getItem(QUALITY_STORAGE_KEY);
    return isQualityTier(raw) ? raw : null;
  } catch {
    return null;
  }
}

function writeStoredTier(tier: QualityTier): void {
  try {
    window.localStorage.setItem(QUALITY_STORAGE_KEY, tier);
  } catch {
    // Ignore storage errors (private browsing / quota).
  }
}

function detectInitialTier(): QualityTier {
  try {
    const params = new URLSearchParams(window.location.search);
    const queryTier = params.get('quality')?.toLowerCase();
    if (isQualityTier(queryTier)) {
      return queryTier;
    }
  } catch {
    // Ignore URL parsing errors.
  }

  const stored = readStoredTier();
  if (stored) {
    return stored;
  }

  let isCoarsePointer = false;
  try {
    isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  } catch {
    isCoarsePointer = false;
  }

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isMobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const isNarrowViewport = window.innerWidth < 768;

  if (isCoarsePointer || isMobileUa || isNarrowViewport) {
    return 'mobile';
  }

  const nav = navigator as Navigator & { deviceMemory?: number };
  const memory = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined;
  const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : undefined;

  if ((memory !== undefined && memory <= 4) || (cores !== undefined && cores <= 4)) {
    return 'balanced';
  }

  return 'ultra';
}

export class QualityManager {
  private tier: QualityTier;
  private adaptiveDprScale = 1.0;
  private smoothedFps = 60;
  private lowFpsDuration = 0;
  private highFpsDuration = 0;
  private adaptiveCooldown = 2.0;

  constructor(initialTier?: QualityTier) {
    this.tier = initialTier ?? detectInitialTier();
  }

  getTier(): QualityTier {
    return this.tier;
  }

  getSettings(): QualitySettings {
    return { ...QUALITY_PRESETS[this.tier] };
  }

  setTier(tier: QualityTier, persist = true): void {
    this.tier = tier;
    this.adaptiveDprScale = 1.0;
    this.resetAdaptiveMonitor();
    if (persist) {
      writeStoredTier(tier);
    }
  }

  resetAdaptiveMonitor(): void {
    this.smoothedFps = 60;
    this.lowFpsDuration = 0;
    this.highFpsDuration = 0;
    this.adaptiveCooldown = 2.0;
  }

  /**
   * Monitors smoothed frame rate with hysteresis and returns true when adaptive DPR scale changes.
   */
  recordFrameDelta(dt: number): boolean {
    if (dt <= 0.0005 || dt > 0.12) {
      return false;
    }

    const instFps = 1 / dt;
    this.smoothedFps += (instFps - this.smoothedFps) * Math.min(1, dt * 3.0);

    if (this.adaptiveCooldown > 0) {
      this.adaptiveCooldown = Math.max(0, this.adaptiveCooldown - dt);
      return false;
    }

    if (this.smoothedFps < 42) {
      this.lowFpsDuration += dt;
      this.highFpsDuration = 0;
      if (this.lowFpsDuration >= 3.0 && this.adaptiveDprScale > 0.68) {
        this.setAdaptiveDprScale(this.adaptiveDprScale - 0.12);
        this.lowFpsDuration = 0;
        this.adaptiveCooldown = 4.0;
        return true;
      }
      return false;
    }

    if (this.smoothedFps > 56) {
      this.highFpsDuration += dt;
      this.lowFpsDuration = 0;
      if (this.highFpsDuration >= 6.0 && this.adaptiveDprScale < 1.0) {
        this.setAdaptiveDprScale(this.adaptiveDprScale + 0.08);
        this.highFpsDuration = 0;
        this.adaptiveCooldown = 4.0;
        return true;
      }
      return false;
    }

    this.lowFpsDuration = Math.max(0, this.lowFpsDuration - dt * 0.5);
    this.highFpsDuration = Math.max(0, this.highFpsDuration - dt * 0.5);
    return false;
  }

  setAdaptiveDprScale(scale: number): void {
    this.adaptiveDprScale = clamp(scale, 0.65, 1.0);
  }

  getAdaptiveDprScale(): number {
    return this.adaptiveDprScale;
  }

  getSmoothedFps(): number {
    return this.smoothedFps;
  }

  getEffectiveDpr(): number {
    const base = window.devicePixelRatio || 1;
    const capped = Math.min(base, QUALITY_PRESETS[this.tier].dprCap);
    return capped * this.adaptiveDprScale;
  }
}
