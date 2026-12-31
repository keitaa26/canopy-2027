import type {
  BurstEvent,
  BurstShape,
  CameraShake,
  FireworkPalette,
  LaunchOptions,
  LightSource,
  RGB,
  Rocket,
  ShellTier,
} from '../../types/fireworks';
import { clamp, pickRandom, randomRange } from '../../utils/math';
import { getNextVariedPalette, RAINBOW_HUES, sampleParticleColor } from '../../utils/palettes';
import { spawnBurstPattern, spawnCrossetteSplit, TIER_CONFIG } from './BurstPatterns';
import { ParticlePool } from './ParticlePool';

interface DetonationFlash {
  x: number;
  y: number;
  radius: number;
  color: RGB;
  age: number;
  life: number;
  alpha: number;
}

interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  lineWidth: number;
  color: RGB;
  age: number;
  life: number;
  alpha: number;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  growRate: number;
  color: RGB;
  age: number;
  life: number;
  alpha: number;
}

export interface FireworkCallbacks {
  onLaunch?: (tier: ShellTier, xNorm: number) => void;
  onBurst?: (event: BurstEvent, xNorm: number) => void;
  onCrackle?: (tier: ShellTier, xNorm: number) => void;
}

const DEFAULT_SHAPES: readonly BurstShape[] = [
  'peony',
  'chrysanthemum',
  'willow',
  'ring',
  'palm',
  'crossette',
  'heart',
  'star',
  'flower',
  'waterfall',
];

interface StaggeredShot {
  delay: number;
  options: LaunchOptions;
}

