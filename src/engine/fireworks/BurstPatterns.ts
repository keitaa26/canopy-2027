import type {
  BurstShape,
  FireworkPalette,
  Particle,
  RGB,
  ShellTier,
} from '../../types/fireworks';
import { clamp, pickRandom, randomInt, randomRange } from '../../utils/math';
import { getContrastingPalette, GOLD_PALETTE, RAINBOW_HUES } from '../../utils/palettes';
import type { ParticlePool } from './ParticlePool';

export interface TierConfig {
  minParticles: number;
  maxParticles: number;
  radiusScale: number;
  peakAlpha: number;
  minAltitude: number;
  maxAltitude: number;
  sizeScale: number;
  lightRadiusScale: number;
  lightIntensity: number;
}

export const TIER_CONFIG: Record<ShellTier, TierConfig> = {
  small: {
    minParticles: 35,
    maxParticles: 55,
    radiusScale: 0.55,
    peakAlpha: 0.8,
    minAltitude: 0.42,
    maxAltitude: 0.68,
    sizeScale: 0.86,
    lightRadiusScale: 0.72,
    lightIntensity: 0.54,
  },
  medium: {
    minParticles: 75,
    maxParticles: 115,
    radiusScale: 1.0,
    peakAlpha: 0.94,
    minAltitude: 0.26,
    maxAltitude: 0.52,
    sizeScale: 1.02,
    lightRadiusScale: 1.04,
    lightIntensity: 0.8,
  },
  large: {
    minParticles: 145,
    maxParticles: 220,
    radiusScale: 1.66,
    peakAlpha: 1.0,
    minAltitude: 0.16,
    maxAltitude: 0.36,
    sizeScale: 1.28,
    lightRadiusScale: 1.54,
    lightIntensity: 1.0,
  },
  mega: {
    minParticles: 250,
    maxParticles: 340,
    radiusScale: 2.32,
    peakAlpha: 1.0,
    minAltitude: 0.18,
    maxAltitude: 0.34,
    sizeScale: 1.48,
    lightRadiusScale: 2.05,
    lightIntensity: 1.0,
  },
};

interface NormalizedPoint {
  x: number;
  y: number;
  line: 0 | 1;
}

let cached2027Points: NormalizedPoint[] | null = null;

function drawTrackedCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  tracking: number,
): void {
  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth =
    widths.reduce((sum, w) => sum + w, 0) + Math.max(0, chars.length - 1) * tracking;
  let x = centerX - totalWidth * 0.5;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x, centerY);
    x += widths[i] + tracking;
  }
}

function get2027SamplePoints(): readonly NormalizedPoint[] {
  if (cached2027Points) return cached2027Points;

  const cw = 640;
  const ch = 210;
  const off = document.createElement('canvas');
  off.width = cw;
  off.height = ch;
  const ctx = off.getContext('2d');
  if (!ctx) {
    cached2027Points = [];
    return cached2027Points;
  }

  ctx.clearRect(0, 0, cw, ch);
  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'middle';

  // Line 0: "HAPPY NEW YEAR" with clean tracking so letters read crisply as fireworks
  ctx.font = '700 42px "Segoe UI", system-ui, -apple-system, Arial, sans-serif';
  drawTrackedCenteredText(ctx, 'HAPPY NEW YEAR', cw / 2, 56, 7);

  // Line 1: "2027" bold celebratory serif display
  ctx.font = '700 104px Georgia, "Times New Roman", serif';
  drawTrackedCenteredText(ctx, '2027', cw / 2, 148, 8);

  const img = ctx.getImageData(0, 0, cw, ch).data;
  const rawPoints: Array<{ x: number; y: number; line: 0 | 1 }> = [];

  let minX = cw;
  let maxX = 0;
  let minY = ch;
  let maxY = 0;

  const step = 4;
  for (let y = 0; y < ch; y += step) {
    for (let x = 0; x < cw; x += step) {
      const alpha = img[(y * cw + x) * 4 + 3];
      if (alpha > 130) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        rawPoints.push({ x, y, line: y < 96 ? 0 : 1 });
      }
    }
  }

  const spanX = Math.max(1, maxX - minX);
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;

  cached2027Points = rawPoints.map((p) => ({
    x: (p.x - cx) / spanX,
    y: (p.y - cy) / spanX,
    line: p.line,
  }));

  void maxY;
  void minY;

  return cached2027Points;
}

const customTextCache = new Map<string, NormalizedPoint[]>();

