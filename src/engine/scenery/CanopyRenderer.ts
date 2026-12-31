import type { LightSource } from '../../types/fireworks';
import { clamp, createSeededRandom, lerp, randomInt, randomRange } from '../../utils/math';

const BLEED = 42;

interface Point {
  x: number;
  y: number;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  pulseSpeed: number;
  wanderPhase: number;
  size: number;
  isWarmGold: boolean;
}

interface FallingLeaf {
  x: number;
  y: number;
  vy: number;
  driftX: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  angle: number;
  spin: number;
  length: number;
  width: number;
  alpha: number;
}

function cubicBezierPoint(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

function cubicBezierTangent(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const mt = 1 - t;
  return {
    x:
      3 * mt * mt * (p1.x - p0.x) +
      6 * mt * t * (p2.x - p1.x) +
      3 * t * t * (p3.x - p2.x),
    y:
      3 * mt * mt * (p1.y - p0.y) +
      6 * mt * t * (p2.y - p1.y) +
      3 * t * t * (p3.y - p2.y),
  };
}

export class CanopyRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;

  private readonly backCanvas: HTMLCanvasElement;
  private readonly backCtx: CanvasRenderingContext2D;

  private readonly frontCanvas: HTMLCanvasElement;
  private readonly frontCtx: CanvasRenderingContext2D;

  private readonly litCanvas: HTMLCanvasElement;
  private readonly litCtx: CanvasRenderingContext2D;

  private readonly lightFieldCanvas: HTMLCanvasElement;
  private readonly lightFieldCtx: CanvasRenderingContext2D;

  private width = 1;
  private height = 1;
  private fieldW = 1;
  private fieldH = 1;
  private fireflies: Firefly[] = [];
  private leaves: FallingLeaf[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D context for CanopyRenderer.');
    }
    this.ctx = ctx;

    this.backCanvas = document.createElement('canvas');
    this.backCtx = this.require2D(this.backCanvas);

    this.frontCanvas = document.createElement('canvas');
    this.frontCtx = this.require2D(this.frontCanvas);

    this.litCanvas = document.createElement('canvas');
    this.litCtx = this.require2D(this.litCanvas);

    this.lightFieldCanvas = document.createElement('canvas');
    this.lightFieldCtx = this.require2D(this.lightFieldCanvas);
  }

  private require2D(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize offscreen 2D context.');
    }
    return ctx;
  }

  public resize(width: number, height: number, dpr: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);

    this.canvas.width = Math.max(1, Math.round(this.width * dpr));
    this.canvas.height = Math.max(1, Math.round(this.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const paddedW = this.width + BLEED * 2;
    const paddedH = this.height + BLEED * 2;

    this.backCanvas.width = Math.max(1, Math.round(paddedW * dpr));
    this.backCanvas.height = Math.max(1, Math.round(paddedH * dpr));
    this.backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.frontCanvas.width = Math.max(1, Math.round(paddedW * dpr));
    this.frontCanvas.height = Math.max(1, Math.round(paddedH * dpr));
    this.frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.litCanvas.width = Math.max(1, Math.round(this.width * dpr));
    this.litCanvas.height = Math.max(1, Math.round(this.height * dpr));
    this.litCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.fieldW = Math.max(1, Math.floor(this.width / 4));
    this.fieldH = Math.max(1, Math.floor(this.height / 4));
    this.lightFieldCanvas.width = this.fieldW;
    this.lightFieldCanvas.height = this.fieldH;

    this.renderCanopyLayer(this.backCtx, '#060b16', 202711, true);
    this.renderCanopyLayer(this.frontCtx, '#02040a', 202729, false);
    this.initAtmosphere();
  }

  private initAtmosphere(): void {
    const isTight = this.width < 768 || this.height > this.width;
    const fireflyCount = isTight ? 12 : 24;
    this.fireflies = [];
    for (let i = 0; i < fireflyCount; i++) {
      const onSide = Math.random() > 0.65;
      const x = onSide
        ? Math.random() > 0.5
          ? randomRange(this.width * 0.02, this.width * 0.24)
          : randomRange(this.width * 0.76, this.width * 0.98)
        : randomRange(this.width * 0.05, this.width * 0.95);
      const y = onSide
        ? randomRange(this.height * 0.14, this.height * 0.88)
        : randomRange(this.height * 0.66, this.height * 0.95);
      this.fireflies.push({
        x,
        y,
        vx: randomRange(-12, 12),
        vy: randomRange(-8, 8),
        phase: randomRange(0, Math.PI * 2),
        pulseSpeed: randomRange(1.4, 3.2),
        wanderPhase: randomRange(0, Math.PI * 2),
        size: randomRange(1.5, 2.7),
        isWarmGold: Math.random() > 0.4,
      });
    }

    const leafCount = isTight ? 5 : 10;
    this.leaves = [];
    for (let i = 0; i < leafCount; i++) {
      this.leaves.push(this.createFallingLeaf(true));
    }
  }

  private createFallingLeaf(randomY: boolean): FallingLeaf {
    const fromLeft = Math.random() > 0.5;
    const isTight = this.width < 768 || this.height > this.width;
    return {
      x: fromLeft
        ? randomRange(-10, this.width * 0.35)
        : randomRange(this.width * 0.65, this.width + 10),
      y: randomY ? randomRange(0, this.height) : randomRange(-36, -8),
      vy: randomRange(22, 46),
      driftX: randomRange(8, 26) * (fromLeft ? 1 : -1),
      swayAmp: randomRange(18, 42),
      swayFreq: randomRange(1.1, 2.2),
      swayPhase: randomRange(0, Math.PI * 2),
      angle: randomRange(0, Math.PI * 2),
      spin: randomRange(-2.2, 2.2),
      length: isTight ? randomRange(9, 15) : randomRange(12, 20),
      width: isTight ? randomRange(3, 5) : randomRange(4, 6.5),
      alpha: randomRange(0.55, 0.88),
    };
  }

  public update(dt: number): void {
    const w = this.width;
    const h = this.height;

    // Gentle wandering fireflies around foliage
    for (let i = 0; i < this.fireflies.length; i++) {
      const f = this.fireflies[i];
      f.wanderPhase += dt * 1.1;
      f.vx += Math.sin(f.wanderPhase + i) * 14 * dt;
      f.vy += Math.cos(f.wanderPhase * 0.85 + i * 1.7) * 10 * dt;
      f.vx *= Math.pow(0.96, dt * 60);
      f.vy *= Math.pow(0.96, dt * 60);
      f.x += f.vx * dt;
      f.y += f.vy * dt;

      if (f.x < -12) f.x = w + 10;
      if (f.x > w + 12) f.x = -10;
      if (f.y < h * 0.08) f.vy += 12 * dt;
      if (f.y > h - 8) f.vy -= 12 * dt;
    }

    // Wind-blown fluttering leaves detaching from upper corners
    for (let i = 0; i < this.leaves.length; i++) {
      const leaf = this.leaves[i];
      leaf.swayPhase += leaf.swayFreq * dt;
      leaf.x += (leaf.driftX + Math.sin(leaf.swayPhase) * leaf.swayAmp) * dt;
      leaf.y += leaf.vy * dt;
      leaf.angle += (leaf.spin + Math.cos(leaf.swayPhase) * 1.4) * dt;

      if (leaf.y > h + 28 || leaf.x < -48 || leaf.x > w + 48) {
        this.leaves[i] = this.createFallingLeaf(false);
      }
    }
  }

  private renderCanopyLayer(
    ctx: CanvasRenderingContext2D,
    color: string,
    seed: number,
    isBackLayer: boolean,
  ): void {
    const rng = createSeededRandom(seed);
    const w = this.width;
    const h = this.height;
    const isMobile = w < 768;
    const isPortrait = h > w;
    const isTight = isMobile || isPortrait;
    const minDim = Math.min(w, h);
    const scale = isTight
      ? clamp(minDim / 880, 0.4, 0.78)
      : clamp(minDim / 860, 0.58, 1.25);

    ctx.clearRect(0, 0, w + BLEED * 2, h + BLEED * 2);
    ctx.save();
    ctx.translate(BLEED, BLEED);
    ctx.fillStyle = color;

    // 1. Bottom edge organic foliage base & rising low silhouettes
    this.drawBottomFoliageBank(ctx, w, h, scale, isBackLayer, isTight, rng);

    // 2. Bottom-left & bottom-right rising gnarled boughs
    const lowerReach = isBackLayer ? 0.25 : 0.2;
    const boughDepth = isTight ? (isBackLayer ? 2 : 3) : isBackLayer ? 3 : 4;

    // Bottom-left boughs
    const blBranches = isTight ? (isBackLayer ? 2 : 1) : isBackLayer ? 3 : 2;
    for (let i = 0; i < blBranches; i++) {
      const startX =
        lerp(-14, w * (isTight ? 0.08 : 0.16), i / Math.max(1, blBranches - 1)) +
        randomRange(-10, 10, rng);
      const startY = h + 18;
      const angle = isTight
        ? randomRange(-Math.PI * 0.48, -Math.PI * 0.28, rng)
        : randomRange(-Math.PI * 0.44, -Math.PI * 0.18, rng);
      const length = isTight
        ? minDim * randomRange(0.13, isBackLayer ? 0.22 : 0.17, rng)
        : h * randomRange(0.16, lowerReach + 0.05, rng) + w * 0.21 * 0.22;
      const width = randomRange(10, 19, rng) * scale;
      this.drawRecursiveBranch(
        ctx,
        { x: startX, y: startY },
        angle,
        length,
        width,
        boughDepth,
        0,
        scale,
        rng,
      );
    }

    // Bottom-right boughs
    const brBranches = isTight ? (isBackLayer ? 2 : 1) : isBackLayer ? 3 : 2;
    for (let i = 0; i < brBranches; i++) {
      const startX =
        lerp(w * (isTight ? 0.92 : 0.84), w + 14, i / Math.max(1, brBranches - 1)) +
        randomRange(-10, 10, rng);
      const startY = h + 18;
      const angle = isTight
        ? randomRange(-Math.PI * 0.72, -Math.PI * 0.52, rng)
        : randomRange(-Math.PI * 0.82, -Math.PI * 0.56, rng);
      const length = isTight
        ? minDim * randomRange(0.13, isBackLayer ? 0.22 : 0.17, rng)
        : h * randomRange(0.16, lowerReach + 0.05, rng) + w * 0.21 * 0.22;
      const width = randomRange(10, 19, rng) * scale;
      this.drawRecursiveBranch(
        ctx,
        { x: startX, y: startY },
        angle,
        length,
        width,
        boughDepth,
        0,
        scale,
        rng,
      );
    }

    // 3. Upper-left & upper-right overhanging slender branches
    const upperReachX = randomRange(0.16, 0.24, rng);
    const upperReachY = randomRange(0.15, 0.22, rng);
    const upperDepth = isTight ? (isBackLayer ? 2 : 3) : isBackLayer ? 3 : 4;

    // Upper-left overhang
    const ulCount = isTight ? (isBackLayer ? 2 : 1) : isBackLayer ? 3 : 2;
    for (let i = 0; i < ulCount; i++) {
      const fromTop = i % 2 === 0;
      const start: Point = fromTop
        ? { x: randomRange(-12, w * (isTight ? 0.07 : 0.11), rng), y: -18 }
        : { x: -18, y: randomRange(-8, h * (isTight ? 0.06 : 0.12), rng) };
      const angle = fromTop
        ? randomRange(Math.PI * 0.2, Math.PI * 0.42, rng)
        : randomRange(Math.PI * 0.08, Math.PI * 0.28, rng);
      const length = isTight
        ? minDim * randomRange(0.12, isBackLayer ? 0.21 : 0.16, rng)
        : Math.hypot(w * upperReachX, h * upperReachY) * randomRange(0.56, 0.92, rng);
      const width = randomRange(7.5, 13.5, rng) * scale;
      this.drawRecursiveBranch(
        ctx,
        start,
        angle,
        length,
        width,
        upperDepth,
        0,
        scale * (isTight ? 0.8 : 0.92),
        rng,
      );
    }

    // Upper-right overhang
    const urCount = isTight ? (isBackLayer ? 2 : 1) : isBackLayer ? 3 : 2;
    for (let i = 0; i < urCount; i++) {
      const fromTop = i % 2 === 0;
      const start: Point = fromTop
        ? { x: randomRange(w * (isTight ? 0.93 : 0.89), w + 12, rng), y: -18 }
        : { x: w + 18, y: randomRange(-8, h * (isTight ? 0.06 : 0.12), rng) };
      const angle = fromTop
        ? randomRange(Math.PI * 0.58, Math.PI * 0.8, rng)
        : randomRange(Math.PI * 0.72, Math.PI * 0.92, rng);
      const length = isTight
        ? minDim * randomRange(0.12, isBackLayer ? 0.21 : 0.16, rng)
        : Math.hypot(w * upperReachX, h * upperReachY) * randomRange(0.56, 0.92, rng);
      const width = randomRange(7.5, 13.5, rng) * scale;
      this.drawRecursiveBranch(
        ctx,
        start,
        angle,
        length,
        width,
        upperDepth,
        0,
        scale * (isTight ? 0.8 : 0.92),
        rng,
      );
    }

    // Soft dense corner foliage tufts so upper corners anchor naturally
    this.drawCornerTufts(ctx, w, h, scale, isBackLayer, isTight, rng);

    ctx.restore();
  }

  private drawBottomFoliageBank(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    scale: number,
    isBackLayer: boolean,
    isTight: boolean,
    rng: () => number,
  ): void {
    // Cozy hilltop lookout meadow contour matched to getMeadowGroundY() so chibi viewers stand grounded
    const steps = isTight ? 18 : 30;
    const baseHeight = isTight
      ? isBackLayer
        ? 0.098
        : 0.088
      : isBackLayer
        ? 0.132
        : 0.118;
    const cornerBoost = isTight
      ? isBackLayer
        ? 0.056
        : 0.045
      : isBackLayer
        ? 0.082
        : 0.068;

    ctx.beginPath();
    ctx.moveTo(-BLEED - 6, h + BLEED + 8);

    const ridgePoints: Point[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = lerp(-BLEED - 6, w + BLEED + 6, t);
      const edgeDist = Math.abs(t - 0.5) * 2; // 0 center, 1 corners
      const rise = Math.pow(edgeDist, 2.0) * cornerBoost;
      const hillArch = Math.sin(t * Math.PI) * (isTight ? 0.012 : 0.018);
      const undulation = isBackLayer
        ? Math.sin(t * Math.PI * 5.2 + 0.6) * 0.008
        : Math.sin(t * Math.PI * 4.0 + 1.2) * 0.003;
      const y = h * (1 - clamp(baseHeight + rise + hillArch + undulation, 0.07, 0.24));
      ridgePoints.push({ x, y });
    }

    ctx.lineTo(ridgePoints[0].x, ridgePoints[0].y);
    for (let i = 0; i < ridgePoints.length - 1; i++) {
      const curr = ridgePoints[i];
      const next = ridgePoints[i + 1];
      const mx = (curr.x + next.x) * 0.5;
      const my = (curr.y + next.y) * 0.5;
      ctx.quadraticCurveTo(curr.x, curr.y, mx, my);
    }
    const last = ridgePoints[ridgePoints.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.lineTo(w + BLEED + 6, h + BLEED + 8);
    ctx.closePath();
    ctx.fill();

    // Keep center meadow ridge clean for chibi viewers; cluster taller foliage along the sides
    for (let i = 0; i < ridgePoints.length; i++) {
      const pt = ridgePoints[i];
      const t = clamp(pt.x / w, 0, 1);
      const edgeDist = Math.abs(t - 0.5) * 2;

      if (isBackLayer) {
        // Subtle distant foliage line framing behind the meadow hill
        const clusterSize = (0.72 + edgeDist * 0.48) * scale * (isTight ? 0.68 : 0.92);
        const count = edgeDist > 0.65 ? randomInt(6, 9, rng) : randomInt(3, 5, rng);
        this.drawLeafCluster(ctx, pt.x, pt.y + 6, -Math.PI * 0.5, count, clusterSize, Math.PI * 1.1, rng);
      } else if (edgeDist > 0.62) {
        // Soft bush framing strictly on far left/right corners so chibi silhouettes read cleanly
        const clusterSize = (0.78 + edgeDist * 0.35) * scale * (isTight ? 0.7 : 0.95);
        this.drawLeafCluster(ctx, pt.x, pt.y + 6, -Math.PI * 0.5, randomInt(4, 7, rng), clusterSize, Math.PI * 1.05, rng);
      } else if (rng() > 0.65) {
        // Tiny low grass tufts across the meadow floor
        const tinyScale = scale * 0.42;
        this.drawLeafCluster(ctx, pt.x, pt.y + 10, -Math.PI * 0.5, 3, tinyScale, Math.PI * 0.9, rng);
      }
    }
  }

  private drawCornerTufts(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    scale: number,
    isBackLayer: boolean,
    isTight: boolean,
    rng: () => number,
  ): void {
    const tuftCount = isTight ? (isBackLayer ? 4 : 3) : isBackLayer ? 7 : 5;
    for (let i = 0; i < tuftCount; i++) {
      const spreadX = w * randomRange(0.0, isTight ? 0.075 : 0.13, rng);
      const spreadY = h * randomRange(0.0, isTight ? 0.042 : 0.09, rng);
      const tuftScale = scale * (isTight ? 0.75 : 1.0) * randomRange(0.85, 1.32, rng);
      // Upper-left
      this.drawLeafCluster(
        ctx,
        spreadX - 4,
        spreadY - 4,
        Math.PI * 0.25 + randomRange(-0.35, 0.35, rng),
        randomInt(isTight ? 4 : 6, isTight ? 7 : 10, rng),
        tuftScale,
        Math.PI * 1.1,
        rng,
      );
      // Upper-right
      this.drawLeafCluster(
        ctx,
        w - spreadX + 4,
        spreadY - 4,
        Math.PI * 0.75 + randomRange(-0.35, 0.35, rng),
        randomInt(isTight ? 4 : 6, isTight ? 7 : 10, rng),
        tuftScale,
        Math.PI * 1.1,
        rng,
      );
    }
  }

  private drawRecursiveBranch(
    ctx: CanvasRenderingContext2D,
    start: Point,
    angle: number,
    length: number,
    width: number,
    maxDepth: number,
    depth: number,
    scale: number,
    rng: () => number,
  ): void {
    const bend = randomRange(-0.36, 0.36, rng);
    const cp1Dist = length * randomRange(0.32, 0.44, rng);
    const cp2Dist = length * randomRange(0.68, 0.82, rng);

    const p0 = start;
    const p1: Point = {
      x: start.x + Math.cos(angle + bend * 0.45) * cp1Dist,
      y: start.y + Math.sin(angle + bend * 0.45) * cp1Dist,
    };
    const p2: Point = {
      x: start.x + Math.cos(angle - bend * 0.35) * cp2Dist,
      y: start.y + Math.sin(angle - bend * 0.35) * cp2Dist,
    };
    const p3: Point = {
      x: start.x + Math.cos(angle + bend * 0.25) * length,
      y: start.y + Math.sin(angle + bend * 0.25) * length,
    };

    const endWidth = Math.max(0.85, width * 0.56);
    this.drawTaperedBezier(ctx, p0, p1, p2, p3, width, endWidth);

    // Populate secondary/outer twigs with natural leaf clusters
    if (depth >= 1) {
      const clusterCount = depth === maxDepth ? randomInt(7, 11, rng) : randomInt(5, 8, rng);
      const midT = randomRange(0.45, 0.78, rng);
      const midPt = cubicBezierPoint(p0, p1, p2, p3, midT);
      const midTan = cubicBezierTangent(p0, p1, p2, p3, midT);
      const midAngle = Math.atan2(midTan.y, midTan.x);

      this.drawLeafCluster(
        ctx,
        midPt.x,
        midPt.y,
        midAngle + randomRange(-0.5, 0.5, rng),
        randomInt(5, 8, rng),
        scale * lerp(0.95, 0.72, depth / Math.max(1, maxDepth)),
        Math.PI * 1.15,
        rng,
      );

      this.drawLeafCluster(
        ctx,
        p3.x,
        p3.y,
        angle + bend * 0.25,
        clusterCount,
        scale * lerp(1.05, 0.78, depth / Math.max(1, maxDepth)),
        Math.PI * 1.28,
        rng,
      );
    }

    if (depth >= maxDepth) {
      return;
    }

    const children = depth === 0 ? 2 : rng() > 0.32 ? 2 : 1;
    for (let i = 0; i < children; i++) {
      const spawnT = i === 0 ? randomRange(0.76, 0.98, rng) : randomRange(0.46, 0.76, rng);
      const origin = cubicBezierPoint(p0, p1, p2, p3, spawnT);
      const tan = cubicBezierTangent(p0, p1, p2, p3, spawnT);
      const baseAngle = Math.atan2(tan.y, tan.x);
      const side = i % 2 === 0 ? 1 : -1;
      const spread = randomRange(0.28, 0.62, rng) * side;
      const childLen = length * randomRange(0.56, 0.76, rng);
      const childWidth = lerp(width, endWidth, spawnT) * randomRange(0.68, 0.82, rng);

      this.drawRecursiveBranch(
        ctx,
        origin,
        baseAngle + spread,
        childLen,
        childWidth,
        maxDepth,
        depth + 1,
        scale,
        rng,
      );
    }
  }

  private drawTaperedBezier(
    ctx: CanvasRenderingContext2D,
    p0: Point,
    p1: Point,
    p2: Point,
    p3: Point,
    startWidth: number,
    endWidth: number,
  ): void {
    const segments = 10;
    const left: Point[] = [];
    const right: Point[] = [];

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const pt = cubicBezierPoint(p0, p1, p2, p3, t);
      const tan = cubicBezierTangent(p0, p1, p2, p3, t);
      const len = Math.hypot(tan.x, tan.y) || 1;
      const nx = -tan.y / len;
      const ny = tan.x / len;
      const halfW = lerp(startWidth, endWidth, t) * 0.5;

      left.push({ x: pt.x + nx * halfW, y: pt.y + ny * halfW });
      right.push({ x: pt.x - nx * halfW, y: pt.y - ny * halfW });
    }

    ctx.beginPath();
    ctx.moveTo(left[0].x, left[0].y);
    for (let i = 1; i < left.length; i++) {
      ctx.lineTo(left[i].x, left[i].y);
    }
    for (let i = right.length - 1; i >= 0; i--) {
      ctx.lineTo(right[i].x, right[i].y);
    }
    ctx.closePath();
    ctx.fill();
  }

  private drawLeafCluster(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    baseAngle: number,
    count: number,
    scale: number,
    spreadAngle: number,
    rng: () => number,
  ): void {
    for (let i = 0; i < count; i++) {
      const offsetDist = randomRange(0, 15, rng) * scale;
      const offsetAngle = baseAngle + randomRange(-spreadAngle * 0.65, spreadAngle * 0.65, rng);
      const lx = cx + Math.cos(offsetAngle) * offsetDist;
      const ly = cy + Math.sin(offsetAngle) * offsetDist;
      const leafAngle = baseAngle + randomRange(-spreadAngle * 0.58, spreadAngle * 0.58, rng);
      const leafLength = randomRange(14, 29, rng) * scale;
      const leafWidth = leafLength * randomRange(0.28, 0.44, rng);

      this.drawLanceolateLeaf(ctx, lx, ly, leafAngle, leafLength, leafWidth);
    }
  }

  private drawLanceolateLeaf(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    angle: number,
    length: number,
    width: number,
  ): void {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const tipX = x + cos * length;
    const tipY = y + sin * length;
    const midX = x + cos * (length * 0.46);
    const midY = y + sin * (length * 0.46);
    const px = -sin * width;
    const py = cos * width;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(midX + px, midY + py, tipX, tipY);
    ctx.quadraticCurveTo(midX - px, midY - py, x, y);
    ctx.closePath();
    ctx.fill();
  }

  public render(
    timeSec: number,
    lights: readonly LightSource[],
    shakeX = 0,
    shakeY = 0,
    parallaxX = 0,
    parallaxY = 0,
  ): void {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    const sx = clamp(shakeX, -8, 8);
    const sy = clamp(shakeY, -8, 8);
    const pBackX = clamp(parallaxX, -1, 1) * 14;
    const pBackY = clamp(parallaxY, -1, 1) * 10;
    const pFrontX = clamp(parallaxX, -1, 1) * 24;
    const pFrontY = clamp(parallaxY, -1, 1) * 16;

    // Subtle wind gusts layered over out-of-phase sway + 3D parallax (safe within 42px BLEED)
    const gust = 1 + 0.42 * Math.sin(timeSec * (Math.PI * 2 * 0.095));
    const backSwayX = Math.sin(timeSec * (Math.PI * 2 * 0.27)) * 2.4 * gust + sx * 0.65 + pBackX;
    const backSwayY = Math.cos(timeSec * (Math.PI * 2 * 0.21) + 0.8) * 1.15 + sy * 0.65 + pBackY;

    const frontSwayX = Math.sin(timeSec * (Math.PI * 2 * 0.43) + 1.4) * 4.2 * gust + sx + pFrontX;
    const frontSwayY = Math.cos(timeSec * (Math.PI * 2 * 0.34) + 0.3) * 1.7 + sy + pFrontY;

    const paddedW = w + BLEED * 2;
    const paddedH = h + BLEED * 2;

    // Base silhouetted canopy layers
    ctx.drawImage(this.backCanvas, -BLEED + backSwayX, -BLEED + backSwayY, paddedW, paddedH);
    ctx.drawImage(this.frontCanvas, -BLEED + frontSwayX, -BLEED + frontSwayY, paddedW, paddedH);

    // Dynamic color-matched rim-lighting driven by active explosion LightSources
    if (lights.length > 0) {
      let activeCount = 0;
      let totalWeight = 0;
      let avgX = 0;
      let avgY = 0;

      const fCtx = this.lightFieldCtx;
      fCtx.clearRect(0, 0, this.fieldW, this.fieldH);
      fCtx.save();
      fCtx.globalCompositeOperation = 'lighter';

      const scaleX = this.fieldW / w;
      const scaleY = this.fieldH / h;

      for (let i = 0; i < lights.length; i++) {
        const light = lights[i];
        const intensity = clamp(light.intensity, 0, 1);
        if (intensity <= 0.015) continue;

        activeCount++;
        totalWeight += intensity;
        avgX += light.x * intensity;
        avgY += light.y * intensity;

        const lx = light.x * scaleX;
        const ly = light.y * scaleY;
        const lr = Math.max(24, light.radius * 0.96 * Math.max(scaleX, scaleY));
        const grad = fCtx.createRadialGradient(lx, ly, 0, lx, ly, lr);
        const peakAlpha = clamp(0.14 + intensity * 0.24, 0.12, 0.38);
        const { r, g, b } = light.color;

        grad.addColorStop(0, `rgba(${r},${g},${b},${peakAlpha.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(${r},${g},${b},${(peakAlpha * 0.48).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);

        fCtx.fillStyle = grad;
        fCtx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
      }
      fCtx.restore();

      if (activeCount > 0 && totalWeight > 0.01) {
        avgX /= totalWeight;
        avgY /= totalWeight;

        const dx = w * 0.5 - avgX;
        const dy = h * 0.65 - avgY;
        const dist = Math.hypot(dx, dy) || 1;
        const shiftMag = 2.6;
        const shiftX = (dx / dist) * shiftMag;
        const shiftY = (dy / dist) * shiftMag;

        const lCtx = this.litCtx;
        lCtx.clearRect(0, 0, w, h);

        lCtx.globalAlpha = 0.55;
        lCtx.drawImage(this.backCanvas, -BLEED + backSwayX, -BLEED + backSwayY, paddedW, paddedH);
        lCtx.globalAlpha = 1;
        lCtx.drawImage(this.frontCanvas, -BLEED + frontSwayX, -BLEED + frontSwayY, paddedW, paddedH);

        lCtx.globalCompositeOperation = 'destination-out';
        lCtx.globalAlpha = 0.76;
        lCtx.drawImage(
          this.frontCanvas,
          -BLEED + frontSwayX + shiftX,
          -BLEED + frontSwayY + shiftY,
          paddedW,
          paddedH,
        );

        lCtx.globalCompositeOperation = 'source-in';
        lCtx.globalAlpha = 1;
        lCtx.drawImage(this.lightFieldCanvas, 0, 0, w, h);
        lCtx.globalCompositeOperation = 'source-over';

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.92;
        ctx.drawImage(this.litCanvas, 0, 0, w, h);
        ctx.restore();
      }
    }

    // Wind-blown fluttering leaves catching faint burst illumination
    for (let i = 0; i < this.leaves.length; i++) {
      const leaf = this.leaves[i];
      let lr = 6;
      let lg = 11;
      let lb = 22;
      for (let j = 0; j < lights.length; j++) {
        const light = lights[j];
        const dist = Math.hypot(leaf.x - light.x, leaf.y - light.y);
        if (dist < light.radius) {
          const k = (1 - dist / light.radius) * light.intensity * 0.4;
          lr += light.color.r * k;
          lg += light.color.g * k;
          lb += light.color.b * k;
        }
      }
      ctx.fillStyle = `rgba(${Math.min(255, Math.round(lr))},${Math.min(255, Math.round(lg))},${Math.min(255, Math.round(lb))},${leaf.alpha.toFixed(3)})`;
      this.drawLanceolateLeaf(
        ctx,
        leaf.x + sx * 0.8 + pFrontX * 0.8,
        leaf.y + sy * 0.8 + pFrontY * 0.8,
        leaf.angle,
        leaf.length,
        leaf.width,
      );
    }

    // Glowing drifting fireflies (kunang-kunang)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < this.fireflies.length; i++) {
      const f = this.fireflies[i];
      const pulse = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(timeSec * f.pulseSpeed + f.phase), 1.6);
      const glowR = f.size * 5.8;
      const fx = f.x + sx * 0.5 + pBackX * 1.1;
      const fy = f.y + sy * 0.5 + pBackY * 1.1;

      const grad = ctx.createRadialGradient(fx, fy, 0, fx, fy, glowR);
      if (f.isWarmGold) {
        grad.addColorStop(0, `rgba(255, 244, 178, ${(0.9 * pulse).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(255, 206, 92, ${(0.38 * pulse).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 190, 60, 0)');
      } else {
        grad.addColorStop(0, `rgba(232, 255, 176, ${(0.88 * pulse).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(176, 255, 96, ${(0.34 * pulse).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(140, 240, 70, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(fx, fy, glowR, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
