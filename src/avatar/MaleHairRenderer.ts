const INK = '#261d22';

export interface HairPalette {
  base: string;
  dark: string;
  deepShadow: string;
  midLight: string;
  shine: string;
  rimHighlight: string;
  isLight: boolean;
}

function parseHexRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, '$1$1') : clean, 16);
  return {
    r: Number.isFinite(num) ? (num >> 16) & 255 : 40,
    g: Number.isFinite(num) ? (num >> 8) & 255 : 34,
    b: Number.isFinite(num) ? num & 255 : 42,
  };
}

function rgbStr(r: number, g: number, b: number, a = 1): string {
  const cr = Math.max(0, Math.min(255, Math.round(r)));
  const cg = Math.max(0, Math.min(255, Math.round(g)));
  const cb = Math.max(0, Math.min(255, Math.round(b)));
  return a >= 0.999 ? `rgb(${cr},${cg},${cb})` : `rgba(${cr},${cg},${cb},${a.toFixed(3)})`;
}

export function getHairPalette(hex: string): HairPalette {
  const { r, g, b } = parseHexRgb(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const isLight = lum > 0.62;

  if (isLight) {
    return {
      base: rgbStr(r, g, b),
      dark: rgbStr(r * 0.84, g * 0.82, b * 0.83),
      deepShadow: rgbStr(r * 0.67, g * 0.64, b * 0.66),
      midLight: rgbStr(Math.min(255, r + 14), Math.min(255, g + 14), Math.min(255, b + 14)),
      shine: 'rgba(255, 255, 255, 0.82)',
      rimHighlight: 'rgba(255, 255, 255, 0.45)',
      isLight: true,
    };
  }

  // Dark hair needs lifted mid-tones & gentle cool/warm sheen so strands stay readable
  const lift = lum < 0.2 ? 32 : 24;
  return {
    base: rgbStr(r, g, b),
    dark: rgbStr(r * 0.72, g * 0.7, b * 0.74),
    deepShadow: rgbStr(r * 0.48, g * 0.46, b * 0.5),
    midLight: rgbStr(r + lift, g + lift, b + lift + 4),
    shine: 'rgba(255, 255, 255, 0.36)',
    rimHighlight: rgbStr(r + 58, g + 56, b + 62, 0.48),
    isLight: false,
  };
}

export function normalizeMaleHairStyle(style: string): string {
  switch (style) {
    case 'fluffy':
      return 'curly';
    case 'curtain':
      return 'comma';
    case 'spiky':
      return 'undercut';
    case 'messy':
      return 'fringe';
    default:
      return style;
  }
}

export function isMaleHairStyle(rawStyle: string): boolean {
  const s = normalizeMaleHairStyle(rawStyle);
  return s === 'curly' || s === 'comma' || s === 'undercut' || s === 'fringe';
}

function drawCurlyBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Back scalloped puffy cloud curls + cute curls peeking under both ears (Photo 1)
  ctx.fillStyle = p.dark;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;

  // Little curls behind/below earlobes
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(s * 20, -76);
    ctx.quadraticCurveTo(s * 27, -71, s * 22.5, -64.5);
    ctx.quadraticCurveTo(s * 18, -64, s * 16.5, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Main voluminous curly back silhouette
  ctx.beginPath();
  ctx.arc(-26, -86, 11.5, 0, Math.PI * 2);
  ctx.arc(-24, -99, 12, 0, Math.PI * 2);
  ctx.arc(-11, -108, 13.5, 0, Math.PI * 2);
  ctx.arc(8, -109, 14, 0, Math.PI * 2);
  ctx.arc(23, -99, 12.5, 0, Math.PI * 2);
  ctx.arc(27, -86, 11.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-27, -79);
  ctx.bezierCurveTo(-39, -85, -39, -98, -28, -105);
  ctx.bezierCurveTo(-24, -118, -11, -121, -1, -118);
  ctx.bezierCurveTo(11, -123, 25, -116, 29, -104);
  ctx.bezierCurveTo(39, -97, 38, -83, 27, -78);
  ctx.quadraticCurveTo(0, -68, -27, -79);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawCommaBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Full sleek Korean dome + sharp tapered nape wisps tucked right beneath ears (Photo 2)
  ctx.fillStyle = p.dark;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;

  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(s * 19, -77);
    ctx.quadraticCurveTo(s * 24, -71, s * 24.5, -63);
    ctx.quadraticCurveTo(s * 19, -65, s * 15, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.ellipse(0, -90, 30.8, 25.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawUndercutBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Tight sleek tapered silhouette with zero bulk behind ears (Photo 3)
  ctx.fillStyle = p.dark;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, -93, 26.2, 22.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawFringeBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Rounded airy textured crop silhouette (Photo 4)
  ctx.fillStyle = p.dark;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.85;
  ctx.beginPath();
  ctx.ellipse(0, -92, 29.2, 24.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

export function drawMaleBackHair(
  ctx: CanvasRenderingContext2D,
  rawStyle: string,
  color: string,
): void {
  const style = normalizeMaleHairStyle(rawStyle);
  const p = getHairPalette(color);

  switch (style) {
    case 'curly':
      drawCurlyBack(ctx, p);
      break;
    case 'comma':
      drawCommaBack(ctx, p);
      break;
    case 'undercut':
      drawUndercutBack(ctx, p);
      break;
    case 'fringe':
    default:
      drawFringeBack(ctx, p);
      break;
  }
}

function drawCurlLock(
  ctx: CanvasRenderingContext2D,
  fill: string | CanvasGradient,
  strokeWidth: number,
  drawPath: () => void,
): void {
  ctx.fillStyle = fill;
  drawPath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = strokeWidth;
  ctx.stroke();
}

/**
 * Photo 1: Curly Fluffy — rich layered pile of bouncy C/S-curls with flicked outer tips,
 * signature sweeping S-curl bang, forehead cast shadow, swirl grooves, & soft sheen arcs.
 */
function drawCurlyFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Soft warm forehead cast shadow underneath curly bangs
  ctx.fillStyle = 'rgba(150, 92, 84, 0.22)';
  ctx.beginPath();
  ctx.moveTo(-22, -88);
  ctx.quadraticCurveTo(-11, -79, 2, -82);
  ctx.quadraticCurveTo(14, -84, 22, -90);
  ctx.lineTo(22, -97);
  ctx.lineTo(-22, -97);
  ctx.closePath();
  ctx.fill();

  // Base gradient cloud filling gaps between curl ribbons
  const baseGrad = ctx.createLinearGradient(0, -120, 0, -78);
  baseGrad.addColorStop(0, p.midLight);
  baseGrad.addColorStop(0.55, p.base);
  baseGrad.addColorStop(1, p.dark);
  drawCurlLock(ctx, baseGrad, 1.8, () => {
    ctx.beginPath();
    ctx.moveTo(-25, -78);
    ctx.bezierCurveTo(-36, -81, -39, -91, -32, -98);
    ctx.bezierCurveTo(-36, -104, -27, -112, -16, -112);
    ctx.bezierCurveTo(-10, -122, 6, -124, 15, -115);
    ctx.bezierCurveTo(28, -116, 34, -104, 30, -96);
    ctx.bezierCurveTo(38, -89, 36, -78, 25, -77);
    ctx.quadraticCurveTo(19, -94, 4, -95);
    ctx.quadraticCurveTo(-15, -95, -25, -78);
    ctx.closePath();
  });

  // Left outer flicked side curl
  drawCurlLock(ctx, p.dark, 1.55, () => {
    ctx.beginPath();
    ctx.moveTo(-22, -82);
    ctx.bezierCurveTo(-33, -78, -40, -84, -36, -91);
    ctx.bezierCurveTo(-33, -86, -29, -87, -26, -91);
    ctx.closePath();
  });

  // Right outer flicked side curl
  drawCurlLock(ctx, p.dark, 1.55, () => {
    ctx.beginPath();
    ctx.moveTo(22, -82);
    ctx.bezierCurveTo(33, -78, 39, -86, 34, -93);
    ctx.bezierCurveTo(32, -88, 28, -88, 25, -92);
    ctx.closePath();
  });

  // Left upper puff curl
  drawCurlLock(ctx, p.base, 1.55, () => {
    ctx.beginPath();
    ctx.moveTo(-27, -91);
    ctx.bezierCurveTo(-34, -102, -22, -115, -8, -110);
    ctx.bezierCurveTo(-14, -104, -17, -96, -27, -91);
    ctx.closePath();
  });

  // Right upper puff curl
  drawCurlLock(ctx, p.base, 1.55, () => {
    ctx.beginPath();
    ctx.moveTo(28, -92);
    ctx.bezierCurveTo(33, -104, 21, -117, 7, -112);
    ctx.bezierCurveTo(14, -105, 19, -97, 28, -92);
    ctx.closePath();
  });

  // Lush crown dome curl (lifted tone)
  drawCurlLock(ctx, p.midLight, 1.6, () => {
    ctx.beginPath();
    ctx.moveTo(-12, -106);
    ctx.bezierCurveTo(-9, -122, 11, -124, 15, -108);
    ctx.bezierCurveTo(8, -100, -4, -100, -12, -106);
    ctx.closePath();
  });

  // Left cheek-framing curl lock
  drawCurlLock(ctx, p.base, 1.6, () => {
    ctx.beginPath();
    ctx.moveTo(-24, -80);
    ctx.bezierCurveTo(-28, -92, -18, -103, -8, -98);
    ctx.bezierCurveTo(-13, -91, -18, -84, -24, -80);
    ctx.closePath();
  });

  // Right cheek-framing curl lock (leaves cute peek of forehead!)
  drawCurlLock(ctx, p.base, 1.6, () => {
    ctx.beginPath();
    ctx.moveTo(24, -80);
    ctx.bezierCurveTo(27, -93, 19, -102, 11, -99);
    ctx.bezierCurveTo(15, -92, 19, -85, 24, -80);
    ctx.closePath();
  });

  // Signature hero S-curl bang sweeping right-to-left across forehead
  drawCurlLock(ctx, p.midLight, 1.65, () => {
    ctx.beginPath();
    ctx.moveTo(4, -104);
    ctx.bezierCurveTo(13, -101, 16, -90, 6, -86);
    ctx.bezierCurveTo(0, -83, -9, -84, -13, -92);
    ctx.bezierCurveTo(-9, -89, -3, -90, 1, -95);
    ctx.bezierCurveTo(-1, -100, -6, -102, 4, -104);
    ctx.closePath();
  });

  // Fine internal swirl grooves & glossy curl highlight arcs
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(-20, -102);
  ctx.quadraticCurveTo(-12, -108, -4, -101);
  ctx.moveTo(6, -108);
  ctx.quadraticCurveTo(15, -106, 20, -98);
  ctx.moveTo(-14, -95);
  ctx.quadraticCurveTo(-20, -89, -19, -82);
  ctx.moveTo(15, -95);
  ctx.quadraticCurveTo(21, -89, 20, -82);
  ctx.moveTo(1, -98);
  ctx.quadraticCurveTo(8, -93, 4, -87);
  ctx.stroke();

  ctx.strokeStyle = p.shine;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.arc(-6, -109, 8.5, Math.PI * 1.15, Math.PI * 1.65);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(10, -106, 7, Math.PI * 1.25, Math.PI * 1.72);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(2, -93, 5.5, Math.PI * 0.1, Math.PI * 0.65);
  ctx.stroke();
}

/**
 * Photo 2: Comma Hair — lush parted Korean curtains, clean exposed forehead V-opening,
 * multi-strand inward-curving comma bang, silky highlight brushstrokes, & outer flicks.
 */
function drawCommaFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Subtle forehead cast shadow behind parted bangs
  ctx.fillStyle = 'rgba(150, 92, 84, 0.2)';
  ctx.beginPath();
  ctx.moveTo(-25, -80);
  ctx.quadraticCurveTo(-11, -82, -4, -96);
  ctx.quadraticCurveTo(0, -104, 5, -96);
  ctx.quadraticCurveTo(13, -82, 25, -80);
  ctx.lineTo(25, -98);
  ctx.lineTo(-25, -98);
  ctx.closePath();
  ctx.fill();

  const lobeGrad = ctx.createLinearGradient(0, -118, 0, -76);
  lobeGrad.addColorStop(0, p.midLight);
  lobeGrad.addColorStop(0.5, p.base);
  lobeGrad.addColorStop(1, p.dark);

  // Left parted sweeping lobe (curves down to iconic comma tip!)
  drawCurlLock(ctx, lobeGrad, 1.85, () => {
    ctx.beginPath();
    ctx.moveTo(2, -114);
    ctx.bezierCurveTo(-15, -120, -31, -110, -30, -94);
    // Tiny cute outer side flick above left ear
    ctx.lineTo(-35.5, -88);
    ctx.quadraticCurveTo(-30, -86, -27, -75);
    ctx.quadraticCurveTo(-22, -79, -18, -86);
    ctx.quadraticCurveTo(-14, -80, -10, -77);
    ctx.quadraticCurveTo(-10, -86, -5, -94);
    ctx.quadraticCurveTo(-2, -103, 2, -114);
    ctx.closePath();
  });

  // Right parted sweeping lobe
  drawCurlLock(ctx, lobeGrad, 1.85, () => {
    ctx.beginPath();
    ctx.moveTo(1, -114);
    ctx.bezierCurveTo(16, -120, 32, -109, 30, -93);
    ctx.lineTo(35.5, -87);
    ctx.quadraticCurveTo(30, -85, 27, -75);
    ctx.quadraticCurveTo(21, -78, 16, -86);
    ctx.quadraticCurveTo(10, -89, 5, -98);
    ctx.quadraticCurveTo(2, -105, 1, -114);
    ctx.closePath();
  });

  // Iconic foreground comma strand curling softly inward over left brow
  drawCurlLock(ctx, p.midLight, 1.55, () => {
    ctx.beginPath();
    ctx.moveTo(0, -108);
    ctx.bezierCurveTo(-6, -102, -6, -90, -1, -83);
    ctx.bezierCurveTo(-7, -85, -11, -93, -8, -102);
    ctx.quadraticCurveTo(-4, -107, 0, -108);
    ctx.closePath();
  });

  // Fine right accent strand tucking gently beside forehead V-part
  drawCurlLock(ctx, p.base, 1.35, () => {
    ctx.beginPath();
    ctx.moveTo(4, -109);
    ctx.quadraticCurveTo(10, -99, 12, -88);
    ctx.quadraticCurveTo(7, -92, 4, -99);
    ctx.closePath();
  });

  // Fine Korean silky strand lines radiating from the part
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(-1, -113);
  ctx.quadraticCurveTo(-11, -102, -16, -86);
  ctx.moveTo(-8, -113);
  ctx.quadraticCurveTo(-21, -102, -25, -83);
  ctx.moveTo(4, -113);
  ctx.quadraticCurveTo(14, -101, 19, -86);
  ctx.moveTo(12, -112);
  ctx.quadraticCurveTo(23, -100, 26, -82);
  ctx.stroke();

  // Broken silky anime highlight brushstroke bands across both lobes
  ctx.strokeStyle = p.shine;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(-11, -97, 13.5, Math.PI * 1.18, Math.PI * 1.39);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-11, -97, 13.5, Math.PI * 1.44, Math.PI * 1.54);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(11, -97, 13.5, Math.PI * 1.46, Math.PI * 1.69);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(11, -97, 13.5, Math.PI * 1.74, Math.PI * 1.82);
  ctx.stroke();
}

/**
 * Photo 3: Undercut — sleek linear-gradient side fades, sharp right side part,
 * clean exposed forehead, & layered brushed-across pompadour wave ribbons.
 */
function drawUndercutFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Linear-gradient temple fades above both ears
  const leftFade = ctx.createLinearGradient(-23, -78, -23, -95);
  leftFade.addColorStop(0, 'rgba(30, 28, 34, 0)');
  leftFade.addColorStop(0.55, p.dark);
  leftFade.addColorStop(1, p.base);
  ctx.fillStyle = leftFade;
  ctx.beginPath();
  ctx.moveTo(-25.6, -78);
  ctx.lineTo(-26, -96);
  ctx.lineTo(-20.2, -97);
  ctx.lineTo(-22.5, -78);
  ctx.closePath();
  ctx.fill();

  const rightFade = ctx.createLinearGradient(23, -78, 23, -95);
  rightFade.addColorStop(0, 'rgba(30, 28, 34, 0)');
  rightFade.addColorStop(0.55, p.dark);
  rightFade.addColorStop(1, p.base);
  ctx.fillStyle = rightFade;
  ctx.beginPath();
  ctx.moveTo(25.6, -78);
  ctx.lineTo(26, -96);
  ctx.lineTo(20.2, -97);
  ctx.lineTo(22.5, -78);
  ctx.closePath();
  ctx.fill();

  // Soft hairline shadow on upper forehead
  ctx.fillStyle = 'rgba(150, 92, 84, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, -96, 19, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Right short neat side-flap beneath the sharp part
  drawCurlLock(ctx, p.dark, 1.55, () => {
    ctx.beginPath();
    ctx.moveTo(14, -97);
    ctx.quadraticCurveTo(21, -104, 28, -99);
    ctx.quadraticCurveTo(29.5, -90, 25.5, -81);
    ctx.quadraticCurveTo(23.5, -92, 14, -97);
    ctx.closePath();
  });

  // Main voluminous diagonal pompadour base
  const topGrad = ctx.createLinearGradient(-22, -120, 18, -94);
  topGrad.addColorStop(0, p.midLight);
  topGrad.addColorStop(0.55, p.base);
  topGrad.addColorStop(1, p.dark);
  drawCurlLock(ctx, topGrad, 1.85, () => {
    ctx.beginPath();
    ctx.moveTo(-25.5, -82);
    ctx.quadraticCurveTo(-29.5, -96, -24, -106);
    ctx.lineTo(-28.5, -109);
    ctx.quadraticCurveTo(-20, -118, -7, -118);
    ctx.lineTo(-10, -122);
    ctx.quadraticCurveTo(5, -124, 17, -115);
    ctx.quadraticCurveTo(24, -110, 25, -100);
    // Sharp right side part notch
    ctx.lineTo(14, -96);
    ctx.quadraticCurveTo(1, -104, -16.5, -97);
    ctx.quadraticCurveTo(-22, -93, -25.5, -82);
    ctx.closePath();
  });

  // Sculpted brushed-back wave ribbons across top
  drawCurlLock(ctx, p.midLight, 1.35, () => {
    ctx.beginPath();
    ctx.moveTo(-22, -100);
    ctx.bezierCurveTo(-12, -115, 7, -117, 19, -105);
    ctx.bezierCurveTo(6, -110, -9, -108, -22, -100);
    ctx.closePath();
  });

  drawCurlLock(ctx, p.base, 1.25, () => {
    ctx.beginPath();
    ctx.moveTo(-19, -96);
    ctx.bezierCurveTo(-9, -108, 6, -108, 15, -97);
    ctx.bezierCurveTo(4, -103, -8, -102, -19, -96);
    ctx.closePath();
  });

  // Crisp comb-stroke texture lines
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(-20, -106);
  ctx.quadraticCurveTo(-3, -117, 14, -110);
  ctx.moveTo(-15, -100);
  ctx.quadraticCurveTo(1, -110, 16, -102);
  ctx.moveTo(-12, -113);
  ctx.quadraticCurveTo(2, -121, 18, -113);
  ctx.moveTo(18, -97);
  ctx.quadraticCurveTo(24, -100, 26, -92);
  ctx.stroke();

  // Sharp silky comb-over highlight ribbon
  ctx.strokeStyle = p.shine;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-14, -110);
  ctx.quadraticCurveTo(-1, -117, 11, -111);
  ctx.stroke();
}

