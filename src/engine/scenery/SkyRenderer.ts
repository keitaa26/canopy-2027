import type { LightSource, RGB } from '../../types/fireworks';
import { clamp, createSeededRandom, hexToRgb, randomRange } from '../../utils/math';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: RGB;
  isHero: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  length: number;
  width: number;
  color: RGB;
}

interface CloudWisp {
  x: number;
  y: number;
  radiusX: number;
  radiusY: number;
  speed: number;
  baseAlpha: number;
  hue: RGB;
}

interface SkyLantern {
  x: number;
  y: number;
  vy: number;
  depth: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  flickerPhase: number;
  pulseBoost: number;
  width: number;
  height: number;
}

const STAR_TINTS: readonly RGB[] = [
  hexToRgb('#eef4ff'),
  hexToRgb('#fff7e6'),
  hexToRgb('#dce7ff'),
  hexToRgb('#e9e2ff'),
];

const METEOR_TINTS: readonly RGB[] = [
  hexToRgb('#e8f7ff'),
  hexToRgb('#fff6dc'),
  hexToRgb('#d8e8ff'),
];

const CLOUD_TINTS: readonly RGB[] = [
  hexToRgb('#1a2c54'),
  hexToRgb('#242959'),
  hexToRgb('#15334d'),
];

export class SkyRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly moonCanvas: HTMLCanvasElement;
  private readonly moonCtx: CanvasRenderingContext2D;

  private width = 1;
  private height = 1;
  private moonX = 0;
  private moonY = 0;
  private moonSize = 64;

  private stars: Star[] = [];
  private clouds: CloudWisp[] = [];
  private meteors: ShootingStar[] = [];
  private lanterns: SkyLantern[] = [];
  private nextMeteorTimer = 2.6;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      throw new Error('Could not initialize 2D context for SkyRenderer.');
    }
    this.ctx = ctx;

    this.moonCanvas = document.createElement('canvas');
    const mCtx = this.moonCanvas.getContext('2d');
    if (!mCtx) {
      throw new Error('Could not initialize offscreen context for moon.');
    }
    this.moonCtx = mCtx;
  }

  public resize(width: number, height: number, dpr: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);

    this.canvas.width = Math.max(1, Math.round(this.width * dpr));
    this.canvas.height = Math.max(1, Math.round(this.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.generateStars();
    this.generateClouds();
    this.generateMoon(dpr);
    this.generateLanterns();
  }

  private generateMoon(dpr: number): void {
    const isMobile = this.width < 768;
    const radius = isMobile ? 22 : clamp(Math.min(this.width, this.height) * 0.036, 26, 38);
    this.moonSize = Math.ceil(radius * 2.4);
    this.moonX = this.width * (isMobile ? 0.78 : 0.79);
    this.moonY = this.height * (isMobile ? 0.13 : 0.16);

    this.moonCanvas.width = Math.max(1, Math.round(this.moonSize * dpr));
    this.moonCanvas.height = Math.max(1, Math.round(this.moonSize * dpr));
    const mCtx = this.moonCtx;
    mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mCtx.clearRect(0, 0, this.moonSize, this.moonSize);

    const cx = this.moonSize * 0.5;
    const cy = this.moonSize * 0.5;

    // Soft glowing silver-ivory moon disc
    const moonGrad = mCtx.createRadialGradient(
      cx - radius * 0.25,
      cy - radius * 0.25,
      radius * 0.1,
      cx,
      cy,
      radius,
    );
    moonGrad.addColorStop(0, '#fffdf5');
    moonGrad.addColorStop(0.7, '#f0e8d4');
    moonGrad.addColorStop(1, '#cfcaad');

    mCtx.fillStyle = moonGrad;
    mCtx.beginPath();
    mCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    mCtx.fill();

    // Carve clean crescent shadow with destination-out
    mCtx.globalCompositeOperation = 'destination-out';
    mCtx.beginPath();
    mCtx.arc(cx + radius * 0.44, cy - radius * 0.18, radius * 0.9, 0, Math.PI * 2);
    mCtx.fill();
    mCtx.globalCompositeOperation = 'source-over';
  }

  private generateStars(): void {
    const rng = createSeededRandom(20270101);
    const isMobile = this.width < 768;
    const count = isMobile ? 85 : 170;
    const maxY = this.height * 0.84;

    this.stars = [];
    for (let i = 0; i < count; i++) {
      const yNorm = Math.pow(rng(), 1.25);
      const isHero = rng() > 0.91;
      const color = STAR_TINTS[Math.floor(rng() * STAR_TINTS.length)];

      this.stars.push({
        x: rng() * this.width,
        y: yNorm * maxY,
        radius: isHero ? randomRange(1.25, 1.9, rng) : randomRange(0.45, 1.15, rng),
        baseAlpha: isHero ? randomRange(0.58, 0.88, rng) : randomRange(0.18, 0.52, rng),
        twinkleSpeed: randomRange(0.7, 2.5, rng),
        phase: rng() * Math.PI * 2,
        color,
        isHero,
      });
    }
  }

  private generateClouds(): void {
    const rng = createSeededRandom(20270519);
    const isMobile = this.width < 768;
    const count = isMobile ? 4 : 6;
    this.clouds = [];

    for (let i = 0; i < count; i++) {
      this.clouds.push({
        x: rng() * this.width,
        y: randomRange(this.height * 0.14, this.height * 0.68, rng),
        radiusX: randomRange(this.width * 0.18, this.width * 0.36, rng),
        radiusY: randomRange(this.height * 0.055, this.height * 0.11, rng),
        speed: randomRange(4, 10, rng),
        baseAlpha: randomRange(0.08, 0.15, rng),
        hue: CLOUD_TINTS[i % CLOUD_TINTS.length],
      });
    }
  }

  private generateLanterns(): void {
    const isMobile = this.width < 768;
    const count = isMobile ? 9 : 16;
    this.lanterns = [];
    for (let i = 0; i < count; i++) {
      this.lanterns.push(this.createLantern(randomRange(this.height * 0.08, this.height * 0.96)));
    }
  }

  private createLantern(y: number, xOverride?: number): SkyLantern {
    const depth = randomRange(0.38, 1.0);
    const isMobile = this.width < 768;
    const baseW = isMobile ? 9.5 : 12.5;
    const w = baseW * depth;
    return {
      x: xOverride ?? randomRange(this.width * 0.05, this.width * 0.95),
      y,
      vy: -randomRange(14, 30) * (0.55 + depth * 0.55),
      depth,
      swayAmp: randomRange(10, 26) * depth,
      swayFreq: randomRange(0.45, 0.95),
      swayPhase: randomRange(0, Math.PI * 2),
      flickerPhase: randomRange(0, Math.PI * 2),
      pulseBoost: 0,
      width: w,
      height: w * randomRange(1.28, 1.48),
    };
  }

  public releaseLantern(x: number): void {
    const maxLanterns = this.width < 768 ? 14 : 24;
    if (this.lanterns.length >= maxLanterns) {
      this.lanterns.shift();
    }
    const lantern = this.createLantern(this.height * 0.88, clamp(x, 24, this.width - 24));
    lantern.pulseBoost = 0.7;
    this.lanterns.push(lantern);
  }

  public pulseNearbyLanterns(x: number, y: number): void {
    for (let i = 0; i < this.lanterns.length; i++) {
      const l = this.lanterns[i];
      const dist = Math.hypot(l.x - x, l.y - y);
      if (dist < 170) {
        l.pulseBoost = Math.min(1.0, l.pulseBoost + (1 - dist / 170) * 0.9);
      }
    }
  }

  private spawnMeteor(): void {
    const fromLeft = Math.random() > 0.45;
    const startX = fromLeft
      ? randomRange(this.width * 0.05, this.width * 0.55)
      : randomRange(this.width * 0.45, this.width * 0.95);
    const startY = randomRange(this.height * 0.04, this.height * 0.32);
    const angle = fromLeft
      ? randomRange(Math.PI * 0.14, Math.PI * 0.28)
      : randomRange(Math.PI * 0.72, Math.PI * 0.86);
    const speed = randomRange(480, 760);

    this.meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      age: 0,
      life: randomRange(0.55, 0.95),
      length: randomRange(90, 155),
      width: randomRange(1.4, 2.2),
      color: METEOR_TINTS[Math.floor(Math.random() * METEOR_TINTS.length)],
    });
  }

  public update(dt: number): void {
    // Drifting nocturnal cloud wisps
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.x += c.speed * dt;
      if (c.x - c.radiusX > this.width) {
        c.x = -c.radiusX;
      }
    }

    // Floating festival sky lanterns rising warmly into the night
    for (let i = 0; i < this.lanterns.length; i++) {
      const l = this.lanterns[i];
      l.swayPhase += l.swayFreq * dt;
      l.x += Math.sin(l.swayPhase) * l.swayAmp * dt;
      l.y += l.vy * dt;
      if (l.pulseBoost > 0) {
        l.pulseBoost = Math.max(0, l.pulseBoost - dt * 0.85);
      }

      if (l.y < -48) {
        this.lanterns[i] = this.createLantern(this.height * randomRange(0.84, 0.92));
      } else if (l.x < -30) {
        l.x = this.width + 20;
      } else if (l.x > this.width + 30) {
        l.x = -20;
      }
    }

    // Periodic shooting stars
    this.nextMeteorTimer -= dt;
    if (this.nextMeteorTimer <= 0) {
      this.spawnMeteor();
      this.nextMeteorTimer = randomRange(3.2, 7.0);
    }

    for (let i = this.meteors.length - 1; i >= 0; i--) {
      const m = this.meteors[i];
      m.age += dt;
      if (m.age >= m.life) {
        this.meteors.splice(i, 1);
        continue;
      }
      m.x += m.vx * dt;
      m.y += m.vy * dt;
    }
  }

  private renderAurora(
    ctx: CanvasRenderingContext2D,
    timeSec: number,
    px: number,
    py: number,
  ): void {
    const w = this.width;
    const h = this.height;

    ctx.save();
    ctx.translate(px * 9, py * 6);
    ctx.globalCompositeOperation = 'screen';

    const bands: ReadonlyArray<{
      yBase: number;
      amp: number;
      freq: number;
      speed: number;
      thickness: number;
      color: string;
      phase: number;
    }> = [
      {
        yBase: h * 0.24,
        amp: h * 0.055,
        freq: 1.8,
        speed: 0.22,
        thickness: h * 0.22,
        color: '34, 198, 178',
        phase: 0,
      },
      {
        yBase: h * 0.34,
        amp: h * 0.048,
        freq: 2.3,
        speed: -0.18,
        thickness: h * 0.19,
        color: '98, 118, 255',
        phase: 2.1,
      },
      {
        yBase: h * 0.18,
        amp: h * 0.04,
        freq: 1.5,
        speed: 0.14,
        thickness: h * 0.16,
        color: '180, 96, 255',
        phase: 4.3,
      },
    ];

    const steps = 16;
    for (let b = 0; b < bands.length; b++) {
      const band = bands[b];
      const breathe = 0.058 + 0.032 * Math.sin(timeSec * 0.38 + band.phase);

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = t * w;
        const wave =
          Math.sin(t * Math.PI * band.freq + timeSec * band.speed + band.phase) * band.amp +
          Math.cos(t * Math.PI * 3.1 - timeSec * band.speed * 0.7) * band.amp * 0.35;
        const y = band.yBase + wave - band.thickness * 0.5;
        if (i === 0) ctx.moveTo(x - 16, y);
        else ctx.lineTo(x, y);
      }
      for (let i = steps; i >= 0; i--) {
        const t = i / steps;
        const x = t * w;
        const wave =
          Math.sin(t * Math.PI * band.freq + timeSec * band.speed + band.phase) * band.amp +
          Math.cos(t * Math.PI * 3.1 - timeSec * band.speed * 0.7) * band.amp * 0.35;
        const y = band.yBase + wave + band.thickness * 0.5;
        ctx.lineTo(i === 0 ? x - 16 : i === steps ? x + 16 : x, y);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(
        0,
        band.yBase - band.thickness * 0.65,
        0,
        band.yBase + band.thickness * 0.65,
      );
      grad.addColorStop(0, `rgba(${band.color}, 0)`);
      grad.addColorStop(0.5, `rgba(${band.color}, ${breathe.toFixed(3)})`);
      grad.addColorStop(1, `rgba(${band.color}, 0)`);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    ctx.restore();
  }

  private renderLanterns(
    ctx: CanvasRenderingContext2D,
    timeSec: number,
    px: number,
    py: number,
  ): void {
    // Draw far lanterns first for clean depth layering
    for (let i = 0; i < this.lanterns.length; i++) {
      const l = this.lanterns[i];
      const lx = l.x + px * 18 * l.depth;
      const ly = l.y + py * 12 * l.depth;
      const flicker =
        0.84 + 0.16 * Math.sin(timeSec * 6.5 + l.flickerPhase) + l.pulseBoost * 0.45;
      const depthAlpha = (0.34 + 0.62 * l.depth) * Math.min(1.2, flicker);

      // Soft warm amber outer glow
      const glowR = l.height * (2.25 + l.pulseBoost * 0.9);
      const glow = ctx.createRadialGradient(lx, ly + l.height * 0.12, 0, lx, ly + l.height * 0.12, glowR);
      glow.addColorStop(0, `rgba(255, 198, 96, ${(0.34 * depthAlpha).toFixed(3)})`);
      glow.addColorStop(0.45, `rgba(255, 134, 48, ${(0.14 * depthAlpha).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(255, 100, 24, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(lx, ly + l.height * 0.12, glowR, 0, Math.PI * 2);
      ctx.fill();

      // Tapered glowing paper lantern body
      const hwTop = l.width * 0.56;
      const hwBot = l.width * 0.34;
      const hh = l.height * 0.5;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(Math.sin(l.swayPhase) * 0.12);

      const bodyGrad = ctx.createLinearGradient(0, -hh, 0, hh);
      bodyGrad.addColorStop(0, `rgba(255, 152, 66, ${(0.72 * depthAlpha).toFixed(3)})`);
      bodyGrad.addColorStop(0.55, `rgba(255, 206, 108, ${(0.88 * depthAlpha).toFixed(3)})`);
      bodyGrad.addColorStop(1, `rgba(255, 248, 204, ${(0.95 * depthAlpha).toFixed(3)})`);
      ctx.fillStyle = bodyGrad;

      ctx.beginPath();
      ctx.moveTo(-hwBot, hh);
      ctx.quadraticCurveTo(-hwTop * 1.05, 0, -hwTop * 0.85, -hh);
      ctx.quadraticCurveTo(0, -hh * 1.15, hwTop * 0.85, -hh);
      ctx.quadraticCurveTo(hwTop * 1.05, 0, hwBot, hh);
      ctx.closePath();
      ctx.fill();

      // Bright inner flame dot at base
      ctx.fillStyle = `rgba(255, 255, 240, ${(0.95 * Math.min(1, depthAlpha)).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(0, hh * 0.65, Math.max(0.8, l.width * 0.14), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  public render(
    timeSec: number,
    lights: readonly LightSource[],
    parallaxX = 0,
    parallaxY = 0,
  ): void {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    // Deep midnight-blue zenith to soft nocturnal navy horizon
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, '#030612');
    skyGrad.addColorStop(0.52, '#060e22');
    skyGrad.addColorStop(0.84, '#0a162f');
    skyGrad.addColorStop(1, '#0d1b36');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle atmospheric horizon glow behind the lower canopy
    const hazeGrad = ctx.createRadialGradient(
      w * 0.5,
      h * 1.02,
      h * 0.08,
      w * 0.5,
      h * 1.02,
      Math.max(w * 0.72, h * 0.58),
    );
    hazeGrad.addColorStop(0, 'rgba(30, 52, 94, 0.24)');
    hazeGrad.addColorStop(0.55, 'rgba(18, 32, 64, 0.09)');
    hazeGrad.addColorStop(1, 'rgba(6, 14, 34, 0)');
    ctx.fillStyle = hazeGrad;
    ctx.fillRect(0, h * 0.35, w, h * 0.65);

    // Subtle breathing aurora veil across the upper sky
    this.renderAurora(ctx, timeSec, parallaxX, parallaxY);

    // Twinkling starfield + 4-point cross glints on hero stars (subtle far parallax)
    const starPx = parallaxX * 5;
    const starPy = parallaxY * 4;
    for (let i = 0; i < this.stars.length; i++) {
      const s = this.stars[i];
      const sx = s.x + starPx;
      const sy = s.y + starPy;
      const twinkle = 0.65 + 0.35 * Math.sin(timeSec * s.twinkleSpeed + s.phase);
      const alpha = s.baseAlpha * twinkle;
      ctx.fillStyle = `rgba(${s.color.r},${s.color.g},${s.color.b},${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
      ctx.fill();

      if (s.isHero && twinkle > 0.72) {
        const glintLen = s.radius * (3.2 + (twinkle - 0.72) * 9.5);
        const glintAlpha = alpha * 0.55;
        ctx.strokeStyle = `rgba(${s.color.r},${s.color.g},${s.color.b},${glintAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(sx - glintLen, sy);
        ctx.lineTo(sx + glintLen, sy);
        ctx.moveTo(sx, sy - glintLen);
        ctx.lineTo(sx, sy + glintLen);
        ctx.stroke();
      }
    }

    // Crescent moon & soft atmospheric halo
    const mx = this.moonX + starPx * 1.1;
    const my = this.moonY + starPy * 1.1;
    const haloR = this.moonSize * 1.65;
    const haloGrad = ctx.createRadialGradient(mx, my, this.moonSize * 0.25, mx, my, haloR);
    haloGrad.addColorStop(0, 'rgba(235, 228, 200, 0.16)');
    haloGrad.addColorStop(0.5, 'rgba(170, 190, 230, 0.06)');
    haloGrad.addColorStop(1, 'rgba(120, 150, 210, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(mx, my, haloR, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(
      this.moonCanvas,
      mx - this.moonSize * 0.5,
      my - this.moonSize * 0.5,
      this.moonSize,
      this.moonSize,
    );

    // Soft drifting nocturnal cloud wisps illuminated slightly by nearby explosions
    const cloudPx = parallaxX * 9;
    const cloudPy = parallaxY * 6;
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      let tintR = c.hue.r;
      let tintG = c.hue.g;
      let tintB = c.hue.b;
      let boost = 0;

      for (let j = 0; j < lights.length; j++) {
        const l = lights[j];
        const dist = Math.hypot(c.x - l.x, c.y - l.y);
        const reach = l.radius * 1.15;
        if (dist < reach) {
          const factor = (1 - dist / reach) * l.intensity * 0.48;
          tintR += l.color.r * factor;
          tintG += l.color.g * factor;
          tintB += l.color.b * factor;
          boost += factor * 0.14;
        }
      }

      const r = Math.min(255, Math.round(tintR));
      const g = Math.min(255, Math.round(tintG));
      const b = Math.min(255, Math.round(tintB));
      const alpha = clamp(c.baseAlpha + boost, 0.06, 0.28);

      ctx.save();
      ctx.translate(c.x + cloudPx, c.y + cloudPy);
      ctx.scale(1, c.radiusY / Math.max(1, c.radiusX));
      const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, c.radiusX);
      cg.addColorStop(0, `rgba(${r},${g},${b},${alpha.toFixed(3)})`);
      cg.addColorStop(0.6, `rgba(${r},${g},${b},${(alpha * 0.42).toFixed(3)})`);
      cg.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, c.radiusX, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Floating festival sky lanterns (lampion)
    this.renderLanterns(ctx, timeSec, parallaxX, parallaxY);

    // Shooting stars / meteors
    if (this.meteors.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      for (let i = 0; i < this.meteors.length; i++) {
        const m = this.meteors[i];
        const t = m.age / m.life;
        const alpha = Math.sin(t * Math.PI) * 0.92;
        const speed = Math.hypot(m.vx, m.vy) || 1;
        const nx = m.vx / speed;
        const ny = m.vy / speed;
        const tailLen = m.length * (0.45 + 0.55 * (1 - t * 0.35));
        const tx = m.x - nx * tailLen;
        const ty = m.y - ny * tailLen;

        const grad = ctx.createLinearGradient(tx, ty, m.x, m.y);
        grad.addColorStop(0, `rgba(${m.color.r},${m.color.g},${m.color.b},0)`);
        grad.addColorStop(
          0.7,
          `rgba(${m.color.r},${m.color.g},${m.color.b},${(alpha * 0.45).toFixed(3)})`,
        );
        grad.addColorStop(1, `rgba(255,255,255,${alpha.toFixed(3)})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = m.width;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.width * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Additive ambient sky illumination from active firework bursts
    if (lights.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < lights.length; i++) {
        const light = lights[i];
        const intensity = clamp(light.intensity, 0, 1);
        if (intensity <= 0.008) continue;

        const r = Math.max(40, light.radius);
        const grad = ctx.createRadialGradient(light.x, light.y, 0, light.x, light.y, r);
        const peak = 0.21 * intensity;
        const mid = 0.08 * intensity;
        const { r: cr, g: cg, b: cb } = light.color;

        grad.addColorStop(0, `rgba(${cr},${cg},${cb},${peak.toFixed(3)})`);
        grad.addColorStop(0.42, `rgba(${cr},${cg},${cb},${mid.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);

        ctx.fillStyle = grad;
        ctx.fillRect(light.x - r, light.y - r, r * 2, r * 2);
      }
      ctx.restore();
    }
  }
}
