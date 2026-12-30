import type { Particle } from '../../types/fireworks';

const POOL_CAPACITY = 3800;
const DESKTOP_MAX_ACTIVE = 3400;
const MOBILE_MAX_ACTIVE = 1600;

function createEmptyParticle(): Particle {
  return {
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    vx: 0,
    vy: 0,
    drag: 0.96,
    gravity: 60,
    age: 0,
    life: 1,
    size: 2,
    alpha: 1,
    trailLength: 1.5,
    color: { r: 255, g: 240, b: 200 },
    shiftColor: { r: 255, g: 240, b: 200 },
    hasColorShift: false,
    ember: { r: 160, g: 80, b: 30 },
    twinklePhase: 0,
    twinkleSpeed: 10,
    twinkleAmount: 0.2,
    spin: 0,
    secondaryBurst: false,
    splitTime: 0,
    hasSplit: false,
    palmTrail: false,
    isCoreSpark: false,
    emitTimer: 0,
    tier: 'medium',
    holdColorFactor: 1,
  };
}

/**
 * Pre-allocated swap-with-last object pool for firework sparks/particles.
 * Eliminates per-frame heap allocations and GC stutter.
 */
export class ParticlePool {
  public readonly particles: Particle[];
  public activeCount = 0;
  public maxActive = DESKTOP_MAX_ACTIVE;

  constructor() {
    this.particles = new Array<Particle>(POOL_CAPACITY);
    for (let i = 0; i < POOL_CAPACITY; i++) {
      this.particles[i] = createEmptyParticle();
    }
  }

  public setViewportWidth(width: number): void {
    this.maxActive = width >= 768 ? DESKTOP_MAX_ACTIVE : MOBILE_MAX_ACTIVE;
    if (this.activeCount > this.maxActive) {
      this.activeCount = this.maxActive;
    }
  }

  public spawn(): Particle | null {
    if (this.activeCount >= this.maxActive || this.activeCount >= POOL_CAPACITY) {
      return null;
    }
    const particle = this.particles[this.activeCount++];
    particle.age = 0;
    particle.hasSplit = false;
    particle.secondaryBurst = false;
    particle.splitTime = 0;
    particle.palmTrail = false;
    particle.isCoreSpark = false;
    particle.hasColorShift = false;
    particle.spin = 0;
    particle.emitTimer = 0;
    particle.holdColorFactor = 1;
    return particle;
  }

  public releaseAt(index: number): void {
    const lastIndex = this.activeCount - 1;
    if (index < 0 || index > lastIndex) return;

    if (index !== lastIndex) {
      const dead = this.particles[index];
      this.particles[index] = this.particles[lastIndex];
      this.particles[lastIndex] = dead;
    }
    this.activeCount = lastIndex;
  }

  public clear(): void {
    this.activeCount = 0;
  }
}