function getCustomTextSamplePoints(rawText: string): readonly NormalizedPoint[] {
  const cleaned = rawText.trim().toUpperCase().slice(0, 18);
  if (!cleaned) return [];

  const cached = customTextCache.get(cleaned);
  if (cached) return cached;

  const cw = 640;
  const ch = 180;
  const off = document.createElement('canvas');
  off.width = cw;
  off.height = ch;
  const ctx = off.getContext('2d');
  if (!ctx) return [];

  ctx.clearRect(0, 0, cw, ch);
  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'middle';

  // Split into 2 balanced lines if long and has a space
  let line1 = cleaned;
  let line2 = '';
  if (cleaned.length > 10 && cleaned.includes(' ')) {
    const mid = Math.floor(cleaned.length / 2);
    const spaceIdx = cleaned.indexOf(' ', mid - 3);
    const splitAt = spaceIdx !== -1 ? spaceIdx : cleaned.lastIndexOf(' ');
    if (splitAt > 0) {
      line1 = cleaned.slice(0, splitAt).trim();
      line2 = cleaned.slice(splitAt + 1).trim();
    }
  }

  if (line2) {
    ctx.font = '700 56px Georgia, "Times New Roman", serif';
    drawTrackedCenteredText(ctx, line1, cw / 2, 54, 4);
    drawTrackedCenteredText(ctx, line2, cw / 2, 126, 4);
  } else {
    const fontSize = cleaned.length <= 6 ? 98 : cleaned.length <= 10 ? 74 : 54;
    ctx.font = `700 ${fontSize}px Georgia, "Times New Roman", serif`;
    drawTrackedCenteredText(ctx, line1, cw / 2, ch / 2, cleaned.length <= 8 ? 6 : 3);
  }

  const img = ctx.getImageData(0, 0, cw, ch).data;
  const rawPoints: Array<{ x: number; y: number; line: 0 | 1 }> = [];
  let minX = cw;
  let maxX = 0;
  let minY = ch;
  let maxY = 0;

  const step = 4;
  for (let y = 0; y < ch; y += step) {
    for (let x = 0; x < cw; x += step) {
      if (img[(y * cw + x) * 4 + 3] > 130) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        rawPoints.push({ x, y, line: line2 && y >= 90 ? 1 : 0 });
      }
    }
  }

  const spanX = Math.max(1, maxX - minX);
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const normalized: NormalizedPoint[] = rawPoints.map((p) => ({
    x: (p.x - cx) / spanX,
    y: (p.y - cy) / spanX,
    line: p.line,
  }));

  if (customTextCache.size >= 12) {
    const firstKey = customTextCache.keys().next().value;
    if (firstKey !== undefined) customTextCache.delete(firstKey);
  }
  customTextCache.set(cleaned, normalized);
  return normalized;
}

function assignColor(target: RGB, source: RGB): void {
  target.r = source.r;
  target.g = source.g;
  target.b = source.b;
}

function initBaseParticle(
  p: Particle,
  x: number,
  y: number,
  vx: number,
  vy: number,
  tier: ShellTier,
  color: RGB,
  ember: RGB,
  shiftColor?: RGB,
): void {
  p.x = x;
  p.y = y;
  p.prevX = x;
  p.prevY = y;
  p.vx = vx;
  p.vy = vy;
  p.age = 0;
  p.tier = tier;
  assignColor(p.color, color);
  assignColor(p.ember, ember);
  if (shiftColor) {
    assignColor(p.shiftColor, shiftColor);
    p.hasColorShift = true;
  } else {
    assignColor(p.shiftColor, color);
    p.hasColorShift = false;
  }
  p.twinklePhase = Math.random() * Math.PI * 2;
  p.twinkleSpeed = randomRange(8, 19);
  p.twinkleAmount = randomRange(0.14, 0.34);
  p.secondaryBurst = false;
  p.splitTime = 0;
  p.hasSplit = false;
  p.palmTrail = false;
  p.isCoreSpark = false;
  p.emitTimer = 0;
  p.holdColorFactor = 1;
}

function pickRainbowColor(index: number, total: number, offset: number): RGB {
  const sector = Math.floor(((index / Math.max(1, total)) * RAINBOW_HUES.length + offset) % RAINBOW_HUES.length);
  return RAINBOW_HUES[sector];
}

function spawnCoreFlashSparks(
  pool: ParticlePool,
  x: number,
  y: number,
  tier: ShellTier,
  palette: FireworkPalette,
  speedBase: number,
): void {
  const count = tier === 'mega' ? 38 : tier === 'large' ? 22 : tier === 'medium' ? 14 : 8;
  const cfg = TIER_CONFIG[tier];
  for (let i = 0; i < count; i++) {
    const p = pool.spawn();
    if (!p) break;
    const angle = randomRange(0, Math.PI * 2);
    const speed = speedBase * randomRange(0.12, 0.42);
    const col = i % 2 === 0 ? palette.secondary : palette.accent;
    initBaseParticle(
      p,
      x,
      y,
      Math.cos(angle) * speed,
      Math.sin(angle) * speed,
      tier,
      col,
      palette.ember,
    );
    p.drag = 0.912;
    p.gravity = 38;
    p.life = tier === 'mega' ? randomRange(0.45, 0.85) : randomRange(0.32, 0.62);
    p.size = randomRange(1.3, 2.3) * cfg.sizeScale;
    p.alpha = cfg.peakAlpha * 0.95;
    p.trailLength = 1.35;
    p.isCoreSpark = true;
    p.twinkleAmount = 0.34;
  }
}