/**
 * Photo 4: Textured Fringe — airy rounded crop, 3 playful crown cowlick tufts,
 * 7 overlapping tapered fringe locks resting softly at brow level, & anime shine dots.
 */
function drawFringeFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Subtle forehead cast shadow directly under fringe tips
  ctx.fillStyle = 'rgba(150, 92, 84, 0.2)';
  ctx.beginPath();
  ctx.moveTo(-23, -84);
  ctx.quadraticCurveTo(0, -76, 23, -84);
  ctx.lineTo(23, -95);
  ctx.lineTo(-23, -95);
  ctx.closePath();
  ctx.fill();

  // Base rounded fluffy crop dome
  const domeGrad = ctx.createLinearGradient(0, -120, 0, -79);
  domeGrad.addColorStop(0, p.midLight);
  domeGrad.addColorStop(0.65, p.base);
  domeGrad.addColorStop(1, p.dark);
  drawCurlLock(ctx, domeGrad, 1.85, () => {
    ctx.beginPath();
    ctx.moveTo(-25.5, -77);
    ctx.lineTo(-28.5, -83);
    ctx.quadraticCurveTo(-33.5, -90, -29.5, -98);
    ctx.lineTo(-32, -103);
    ctx.quadraticCurveTo(-24, -113, -13, -113);
    // 3 playful crown cowlick tufts
    ctx.lineTo(-10, -120);
    ctx.quadraticCurveTo(-4, -115, 0, -117);
    ctx.lineTo(7, -121);
    ctx.quadraticCurveTo(10, -116, 15, -114);
    ctx.lineTo(21, -116);
    ctx.quadraticCurveTo(24, -110, 27, -106);
    ctx.lineTo(31.5, -101);
    ctx.quadraticCurveTo(33.5, -92, 28.5, -83);
    ctx.lineTo(25.5, -77);
    ctx.quadraticCurveTo(21, -83, 18, -87);
    ctx.quadraticCurveTo(0, -82, -18, -87);
    ctx.quadraticCurveTo(-21, -83, -25.5, -77);
    ctx.closePath();
  });

  // 7 overlapping individually tapered fringe locks fanning across forehead
  const lockSpecs: ReadonlyArray<{ x: number; tipX: number; tipY: number; w: number; tone: string }> = [
    { x: -19, tipX: -20, tipY: -80, w: 6.2, tone: p.dark },
    { x: -13, tipX: -14.5, tipY: -79, w: 6.6, tone: p.base },
    { x: -6.5, tipX: -8, tipY: -77.5, w: 7.0, tone: p.midLight },
    { x: 0, tipX: 1, tipY: -78, w: 7.4, tone: p.midLight },
    { x: 6.8, tipX: 6, tipY: -77.5, w: 7.0, tone: p.base },
    { x: 13.5, tipX: 15, tipY: -79.5, w: 6.6, tone: p.base },
    { x: 19.5, tipX: 20.5, tipY: -80.5, w: 6.0, tone: p.dark },
  ];

  for (const l of lockSpecs) {
    drawCurlLock(ctx, l.tone, 1.25, () => {
      ctx.beginPath();
      ctx.moveTo(l.x - l.w * 0.52, -96);
      ctx.quadraticCurveTo(l.x - l.w * 0.35, -85, l.tipX, l.tipY);
      ctx.quadraticCurveTo(l.x + l.w * 0.42, -85, l.x + l.w * 0.52, -96);
      ctx.closePath();
    });
  }

  // Soft radiating crown whorl strokes
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(-2, -112);
  ctx.quadraticCurveTo(-12, -104, -18, -94);
  ctx.moveTo(0, -112);
  ctx.quadraticCurveTo(-3, -103, -5, -94);
  ctx.moveTo(2, -112);
  ctx.quadraticCurveTo(10, -104, 15, -94);
  ctx.stroke();

  // Signature glossy white anime highlight dots (Photo 4 charm!)
  ctx.fillStyle = p.isLight ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.58)';
  ctx.beginPath();
  ctx.ellipse(-13.5, -98, 2.5, 1.8, -0.25, 0, Math.PI * 2);
  ctx.arc(-7.5, -99.5, 1.35, 0, Math.PI * 2);
  ctx.ellipse(8.5, -99, 2.5, 1.8, 0.25, 0, Math.PI * 2);
  ctx.arc(14.5, -97.5, 1.35, 0, Math.PI * 2);
  ctx.fill();
}

export function drawMaleFrontHair(
  ctx: CanvasRenderingContext2D,
  rawStyle: string,
  color: string,
): void {
  const style = normalizeMaleHairStyle(rawStyle);
  const p = getHairPalette(color);

  switch (style) {
    case 'curly':
      drawCurlyFront(ctx, p);
      break;
    case 'comma':
      drawCommaFront(ctx, p);
      break;
    case 'undercut':
      drawUndercutFront(ctx, p);
      break;
    case 'fringe':
    default:
      drawFringeFront(ctx, p);
      break;
  }
}