export class FireworkEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly pool = new ParticlePool();
  private readonly callbacks: FireworkCallbacks;

  private readonly rockets: Rocket[] = [];
  private readonly lights: LightSource[] = [];
  private readonly flashes: DetonationFlash[] = [];
  private readonly shockwaves: ShockwaveRing[] = [];
  private readonly smokePuffs: SmokePuff[] = [];
  private readonly staggeredShots: StaggeredShot[] = [];
  private readonly scratchRgb: RGB = { r: 255, g: 255, b: 255 };
  private readonly shake: CameraShake = { x: 0, y: 0 };

  private width = 1;
  private height = 1;
  private idleSec = 0;
  private crackleCooldown = 0;
  private shakeMag = 0;

  constructor(canvas: HTMLCanvasElement, callbacks: FireworkCallbacks = {}) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D context for FireworkEngine.');
    }
    this.ctx = ctx;
    this.callbacks = callbacks;
  }

  public resize(width: number, height: number, dpr: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);

    this.canvas.width = Math.max(1, Math.round(this.width * dpr));
    this.canvas.height = Math.max(1, Math.round(this.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.pool.setViewportWidth(this.width);
  }

  public launch(options: LaunchOptions = {}): void {
    const tier: ShellTier =
      options.tier ??
      pickRandom(['small', 'medium', 'medium', 'large', 'large', 'mega'] as const);
    const shape: BurstShape = options.shape ?? pickRandom(DEFAULT_SHAPES);
    const palette: FireworkPalette = options.palette ?? getNextVariedPalette();
    const multiColor =
      options.multiColor ?? (tier === 'mega' ? Math.random() < 0.65 : Math.random() < 0.38);

    const cfg = TIER_CONFIG[tier];
    const sideMargin = this.width * (this.width < 768 ? 0.14 : 0.17);

    const targetX =
      options.targetX !== undefined
        ? clamp(options.targetX, 24, this.width - 24)
        : shape === 'text2027' || shape === 'customText'
          ? this.width * 0.5
          : randomRange(sideMargin, this.width - sideMargin);

    const targetY =
      options.targetY !== undefined
        ? clamp(options.targetY, this.height * 0.09, this.height * 0.66)
        : shape === 'text2027' || shape === 'customText'
          ? this.height * 0.25
          : this.height * randomRange(cfg.minAltitude, cfg.maxAltitude);

    if (options.instant) {
      this.detonate(targetX, targetY, tier, shape, palette, multiColor, options.customText);
      return;
    }

    const startX =
      options.startX !== undefined
        ? clamp(options.startX, 16, this.width - 16)
        : clamp(targetX + randomRange(-this.width * 0.09, this.width * 0.09), this.width * 0.08, this.width * 0.92);
    // Launch from behind the distant meadow treeline so rockets rise behind chibi viewers
    const startY = this.height * 0.87;

    const gravity =
      tier === 'mega' ? 370 : tier === 'large' ? 420 : tier === 'medium' ? 450 : 480;
    const riseDistance = Math.max(80, startY - targetY);
    const flightTime = Math.sqrt((2 * riseDistance) / gravity);
    const vy = -gravity * flightTime;
    const vx = (targetX - startX) / flightTime;

    const isText = shape === 'text2027' || shape === 'customText';
    const corkscrew = !isText && Math.random() < 0.3;
    this.rockets.push({
      x: startX,
      y: startY,
      prevX: startX,
      prevY: startY,
      vx,
      vy,
      targetX,
      targetY,
      gravity,
      age: 0,
      flightTime,
      wobbleAmp: isText ? 10 : corkscrew ? randomRange(48, 76) : randomRange(14, 34),
      wobbleFreq: corkscrew ? randomRange(16, 22) : randomRange(7, 11),
      wobblePhase: randomRange(0, Math.PI * 2),
      corkscrew,
      tier,
      shape,
      palette,
      multiColor,
      customText: options.customText,
      trailTimer: 0,
    });

    this.idleSec = 0;
    this.callbacks.onLaunch?.(tier, clamp(startX / this.width, 0, 1));
  }

  private detonate(
    x: number,
    y: number,
    tier: ShellTier,
    shape: BurstShape,
    palette: FireworkPalette,
    multiColor: boolean,
    customText?: string,
  ): void {
    const cfg = TIER_CONFIG[tier];
    const isText = shape === 'text2027' || shape === 'customText';
    spawnBurstPattern(
      this.pool,
      x,
      y,
      tier,
      shape,
      palette,
      this.width,
      this.height,
      multiColor,
      customText,
    );

    // Export dynamic ambient light source for SkyRenderer & CanopyRenderer rim-lighting
    const baseRadius = Math.max(this.width, this.height) * 0.42;
    const lightLife =
      tier === 'mega'
        ? 2.55
        : shape === 'willow' || shape === 'waterfall' || isText
          ? 2.4
          : tier === 'large'
            ? 1.85
            : 1.35;
    this.lights.push({
      x,
      y,
      color: { ...palette.primary },
      intensity: isText ? 0.92 : cfg.lightIntensity,
      maxIntensity: isText ? 0.92 : cfg.lightIntensity,
      radius: baseRadius * cfg.lightRadiusScale,
      age: 0,
      life: lightLife,
    });
    // Keep active lights bounded for performance during rapid salvos
    if (this.lights.length > 10) {
      this.lights.shift();
    }

    // Crisp core flash circle at detonation moment
    this.flashes.push({
      x,
      y,
      radius:
        (tier === 'mega' ? 138 : tier === 'large' ? 92 : tier === 'medium' ? 58 : 38) *
        (isText ? 1.15 : 1),
      color: { ...palette.secondary },
      age: 0,
      life: tier === 'mega' ? 0.34 : tier === 'large' ? 0.24 : 0.16,
      alpha: tier === 'mega' ? 0.62 : tier === 'large' ? 0.46 : 0.34,
    });

    // Expanding luminous shockwave rings on large, mega, and text bursts
    if (tier === 'mega' || tier === 'large' || isText) {
      const maxR =
        tier === 'mega'
          ? Math.min(this.width, this.height) * 0.44
          : Math.min(this.width, this.height) * 0.26;
      this.shockwaves.push({
        x,
        y,
        radius: 10,
        maxRadius: maxR,
        lineWidth: tier === 'mega' ? 3.4 : 2.1,
        color: { ...palette.secondary },
        age: 0,
        life: tier === 'mega' ? 0.72 : 0.48,
        alpha: tier === 'mega' ? 0.62 : 0.42,
      });
      if (tier === 'mega') {
        this.shockwaves.push({
          x,
          y,
          radius: 4,
          maxRadius: maxR * 0.66,
          lineWidth: 2.2,
          color: { ...palette.primary },
          age: -0.09,
          life: 0.62,
          alpha: 0.5,
        });
      }
    }

    // Subtle illuminated smoke puffs drifting in night breeze
    if (tier === 'mega' || tier === 'large') {
      const puffCount = tier === 'mega' ? 4 : 2;
      for (let i = 0; i < puffCount; i++) {
        if (this.smokePuffs.length >= 16) this.smokePuffs.shift();
        this.smokePuffs.push({
          x: x + randomRange(-28, 28),
          y: y + randomRange(-20, 20),
          vx: randomRange(6, 18),
          vy: randomRange(-12, -2),
          radius: tier === 'mega' ? randomRange(42, 68) : randomRange(28, 46),
          growRate: randomRange(16, 30),
          color: { ...palette.primary },
          age: 0,
          life: randomRange(2.4, 3.6),
          alpha: tier === 'mega' ? 0.14 : 0.09,
        });
      }
    }

    // Subtle damped camera micro-shake for tactile punch
    if (tier === 'mega') {
      this.shakeMag = Math.max(this.shakeMag, 5.8);
    } else if (isText) {
      this.shakeMag = Math.max(this.shakeMag, 3.0);
    } else if (tier === 'large') {
      this.shakeMag = Math.max(this.shakeMag, 2.6);
    }

    this.idleSec = 0;
    this.callbacks.onBurst?.({ x, y, tier, shape, palette }, clamp(x / this.width, 0, 1));
  }

  /** Synchronized rainbow sweeping fan arc across the sky. */
  public launchFanSalvo(count = 6, fromLeft = Math.random() > 0.5): void {
    // Clamp to elevated meadow POV horizon
    const startX = fromLeft ? this.width * 0.16 : this.width * 0.84;
    const endX = fromLeft ? this.width * 0.84 : this.width * 0.16;
    const fanShapes: readonly BurstShape[] = ['peony', 'star', 'chrysanthemum', 'ring', 'heart'];

    for (let i = 0; i < count; i++) {
      const t = i / Math.max(1, count - 1);
      const arch = Math.sin(t * Math.PI);
      const isCenter = Math.abs(t - 0.5) < 0.18;
      this.staggeredShots.push({
        delay: i * 0.11,
        options: {
          startX: this.width * 0.5 + (t - 0.5) * this.width * 0.14,
          targetX: startX + (endX - startX) * t,
          targetY: this.height * (0.44 - arch * 0.18),
          tier: isCenter ? 'large' : 'medium',
          shape: pickRandom(fanShapes),
          palette: getNextVariedPalette(),
          multiColor: isCenter || Math.random() < 0.5,
        },
      });
    }
  }

  /** Launches a vibrant staggered barrage following a user's swipe path. */
  public launchSwipeBarrage(points: ReadonlyArray<{ x: number; y: number }>): void {
    if (points.length === 0) return;
    const desired = Math.min(6, Math.max(4, points.length));
    for (let i = 0; i < desired; i++) {
      const idx = Math.floor((i / Math.max(1, desired - 1)) * (points.length - 1));
      const pt = points[idx];
      this.staggeredShots.push({
        delay: i * 0.085,
        options: {
          targetX: pt.x,
          targetY: pt.y,
          tier: i === desired - 1 ? 'large' : i % 2 === 0 ? 'medium' : 'small',
          shape: pickRandom(DEFAULT_SHAPES),
          palette: getNextVariedPalette(),
          multiColor: Math.random() < 0.65,
        },
      });
    }
  }

  public spawnTapRipple(x: number, y: number): void {
    this.shockwaves.push({
      x,
      y,
      radius: 4,
      maxRadius: 56,
      lineWidth: 1.5,
      color: { r: 255, g: 234, b: 178 },
      age: 0,
      life: 0.42,
      alpha: 0.65,
    });
    this.idleSec = 0;
  }

  public spawnCursorSparkle(x: number, y: number, vx: number, vy: number): void {
    const count = Math.random() > 0.45 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const p = this.pool.spawn();
      if (!p) break;
      const hue = pickRandom(RAINBOW_HUES);
      p.x = x + randomRange(-4, 4);
      p.y = y + randomRange(-4, 4);
      p.prevX = p.x;
      p.prevY = p.y;
      p.vx = vx * 0.12 + randomRange(-28, 28);
      p.vy = vy * 0.12 + randomRange(-32, 16);
      p.drag = 0.92;
      p.gravity = 52;
      p.age = 0;
      p.life = randomRange(0.35, 0.65);
      p.size = randomRange(1.2, 2.1);
      p.alpha = 0.78;
      p.trailLength = 1.45;
      p.color.r = hue.r;
      p.color.g = hue.g;
      p.color.b = hue.b;
      p.shiftColor.r = 255;
      p.shiftColor.g = 248;
      p.shiftColor.b = 210;
      p.hasColorShift = true;
      p.ember.r = 120;
      p.ember.g = 90;
      p.ember.b = 140;
      p.twinklePhase = Math.random() * Math.PI * 2;
      p.twinkleSpeed = 24;
      p.twinkleAmount = 0.45;
      p.isCoreSpark = true;
      p.spin = 0;
    }
    this.idleSec = 0;
  }

  public getCameraShake(): CameraShake {
    return this.shake;
  }

  public update(dt: number): void {
    if (this.crackleCooldown > 0) {
      this.crackleCooldown -= dt;
    }

    // Drain staggered fan/swipe salvo shots
    for (let i = this.staggeredShots.length - 1; i >= 0; i--) {
      const shot = this.staggeredShots[i];
      shot.delay -= dt;
      if (shot.delay <= 0) {
        this.staggeredShots.splice(i, 1);
        this.launch(shot.options);
      }
    }

    // Update ascending rockets
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.prevX = r.x;
      r.prevY = r.y;
      r.age += dt;

      const progress = clamp(r.age / r.flightTime, 0, 1);
      // Taper organic wobble to 0 at apex so rocket lands exactly on click/tap target
      const wobbleEnvelope = Math.sin(progress * Math.PI);
      const wobbleOffset = Math.sin(r.age * r.wobbleFreq + r.wobblePhase) * r.wobbleAmp * wobbleEnvelope;

      r.x = r.prevX + r.vx * dt + wobbleOffset * dt * 0.45;
      r.vy += r.gravity * dt;
      r.y += r.vy * dt;

      // Keep x smoothly steered toward exact targetX near apex
      if (progress > 0.65) {
        const steer = (progress - 0.65) / 0.35;
        r.x += (r.targetX - r.x) * Math.min(1, dt * (6 + steer * 10));
      }

      // Emit ascending comet tail embers
      r.trailTimer -= dt;
      const emitInterval = r.tier === 'mega' ? 0.008 : r.tier === 'large' ? 0.011 : 0.018;
      while (r.trailTimer <= 0) {
        r.trailTimer += emitInterval;
        const p = this.pool.spawn();
        if (!p) break;
        const spread = r.tier === 'mega' ? 30 : r.tier === 'large' ? 22 : 14;
        p.x = r.x + randomRange(-1.5, 1.5);
        p.y = r.y + randomRange(-1.5, 1.5);
        p.prevX = p.x;
        p.prevY = p.y;
        p.vx = randomRange(-spread, spread);
        p.vy = r.vy * 0.12 + randomRange(16, 42);
        p.drag = 0.92;
        p.gravity = 92;
        p.age = 0;
        p.life =
          r.tier === 'mega'
            ? randomRange(0.36, 0.62)
            : r.tier === 'large'
              ? randomRange(0.28, 0.5)
              : randomRange(0.18, 0.34);
        p.size =
          r.tier === 'mega'
            ? randomRange(1.8, 2.9)
            : r.tier === 'large'
              ? randomRange(1.5, 2.3)
              : randomRange(1.0, 1.6);
        p.alpha = r.tier === 'mega' ? 0.94 : r.tier === 'large' ? 0.85 : 0.62;
        p.trailLength = r.tier === 'mega' ? 2.2 : r.tier === 'large' ? 1.8 : 1.3;
        p.color.r = 255;
        p.color.g = 216;
        p.color.b = 148;
        p.shiftColor.r = p.color.r;
        p.shiftColor.g = p.color.g;
        p.shiftColor.b = p.color.b;
        p.hasColorShift = false;
        p.ember.r = 164;
        p.ember.g = 78;
        p.ember.b = 26;
        p.twinklePhase = Math.random() * Math.PI * 2;
        p.twinkleSpeed = 20;
        p.twinkleAmount = 0.25;
        p.isCoreSpark = true;
      }

      if (r.age >= r.flightTime || r.vy >= 0) {
        this.rockets.splice(i, 1);
        this.detonate(r.targetX, r.targetY, r.tier, r.shape, r.palette, r.multiColor, r.customText);
      }
    }

    // Update particles in reverse for safe swap-with-last removal
    const dragPowFactor = dt * 60;
    for (let i = this.pool.activeCount - 1; i >= 0; i--) {
      const p = this.pool.particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        this.pool.releaseAt(i);
        continue;
      }

      p.prevX = p.x;
      p.prevY = p.y;

      const drag = Math.pow(p.drag, dragPowFactor);
      p.vx *= drag;
      p.vy *= drag;

      // Optional angular curl for pinwheel/spiral bursts
      if (p.spin !== 0) {
        const taper = 1 - p.age / p.life;
        const rot = p.spin * taper * dt;
        const cos = Math.cos(rot);
        const sin = Math.sin(rot);
        const nvx = p.vx * cos - p.vy * sin;
        const nvy = p.vx * sin + p.vy * cos;
        p.vx = nvx;
        p.vy = nvy;
      }

      p.vy += p.gravity * dt;

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Emit palm frond trailing micro-sparks
      if (p.palmTrail && p.age < p.life * 0.82) {
        p.emitTimer -= dt;
        if (p.emitTimer <= 0) {
          p.emitTimer = 0.026;
          const spark = this.pool.spawn();
          if (spark) {
            spark.x = p.x;
            spark.y = p.y;
            spark.prevX = p.x;
            spark.prevY = p.y;
            spark.vx = p.vx * 0.14 + randomRange(-24, 24);
            spark.vy = p.vy * 0.14 + randomRange(-18, 22);
            spark.drag = 0.91;
            spark.gravity = 88;
            spark.age = 0;
            spark.life = randomRange(0.32, 0.56);
            spark.size = Math.max(0.95, p.size * 0.44);
            spark.alpha = p.alpha * 0.68;
            spark.trailLength = 1.6;
            spark.color.r = p.color.r;
            spark.color.g = p.color.g;
            spark.color.b = p.color.b;
            spark.shiftColor.r = p.shiftColor.r;
            spark.shiftColor.g = p.shiftColor.g;
            spark.shiftColor.b = p.shiftColor.b;
            spark.hasColorShift = p.hasColorShift;
            spark.ember.r = p.ember.r;
            spark.ember.g = p.ember.g;
            spark.ember.b = p.ember.b;
            spark.twinklePhase = Math.random() * Math.PI * 2;
            spark.twinkleSpeed = 24;
            spark.twinkleAmount = 0.35;
          }
        }
      }

      // Crossette mid-flight split into secondary crackling mini-bursts
      if (p.secondaryBurst && !p.hasSplit && p.age >= p.life * p.splitTime) {
        p.hasSplit = true;
        spawnCrossetteSplit(this.pool, p);
        if (this.crackleCooldown <= 0) {
          this.crackleCooldown = 0.14;
          this.callbacks.onCrackle?.(p.tier, clamp(p.x / this.width, 0, 1));
        }
        this.pool.releaseAt(i);
      }
    }

    // Decay ambient burst light sources
    for (let i = this.lights.length - 1; i >= 0; i--) {
      const l = this.lights[i];
      l.age += dt;
      if (l.age >= l.life) {
        this.lights.splice(i, 1);
        continue;
      }
      const t = l.age / l.life;
      l.intensity = l.maxIntensity * Math.pow(1 - t, 1.85);
    }

    // Decay detonation flashes
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i];
      f.age += dt;
      if (f.age >= f.life) {
        this.flashes.splice(i, 1);
      }
    }

    // Update shockwave rings
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.age += dt;
      if (sw.age < 0) continue;
      if (sw.age >= sw.life) {
        this.shockwaves.splice(i, 1);
        continue;
      }
      const t = sw.age / sw.life;
      const eased = 1 - (1 - t) * (1 - t) * (1 - t);
      sw.radius = sw.maxRadius * eased;
    }

    // Update drifting illuminated smoke puffs
    for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
      const s = this.smokePuffs[i];
      s.age += dt;
      if (s.age >= s.life) {
        this.smokePuffs.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.radius += s.growRate * dt;
    }

    // Decay camera micro-shake smoothly
    if (this.shakeMag > 0.05) {
      this.shakeMag *= Math.exp(-10 * dt);
      const angle = Math.random() * Math.PI * 2;
      this.shake.x = Math.cos(angle) * this.shakeMag;
      this.shake.y = Math.sin(angle) * this.shakeMag;
    } else {
      this.shakeMag = 0;
      this.shake.x = 0;
      this.shake.y = 0;
    }

    if (
      this.rockets.length === 0 &&
      this.pool.activeCount === 0 &&
      this.flashes.length === 0 &&
      this.shockwaves.length === 0 &&
      this.smokePuffs.length === 0
    ) {
      this.idleSec += dt;
    } else {
      this.idleSec = 0;
    }
  }

  public render(dt: number, parallaxX = 0, parallaxY = 0): void {
    const ctx = this.ctx;

    // Fade previous frame cleanly without muddying the sky layer
    if (this.idleSec > 0.65) {
      ctx.clearRect(0, 0, this.width, this.height);
    } else {
      const fadeAlpha = clamp(1 - Math.pow(1 - 0.17, dt * 60), 0.12, 0.28);
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0,0,0,${fadeAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }

    if (
      this.rockets.length === 0 &&
      this.pool.activeCount === 0 &&
      this.flashes.length === 0 &&
      this.shockwaves.length === 0 &&
      this.smokePuffs.length === 0
    ) {
      return;
    }

    ctx.save();
    const ox = (this.shakeMag > 0.05 ? this.shake.x : 0) + parallaxX * 11;
    const oy = (this.shakeMag > 0.05 ? this.shake.y : 0) + parallaxY * 8;
    ctx.translate(ox, oy);

    // Soft illuminated smoke puffs behind bright spark trails
    for (let i = 0; i < this.smokePuffs.length; i++) {
      const s = this.smokePuffs[i];
      const t = s.age / s.life;
      const a = s.alpha * Math.sin(t * Math.PI);
      if (a <= 0.005) continue;
      const sg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius);
      sg.addColorStop(0, `rgba(${s.color.r},${s.color.g},${s.color.b},${a.toFixed(3)})`);
      sg.addColorStop(0.55, `rgba(${s.color.r},${s.color.g},${s.color.b},${(a * 0.4).toFixed(3)})`);
      sg.addColorStop(1, `rgba(${s.color.r},${s.color.g},${s.color.b},0)`);
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';

    // Expanding luminous shockwave rings
    for (let i = 0; i < this.shockwaves.length; i++) {
      const sw = this.shockwaves[i];
      if (sw.age < 0) continue;
      const t = sw.age / sw.life;
      const a = sw.alpha * (1 - t) * (1 - t);
      if (a <= 0.01) continue;
      ctx.strokeStyle = `rgba(${sw.color.r},${sw.color.g},${sw.color.b},${a.toFixed(3)})`;
      ctx.lineWidth = Math.max(0.7, sw.lineWidth * (1 - t * 0.65));
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Core detonation flashes
    for (let i = 0; i < this.flashes.length; i++) {
      const f = this.flashes[i];
      const t = f.age / f.life;
      const a = f.alpha * (1 - t) * (1 - t);
      const r = f.radius * (0.55 + 0.65 * t);
      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
      grad.addColorStop(0, `rgba(255,253,245,${a.toFixed(3)})`);
      grad.addColorStop(0.45, `rgba(${f.color.r},${f.color.g},${f.color.b},${(a * 0.5).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${f.color.r},${f.color.g},${f.color.b},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ascending rocket heads
    for (let i = 0; i < this.rockets.length; i++) {
      const r = this.rockets[i];
      const headSize =
        r.tier === 'mega' ? 4.4 : r.tier === 'large' ? 3.2 : r.tier === 'medium' ? 2.4 : 1.8;
      ctx.strokeStyle = 'rgba(255, 224, 166, 0.85)';
      ctx.lineWidth = headSize * 0.9;
      ctx.beginPath();
      ctx.moveTo(r.prevX, r.prevY);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 253, 245, 0.95)';
      ctx.beginPath();
      ctx.arc(r.x, r.y, headSize, 0, Math.PI * 2);
      ctx.fill();
    }

    // Burst sparks & trailing streaks
    const rgb = this.scratchRgb;
    for (let i = 0; i < this.pool.activeCount; i++) {
      const p = this.pool.particles[i];
      const progress = p.age / p.life;

      // Smooth fade curve with late-life twinkle/strobe
      let alpha = p.alpha;
      if (progress > 0.62) {
        const fadeT = (progress - 0.62) / 0.38;
        alpha *= 1 - fadeT * fadeT;
      }

      if (progress > 0.25) {
        const twinkle =
          1 - p.twinkleAmount + p.twinkleAmount * Math.sin(p.age * p.twinkleSpeed + p.twinklePhase);
        alpha *= twinkle;
      }

      if (alpha <= 0.015) continue;

      sampleParticleColor(p, progress, rgb);
      const r = Math.round(rgb.r);
      const g = Math.round(rgb.g);
      const b = Math.round(rgb.b);

      const dx = p.x - p.prevX;
      const dy = p.y - p.prevY;
      const tailX = p.x - dx * p.trailLength;
      const tailY = p.y - dy * p.trailLength;

      // Tapered luminous trail
      ctx.strokeStyle = `rgba(${r},${g},${b},${(alpha * 0.82).toFixed(3)})`;
      ctx.lineWidth = Math.max(0.75, p.size * (1 - progress * 0.38));
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      // Bright glowing head spark
      const headAlpha = Math.min(1, alpha * 1.12);
      const headRadius = Math.max(0.65, p.size * 0.56 * (1 - progress * 0.3));
      ctx.fillStyle = `rgba(${Math.min(255, r + 32)},${Math.min(255, g + 28)},${Math.min(255, b + 24)},${headAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, headRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  public getLightSources(): readonly LightSource[] {
    return this.lights;
  }

  public getViewportSize(): { width: number; height: number } {
    return { width: this.width, height: this.height };
  }
}