/**
 * Adds a vivid contrasting inner pistil core inside colossal `mega` shells
 * so they read as monumental multi-layered festival shells.
 */
function spawnMegaInnerPistil(
  pool: ParticlePool,
  x: number,
  y: number,
  baseSpeed: number,
  contrastPalette: FireworkPalette,
): void {
  const count = randomInt(56, 76);
  const useRing = Math.random() > 0.42;
  const pistilSpeed = baseSpeed * 0.42;
  const tilt = randomRange(0.46, 0.92);
  const rot = randomRange(0, Math.PI);
  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);

  for (let i = 0; i < count; i++) {
    const p = pool.spawn();
    if (!p) break;

    const theta = (i / count) * Math.PI * 2 + randomRange(-0.04, 0.04);
    let vx: number;
    let vy: number;
    if (useRing) {
      const rx = Math.cos(theta) * pistilSpeed;
      const ry = Math.sin(theta) * pistilSpeed * tilt;
      vx = rx * cosR - ry * sinR;
      vy = rx * sinR + ry * cosR;
    } else {
      const rFactor = Math.cbrt(randomRange(0.32, 1.0));
      vx = Math.cos(theta) * pistilSpeed * rFactor;
      vy = Math.sin(theta) * pistilSpeed * rFactor;
    }

    const col = i % 3 === 0 ? contrastPalette.secondary : contrastPalette.primary;
    initBaseParticle(
      p,
      x,
      y,
      vx,
      vy,
      'mega',
      col,
      contrastPalette.ember,
      contrastPalette.accent,
    );
    p.drag = 0.946;
    p.gravity = 56;
    p.life = randomRange(1.5, 2.25);
    p.size = randomRange(2.4, 3.6);
    p.alpha = 1.0;
    p.trailLength = 2.2;
    p.isCoreSpark = true;
    p.twinkleSpeed = randomRange(18, 28);
    p.twinkleAmount = 0.42;
    p.spin = (Math.random() > 0.5 ? 1 : -1) * randomRange(0.7, 1.45);
  }
}

export function spawnCrossetteSplit(pool: ParticlePool, parent: Particle): void {
  const count = randomInt(4, 6);
  const baseAngle = randomRange(0, Math.PI * 2);
  const splitSpeed = randomRange(75, 128) * (parent.tier === 'mega' ? 1.2 : 1.0);
  const contrastPop = Math.random() < 0.55;
  const popHue = parent.hasColorShift
    ? parent.shiftColor
    : pickRandom(RAINBOW_HUES);

  for (let i = 0; i < count; i++) {
    const p = pool.spawn();
    if (!p) break;
    const angle = baseAngle + (i / count) * Math.PI * 2 + randomRange(-0.22, 0.22);
    const speed = splitSpeed * randomRange(0.76, 1.18);
    const col = contrastPop && i % 2 === 0 ? popHue : parent.color;
    initBaseParticle(
      p,
      parent.x,
      parent.y,
      parent.vx * 0.28 + Math.cos(angle) * speed,
      parent.vy * 0.28 + Math.sin(angle) * speed,
      parent.tier,
      col,
      parent.ember,
    );
    p.drag = 0.942;
    p.gravity = 88;
    p.life = randomRange(0.62, 1.06);
    p.size = Math.max(1.25, parent.size * 0.72);
    p.alpha = parent.alpha * 0.95;
    p.trailLength = 2.15;
    p.twinkleSpeed = randomRange(18, 28);
    p.twinkleAmount = 0.4;
  }
}

export function spawnBurstPattern(
  pool: ParticlePool,
  x: number,
  y: number,
  tier: ShellTier,
  shape: BurstShape,
  palette: FireworkPalette,
  viewportWidth: number,
  _viewportHeight: number,
  multiColor = false,
  customText?: string,
): void {
  const cfg = TIER_CONFIG[tier];
  const count = randomInt(cfg.minParticles, cfg.maxParticles);
  const baseSpeed = randomRange(175, 224) * cfg.radiusScale * clamp(viewportWidth / 1280, 0.54, 1.15);

  const isRainbow = multiColor || palette.id === 'rainbow-carnival';
  const contrastPalette = getContrastingPalette(palette);
  const useColorShift = !isRainbow && Math.random() < 0.42;
  const rainbowOffset = Math.floor(Math.random() * RAINBOW_HUES.length);
  const swirlSpin =
    Math.random() < 0.35 ? (Math.random() > 0.5 ? 1 : -1) * randomRange(0.65, 1.35) : 0;

  switch (shape) {
    case 'peony': {
      spawnCoreFlashSparks(pool, x, y, tier, palette, baseSpeed * 0.8);
      for (let i = 0; i < count; i++) {
        const p = pool.spawn();
        if (!p) break;
        const angle = (i / count) * Math.PI * 2 + randomRange(-0.08, 0.08);
        const rFactor = Math.cbrt(randomRange(0.2, 1.0));
        const speed = baseSpeed * rFactor * randomRange(0.92, 1.08);
        const col = isRainbow
          ? pickRainbowColor(i, count, rainbowOffset)
          : i % 5 === 0
            ? palette.secondary
            : palette.primary;
        const shift = useColorShift
          ? i % 2 === 0
            ? contrastPalette.primary
            : palette.accent
          : undefined;
        initBaseParticle(
          p,
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          tier,
          col,
          palette.ember,
          shift,
        );
        p.drag = randomRange(0.948, 0.962);
        p.gravity = randomRange(50, 74);
        p.life = (tier === 'mega' ? 1.38 : 1.0) * randomRange(1.15, 1.75);
        p.size = randomRange(1.8, 2.9) * cfg.sizeScale;
        p.alpha = cfg.peakAlpha;
        p.trailLength = tier === 'mega' ? 2.0 : 1.48;
        p.spin = swirlSpin;
      }
      if (tier === 'mega') {
        spawnMegaInnerPistil(pool, x, y, baseSpeed, contrastPalette);
      }
      break;
    }

    case 'chrysanthemum': {
      spawnCoreFlashSparks(pool, x, y, tier, palette, baseSpeed * 0.72);
      for (let i = 0; i < count; i++) {
        const p = pool.spawn();
        if (!p) break;
        const angle = (i / count) * Math.PI * 2 + randomRange(-0.045, 0.045);
        const shellLayer = i % 3 === 0 ? randomRange(0.55, 0.78) : randomRange(0.88, 1.06);
        const speed = baseSpeed * 1.12 * shellLayer;
        const col = isRainbow
          ? pickRainbowColor(i, count, rainbowOffset)
          : i % 4 === 0
            ? palette.accent
            : i % 2 === 0
              ? palette.primary
              : palette.secondary;
        const shift = useColorShift ? contrastPalette.primary : undefined;
        initBaseParticle(
          p,
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          tier,
          col,
          palette.ember,
          shift,
        );
        p.drag = randomRange(0.94, 0.952);
        p.gravity = randomRange(54, 78);
        p.life = (tier === 'mega' ? 1.32 : 1.0) * randomRange(1.45, 2.15);
        p.size = randomRange(1.7, 2.8) * cfg.sizeScale;
        p.alpha = cfg.peakAlpha;
        p.trailLength = tier === 'mega' ? randomRange(3.1, 3.8) : randomRange(2.7, 3.25);
        p.twinkleSpeed = tier === 'mega' ? randomRange(20, 32) : randomRange(10, 20);
        p.twinkleAmount = tier === 'mega' ? 0.46 : 0.28;
        p.spin = swirlSpin;
      }
      if (tier === 'mega') {
        spawnMegaInnerPistil(pool, x, y, baseSpeed, contrastPalette);
      }
      break;
    }

    case 'willow': {
      // Allow vivid colored willows across all palettes instead of always forcing gold
      const willowCount = Math.round(count * 0.95);
      for (let i = 0; i < willowCount; i++) {
        const p = pool.spawn();
        if (!p) break;
        const angle = (i / willowCount) * Math.PI * 2 + randomRange(-0.07, 0.07);
        const speed = baseSpeed * 0.76 * Math.sqrt(randomRange(0.32, 1.04));
        const col = isRainbow
          ? pickRainbowColor(i, willowCount, rainbowOffset)
          : i % 4 === 0
            ? palette.secondary
            : i % 3 === 0
              ? palette.accent
              : palette.primary;
        const shift = useColorShift ? contrastPalette.secondary : undefined;
        initBaseParticle(
          p,
          x,
          y,
          Math.cos(angle) * speed * 0.94,
          Math.sin(angle) * speed * 0.84 - 18,
          tier,
          col,
          palette.ember,
          shift,
        );
        p.drag = randomRange(0.956, 0.968);
        p.gravity = randomRange(96, 118);
        p.life = (tier === 'mega' ? 1.18 : 1.0) * randomRange(2.4, 3.4);
        p.size = randomRange(1.6, 2.55) * cfg.sizeScale;
        p.alpha = cfg.peakAlpha * 0.97;
        p.trailLength = randomRange(3.5, 4.4);
        p.twinkleSpeed = randomRange(20, 32);
        p.twinkleAmount = 0.45;
        p.holdColorFactor = 0.78;
      }
      if (tier === 'mega') {
        spawnMegaInnerPistil(pool, x, y, baseSpeed * 0.85, contrastPalette);
      }
      break;
    }

    case 'ring': {
      const tiltX = randomRange(0.38, 0.82);
      const rotation = randomRange(0, Math.PI);
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);
      const isDouble = tier !== 'small' && Math.random() > 0.25;
      const isTriple = tier === 'mega';
      const outerCount = isTriple
        ? Math.round(count * 0.48)
        : isDouble
          ? Math.round(count * 0.6)
          : count;
      const midCount = isTriple ? Math.round(count * 0.3) : isDouble ? count - outerCount : 0;
      const innerCount = isTriple ? count - outerCount - midCount : 0;

      const emitRing = (
        ringCount: number,
        speedMult: number,
        color: RGB,
        ember: RGB,
        rainbowRing: boolean,
        ringOffset: number,
      ) => {
        for (let i = 0; i < ringCount; i++) {
          const p = pool.spawn();
          if (!p) break;
          const theta = (i / ringCount) * Math.PI * 2 + randomRange(-0.015, 0.015);
          const rx = Math.cos(theta) * baseSpeed * speedMult;
          const ry = Math.sin(theta) * baseSpeed * speedMult * tiltX;
          const vx = rx * cosR - ry * sinR;
          const vy = rx * sinR + ry * cosR;
          const col = rainbowRing ? pickRainbowColor(i, ringCount, ringOffset) : color;
          initBaseParticle(
            p,
            x,
            y,
            vx,
            vy,
            tier,
            col,
            ember,
            useColorShift ? contrastPalette.primary : undefined,
          );
          p.drag = 0.952;
          p.gravity = 50;
          p.life = (tier === 'mega' ? 1.3 : 1.0) * randomRange(1.28, 1.9);
          p.size = randomRange(1.9, 2.8) * cfg.sizeScale;
          p.alpha = cfg.peakAlpha;
          p.trailLength = tier === 'mega' ? 2.4 : 1.95;
          p.spin = swirlSpin;
        }
      };

      emitRing(outerCount, 1.0, palette.primary, palette.ember, isRainbow, rainbowOffset);
      if (midCount > 0) {
        emitRing(
          midCount,
          isTriple ? 0.64 : 0.56,
          contrastPalette.primary,
          contrastPalette.ember,
          isRainbow,
          rainbowOffset + 3,
        );
      }
      if (innerCount > 0) {
        emitRing(innerCount, 0.34, palette.secondary, palette.ember, false, 0);
      }
      break;
    }

    case 'palm': {
      const armCount =
        tier === 'mega' ? randomInt(9, 12) : tier === 'large' ? randomInt(7, 9) : randomInt(6, 8);
      const baseAngle = -Math.PI * 0.5 + randomRange(-0.22, 0.22);

      for (let i = 0; i < armCount; i++) {
        const p = pool.spawn();
        if (!p) break;
        const spread = (i / armCount) * Math.PI * 2 + randomRange(-0.1, 0.1);
        const angle = baseAngle + spread;
        const speed = baseSpeed * randomRange(0.95, 1.24);
        const col = isRainbow
          ? pickRainbowColor(i, armCount, rainbowOffset)
          : i % 2 === 0
            ? palette.primary
            : palette.secondary;
        initBaseParticle(
          p,
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed * 0.92 - 22,
          tier,
          col,
          palette.ember,
          useColorShift ? contrastPalette.primary : undefined,
        );
        p.drag = 0.956;
        p.gravity = 102;
        p.life = (tier === 'mega' ? 1.25 : 1.0) * randomRange(1.55, 2.2);
        p.size = randomRange(3.1, 4.4) * cfg.sizeScale;
        p.alpha = cfg.peakAlpha;
        p.trailLength = 3.3;
        p.palmTrail = true;
        p.isCoreSpark = true;
        p.emitTimer = 0;
      }

      const innerCount = Math.round(count * 0.3);
      for (let i = 0; i < innerCount; i++) {
        const p = pool.spawn();
        if (!p) break;
        const angle = randomRange(0, Math.PI * 2);
        const speed = baseSpeed * randomRange(0.24, 0.58);
        const col = isRainbow
          ? pickRainbowColor(i, innerCount, rainbowOffset + 4)
          : i % 2 === 0
            ? contrastPalette.primary
            : palette.accent;
        initBaseParticle(
          p,
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed - 10,
          tier,
          col,
          palette.ember,
        );
        p.drag = 0.94;
        p.gravity = 76;
        p.life = randomRange(0.95, 1.5);
        p.size = randomRange(1.4, 2.2) * cfg.sizeScale;
        p.alpha = cfg.peakAlpha * 0.88;
        p.trailLength = 2.05;
      }
      if (tier === 'mega') {
        spawnCoreFlashSparks(pool, x, y, tier, contrastPalette, baseSpeed * 0.65);
      }
      break;
    }

    case 'crossette': {
      const cometCount =
        tier === 'mega'
          ? randomInt(30, 38)
          : tier === 'large'
            ? randomInt(22, 28)
            : tier === 'medium'
              ? randomInt(16, 22)
              : randomInt(12, 16);
      const colors = [palette.primary, palette.secondary, palette.accent, contrastPalette.primary];

      for (let i = 0; i < cometCount; i++) {
        const p = pool.spawn();
        if (!p) break;
        const angle = (i / cometCount) * Math.PI * 2 + randomRange(-0.14, 0.14);
        const speed = baseSpeed * randomRange(0.82, 1.12);
        const col = isRainbow ? pickRainbowColor(i, cometCount, rainbowOffset) : pickRandom(colors);
        const shift = useColorShift || Math.random() < 0.45 ? pickRandom(RAINBOW_HUES) : undefined;
        initBaseParticle(
          p,
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          tier,
          col,
          palette.ember,
          shift,
        );
        p.drag = 0.955;
        p.gravity = 72;
        p.life = randomRange(1.25, 1.72);
        p.size = randomRange(2.8, 3.8) * cfg.sizeScale;
        p.alpha = cfg.peakAlpha;
        p.trailLength = 2.85;
        p.secondaryBurst = true;
        p.splitTime = randomRange(0.42, 0.56);
        p.isCoreSpark = true;
      }
      if (tier === 'mega') {
        spawnMegaInnerPistil(pool, x, y, baseSpeed * 0.92, contrastPalette);
      }
      break;
    }

    case 'text2027': {
      const points = get2027SamplePoints();
      if (points.length === 0) {
        spawnBurstPattern(
          pool,
          x,
          y,
          tier,
          'chrysanthemum',
          GOLD_PALETTE,
          viewportWidth,
          _viewportHeight,
          true,
        );
        return;
      }

      const targetWidth =
        viewportWidth < 640
          ? clamp(viewportWidth * 0.82, 240, 460)
          : clamp(viewportWidth * 0.62, 300, 740);
      const perFrameDrag = 0.928;
      const k = -60 * Math.log(perFrameDrag);

      const maxForShape = Math.min(points.length, viewportWidth >= 768 ? 760 : 480);
      const stride = Math.max(1, Math.floor(points.length / maxForShape));

      const line0Ivory: RGB = { r: 255, g: 246, b: 220 };
      const line0Champagne: RGB = { r: 255, g: 217, b: 130 };

      for (let i = 0; i < points.length; i += stride) {
        const pt = points[i];
        const p = pool.spawn();
        if (!p) break;

        const dx = pt.x * targetWidth;
        const dy = pt.y * targetWidth;
        const isYearLine = pt.line === 1;
        const col = isYearLine
          ? i % 5 === 0
            ? GOLD_PALETTE.secondary
            : i % 3 === 0
              ? GOLD_PALETTE.accent
              : GOLD_PALETTE.primary
          : i % 3 === 0
            ? line0Champagne
            : line0Ivory;

        initBaseParticle(
          p,
          x,
          y,
          dx * k + randomRange(-1.4, 1.4),
          dy * k + randomRange(-1.4, 1.4),
          'large',
          col,
          GOLD_PALETTE.ember,
        );
        p.drag = perFrameDrag;
        p.gravity = 7.5;
        p.life = randomRange(3.4, 4.3);
        p.size = isYearLine
          ? clamp(targetWidth / 250, 1.75, 2.85)
          : clamp(targetWidth / 300, 1.35, 2.25);
        p.alpha = 1.0;
        p.trailLength = 0.95;
        p.isCoreSpark = true;
        p.twinkleSpeed = randomRange(10, 18);
        p.twinkleAmount = isYearLine ? 0.34 : 0.24;
        p.holdColorFactor = 0.55;
      }
      break;
    }

    case 'heart': {
      const tilt = randomRange(-0.18, 0.18);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const perFrameDrag = 0.935;
      const k = -60 * Math.log(perFrameDrag);
      const heartRadius = clamp(baseSpeed * 0.62, 62, 225);
      const heartCount = tier === 'mega' ? 130 : tier === 'large' ? 96 : 64;
      const layers = tier === 'mega' || tier === 'large' ? 2 : 1;

      for (let layer = 0; layer < layers; layer++) {
        const layerScale = layer === 0 ? 1.0 : 0.62;
        const n = layer === 0 ? heartCount : Math.round(heartCount * 0.58);
        for (let i = 0; i < n; i++) {
          const p = pool.spawn();
          if (!p) break;
          const t = (i / n) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const nx = (hx / 16) * heartRadius * layerScale;
          const ny = (hy / 16) * heartRadius * layerScale;
          const rx = nx * cosT - ny * sinT;
          const ry = nx * sinT + ny * cosT;
          const col = isRainbow
            ? pickRainbowColor(i, n, rainbowOffset)
            : layer === 0
              ? palette.primary
              : palette.secondary;

          initBaseParticle(
            p,
            x,
            y,
            rx * k + randomRange(-5, 5),
            ry * k + randomRange(-5, 5),
            tier,
            col,
            palette.ember,
            useColorShift ? contrastPalette.primary : undefined,
          );
          p.drag = perFrameDrag;
          p.gravity = 28;
          p.life = randomRange(1.85, 2.55);
          p.size = randomRange(1.9, 2.8) * cfg.sizeScale;
          p.alpha = cfg.peakAlpha;
          p.trailLength = 1.45;
          p.twinkleSpeed = randomRange(14, 24);
          p.twinkleAmount = 0.36;
          p.isCoreSpark = layer === 1;
        }
      }
      if (tier === 'mega') {
        spawnCoreFlashSparks(pool, x, y, tier, contrastPalette, baseSpeed * 0.48);
      }
      break;
    }

    case 'star': {
      const tilt = randomRange(-0.26, 0.26);
      const starRadius = clamp(baseSpeed * 0.72, 68, 240);
      const perFrameDrag = 0.936;
      const k = -60 * Math.log(perFrameDrag);
      const outerPts = 5;
      const vertices: Array<{ x: number; y: number }> = [];
      for (let i = 0; i < outerPts * 2; i++) {
        const r = i % 2 === 0 ? starRadius : starRadius * 0.42;
        const a = -Math.PI * 0.5 + tilt + (i / (outerPts * 2)) * Math.PI * 2;
        vertices.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
      }
      const perEdge = tier === 'mega' ? 14 : tier === 'large' ? 10 : 7;
      for (let e = 0; e < vertices.length; e++) {
        const a = vertices[e];
        const b = vertices[(e + 1) % vertices.length];
        for (let s = 0; s < perEdge; s++) {
          const p = pool.spawn();
          if (!p) break;
          const frac = s / perEdge;
          const dx = a.x + (b.x - a.x) * frac;
          const dy = a.y + (b.y - a.y) * frac;
          const col = isRainbow
            ? pickRainbowColor(e * perEdge + s, vertices.length * perEdge, rainbowOffset)
            : s === 0
              ? palette.secondary
              : palette.primary;
          initBaseParticle(
            p,
            x,
            y,
            dx * k + randomRange(-4, 4),
            dy * k + randomRange(-4, 4),
            tier,
            col,
            palette.ember,
            useColorShift ? contrastPalette.primary : undefined,
          );
          p.drag = perFrameDrag;
          p.gravity = 32;
          p.life = randomRange(1.75, 2.45);
          p.size = randomRange(1.9, 2.8) * cfg.sizeScale;
          p.alpha = cfg.peakAlpha;
          p.trailLength = 1.6;
          p.isCoreSpark = s === 0;
          p.twinkleSpeed = randomRange(16, 26);
          p.twinkleAmount = 0.36;
        }
      }
      if (tier === 'mega') {
        spawnMegaInnerPistil(pool, x, y, baseSpeed * 0.72, contrastPalette);
      }
      break;
    }

    case 'flower': {
      const petals = randomInt(6, 8);
      const rotOffset = randomRange(0, Math.PI * 2);
      const petalCount = tier === 'mega' ? 210 : tier === 'large' ? 150 : 96;
      for (let i = 0; i < petalCount; i++) {
        const p = pool.spawn();
        if (!p) break;
        const theta = (i / petalCount) * Math.PI * 2;
        const rose = 0.44 + 0.56 * Math.abs(Math.cos((petals / 2) * theta));
        const speed = baseSpeed * 1.04 * rose * randomRange(0.94, 1.06);
        const angle = theta + rotOffset;
        const col = isRainbow
          ? pickRainbowColor(i, petalCount, rainbowOffset)
          : rose > 0.78
            ? palette.primary
            : palette.secondary;
        initBaseParticle(
          p,
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          tier,
          col,
          palette.ember,
          useColorShift ? contrastPalette.primary : undefined,
        );
        p.drag = 0.946;
        p.gravity = 52;
        p.life = randomRange(1.55, 2.25);
        p.size = randomRange(1.85, 2.75) * cfg.sizeScale;
        p.alpha = cfg.peakAlpha;
        p.trailLength = 2.05;
        p.spin = swirlSpin * 0.55;
        p.twinkleAmount = 0.32;
      }

      // Contrasting golden/ivory stamen center
      const stamenCount = tier === 'mega' ? 42 : 24;
      for (let i = 0; i < stamenCount; i++) {
        const p = pool.spawn();
        if (!p) break;
        const a = (i / stamenCount) * Math.PI * 2 + randomRange(-0.1, 0.1);
        const sp = baseSpeed * randomRange(0.14, 0.32);
        initBaseParticle(
          p,
          x,
          y,
          Math.cos(a) * sp,
          Math.sin(a) * sp,
          tier,
          i % 2 === 0 ? GOLD_PALETTE.secondary : GOLD_PALETTE.primary,
          GOLD_PALETTE.ember,
        );
        p.drag = 0.935;
        p.gravity = 42;
        p.life = randomRange(1.4, 2.0);
        p.size = randomRange(1.8, 2.6) * cfg.sizeScale;
        p.alpha = 1.0;
        p.trailLength = 1.3;
        p.isCoreSpark = true;
      }
      break;
    }

    case 'waterfall': {
      // Wide cascading Niagara curtain of glittering falling sparks
      const streamCount = tier === 'mega' ? 190 : tier === 'large' ? 140 : 88;
      const spreadX = baseSpeed * (tier === 'mega' ? 1.08 : 1.0);
      for (let i = 0; i < streamCount; i++) {
        const p = pool.spawn();
        if (!p) break;
        const norm = i / Math.max(1, streamCount - 1) - 0.5;
        const vx = norm * 2 * spreadX + randomRange(-18, 18);
        const vy = -Math.abs(Math.cos(norm * Math.PI)) * randomRange(28, 72) + randomRange(-12, 18);
        const col = isRainbow
          ? pickRainbowColor(i, streamCount, rainbowOffset)
          : i % 3 === 0
            ? GOLD_PALETTE.secondary
            : palette.primary;
        initBaseParticle(
          p,
          x + norm * 24,
          y,
          vx,
          vy,
          tier,
          col,
          palette.ember,
          useColorShift ? contrastPalette.primary : undefined,
        );
        p.drag = randomRange(0.958, 0.972);
        p.gravity = randomRange(118, 142);
        p.life = randomRange(2.6, 3.6);
        p.size = randomRange(1.65, 2.5) * cfg.sizeScale;
        p.alpha = cfg.peakAlpha;
        p.trailLength = randomRange(3.6, 4.6);
        p.twinkleSpeed = randomRange(22, 34);
        p.twinkleAmount = 0.48;
        p.holdColorFactor = 0.72;
      }
      break;
    }

    case 'customText': {
      const points = getCustomTextSamplePoints(customText ?? '2027');
      if (points.length === 0) {
        spawnBurstPattern(
          pool,
          x,
          y,
          'large',
          'heart',
          palette,
          viewportWidth,
          _viewportHeight,
          true,
        );
        return;
      }

      const targetWidth =
        viewportWidth < 640
          ? clamp(viewportWidth * 0.84, 240, 460)
          : clamp(viewportWidth * 0.62, 300, 740);
      const perFrameDrag = 0.928;
      const k = -60 * Math.log(perFrameDrag);
      const maxForShape = Math.min(points.length, viewportWidth >= 768 ? 780 : 480);
      const stride = Math.max(1, Math.floor(points.length / maxForShape));

      for (let i = 0; i < points.length; i += stride) {
        const pt = points[i];
        const p = pool.spawn();
        if (!p) break;

        const dx = pt.x * targetWidth;
        const dy = pt.y * targetWidth;
        const col = isRainbow
          ? pickRainbowColor(i, points.length, rainbowOffset)
          : i % 3 === 0
            ? GOLD_PALETTE.secondary
            : palette.primary;

        initBaseParticle(
          p,
          x,
          y,
          dx * k + randomRange(-1.4, 1.4),
          dy * k + randomRange(-1.4, 1.4),
          'large',
          col,
          palette.ember,
        );
        p.drag = perFrameDrag;
        p.gravity = 7.5;
        p.life = randomRange(3.4, 4.2);
        p.size = clamp(targetWidth / 270, 1.6, 2.75);
        p.alpha = 1.0;
        p.trailLength = 0.95;
        p.isCoreSpark = true;
        p.twinkleSpeed = randomRange(12, 22);
        p.twinkleAmount = 0.34;
        p.holdColorFactor = 0.55;
      }
      break;
    }
  }
}
