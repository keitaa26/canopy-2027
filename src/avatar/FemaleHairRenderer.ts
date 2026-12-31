import { getHairPalette, type HairPalette } from './MaleHairRenderer';

const INK = '#261d22';

export function normalizeFemaleHairStyle(style: string): string {
  switch (style) {
    case 'twintails':
      return 'fluffy-wave';
    default:
      return style;
  }
}

function drawLock(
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

/** Soft glossy oval + pearl dot anime highlights seen across all 4 reference photos. */
function drawGlossSpots(
  ctx: CanvasRenderingContext2D,
  color: string,
  spots: ReadonlyArray<{ x: number; y: number; rx: number; ry: number; rot: number }>,
): void {
  ctx.fillStyle = color;
  for (const s of spots) {
    ctx.beginPath();
    ctx.ellipse(s.x, s.y, s.rx, s.ry, s.rot, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ============================================================================
// Photo 1: Long Wave — plush center-parted flowing waves + clean right ear peek
// ============================================================================

function drawLongWaveBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  const grad = ctx.createLinearGradient(0, -118, 0, -20);
  grad.addColorStop(0, p.midLight);
  grad.addColorStop(0.28, p.base);
  grad.addColorStop(0.75, p.dark);
  grad.addColorStop(1, p.deepShadow);

  // Wide plush wavy mane cascading past shoulders down to y = -22 with 3 curved wave tails per side
  drawLock(ctx, grad, 2.0, () => {
    ctx.beginPath();
    ctx.moveTo(-30, -90);
    ctx.bezierCurveTo(-36, -68, -36, -48, -40, -34);
    ctx.quadraticCurveTo(-42, -25, -35, -24);
    ctx.quadraticCurveTo(-32, -30, -29, -23);
    ctx.quadraticCurveTo(-22, -20, -16, -25);
    ctx.quadraticCurveTo(0, -20, 16, -25);
    ctx.quadraticCurveTo(22, -20, 29, -23);
    ctx.quadraticCurveTo(32, -30, 35, -24);
    ctx.quadraticCurveTo(42, -25, 40, -34);
    ctx.bezierCurveTo(36, -48, 36, -68, 30, -90);
    ctx.bezierCurveTo(30, -110, 16, -120, 0, -120);
    ctx.bezierCurveTo(-16, -120, -30, -110, -30, -90);
    ctx.closePath();
  });

  // Layered flowing internal wave crease lines
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(-29, -74);
  ctx.bezierCurveTo(-34, -56, -31, -40, -34, -27);
  ctx.moveTo(-22, -60);
  ctx.bezierCurveTo(-27, -46, -24, -34, -27, -25);
  ctx.moveTo(29, -74);
  ctx.bezierCurveTo(34, -56, 31, -40, 34, -27);
  ctx.moveTo(22, -60);
  ctx.bezierCurveTo(27, -46, 24, -34, 27, -25);
  ctx.stroke();

  // Subtle lower wave shine dots matching Photo 1
  drawGlossSpots(ctx, p.shine, [
    { x: -33, y: -42, rx: 1.5, ry: 3.6, rot: 0.14 },
    { x: -34, y: -35, rx: 1.2, ry: 1.2, rot: 0 },
    { x: 33, y: -45, rx: 1.5, ry: 3.4, rot: -0.14 },
    { x: 34, y: -38, rx: 1.2, ry: 1.2, rot: 0 },
  ]);
}

function drawLongWaveFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Soft warm forehead hairline shadow beneath center-parted M-arch
  ctx.fillStyle = 'rgba(150, 92, 84, 0.17)';
  ctx.beginPath();
  ctx.moveTo(-20, -94);
  ctx.quadraticCurveTo(-10, -101, 0, -98);
  ctx.quadraticCurveTo(10, -101, 20, -94);
  ctx.lineTo(20, -103);
  ctx.lineTo(-20, -103);
  ctx.closePath();
  ctx.fill();

  const grad = ctx.createLinearGradient(0, -120, 0, -26);
  grad.addColorStop(0, p.midLight);
  grad.addColorStop(0.32, p.base);
  grad.addColorStop(0.82, p.dark);
  grad.addColorStop(1, p.deepShadow);

  // Left thick flowing wave draping IN FRONT of the left ear down across the left shoulder
  drawLock(ctx, grad, 1.95, () => {
    ctx.beginPath();
    ctx.moveTo(1, -116);
    ctx.bezierCurveTo(-18, -122, -33, -109, -32.5, -88);
    ctx.bezierCurveTo(-32.5, -66, -34, -46, -24, -27);
    ctx.quadraticCurveTo(-16, -22, -13, -30);
    ctx.bezierCurveTo(-20, -40, -23, -58, -22, -74);
    ctx.bezierCurveTo(-21, -86, -18, -94, -12, -98);
    ctx.quadraticCurveTo(-5, -102, 0, -100);
    ctx.quadraticCurveTo(-1, -108, 1, -116);
    ctx.closePath();
  });

  // Right wave sweeping over brow & TUCKING ABOVE/BEHIND the visible right ear (y = -83)!
  drawLock(ctx, grad, 1.95, () => {
    ctx.beginPath();
    ctx.moveTo(0, -116);
    ctx.bezierCurveTo(18, -122, 33, -109, 32, -88);
    ctx.bezierCurveTo(32, -82, 28, -81, 22, -83);
    ctx.quadraticCurveTo(21, -92, 14, -98);
    ctx.quadraticCurveTo(6, -102, 0, -100);
    ctx.quadraticCurveTo(-1, -108, 0, -116);
    ctx.closePath();
  });

  // Crisp center-part crease + wave flow lines
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -116);
  ctx.quadraticCurveTo(-1, -108, 0, -100);
  ctx.moveTo(-18, -107);
  ctx.bezierCurveTo(-28, -91, -28, -62, -20, -35);
  ctx.moveTo(18, -107);
  ctx.quadraticCurveTo(25, -96, 26, -84);
  ctx.stroke();

  // Signature Photo 1 glossy oval + pearl-dot crown highlights
  drawGlossSpots(ctx, p.shine, [
    { x: -17, y: -103, rx: 5.6, ry: 2.3, rot: -0.66 },
    { x: -24, y: -93, rx: 1.7, ry: 1.6, rot: 0 },
    { x: -22, y: -88, rx: 1.1, ry: 1.1, rot: 0 },
    { x: 16, y: -104, rx: 4.8, ry: 2.1, rot: 0.62 },
    { x: 23, y: -95, rx: 1.6, ry: 1.5, rot: 0 },
  ]);
}

// ============================================================================
// Photo 2: Sleek Bob — smooth bell/A-line curved bob + diagonal side part
// ============================================================================

function drawSleekBobBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  const grad = ctx.createLinearGradient(0, -118, 0, -45);
  grad.addColorStop(0, p.midLight);
  grad.addColorStop(0.35, p.base);
  grad.addColorStop(0.75, p.dark);
  grad.addColorStop(1, p.deepShadow);

  // Smooth bell/A-line bob widening gently around jaw (±36px) & curving inward at y = -46
  drawLock(ctx, grad, 2.0, () => {
    ctx.beginPath();
    ctx.moveTo(-30, -92);
    ctx.bezierCurveTo(-36, -74, -39, -56, -33, -47);
    // 4 crisp feathered inward tips along bottom hem
    ctx.quadraticCurveTo(-27, -43, -23, -48);
    ctx.quadraticCurveTo(-18, -42, -13, -48);
    ctx.quadraticCurveTo(0, -44, 13, -48);
    ctx.quadraticCurveTo(18, -42, 23, -48);
    ctx.quadraticCurveTo(27, -43, 33, -47);
    ctx.bezierCurveTo(39, -56, 36, -74, 30, -92);
    ctx.bezierCurveTo(29, -112, 16, -120, 0, -120);
    ctx.bezierCurveTo(-16, -120, -29, -112, -30, -92);
    ctx.closePath();
  });

  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-29, -68);
  ctx.quadraticCurveTo(-32, -56, -27, -48);
  ctx.moveTo(29, -68);
  ctx.quadraticCurveTo(32, -56, 27, -48);
  ctx.stroke();
}

function drawSleekBobFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Subtle diagonal forehead cast shadow along the high slight-right side part
  ctx.fillStyle = 'rgba(150, 92, 84, 0.17)';
  ctx.beginPath();
  ctx.moveTo(-22, -86);
  ctx.quadraticCurveTo(-7, -94, 3, -104);
  ctx.lineTo(19, -90);
  ctx.lineTo(4, -109);
  ctx.lineTo(-22, -97);
  ctx.closePath();
  ctx.fill();

  const grad = ctx.createLinearGradient(0, -119, 0, -46);
  grad.addColorStop(0, p.midLight);
  grad.addColorStop(0.38, p.base);
  grad.addColorStop(1, p.dark);

  // Big diagonal sweeping left curtain curving over left ear down to inward chin tip (-18, -48)
  drawLock(ctx, grad, 1.95, () => {
    ctx.beginPath();
    ctx.moveTo(3, -115);
    ctx.bezierCurveTo(-18, -121, -35, -106, -34.5, -82);
    ctx.bezierCurveTo(-34.5, -62, -32, -50, -23, -46);
    ctx.quadraticCurveTo(-18, -47, -18, -53);
    ctx.bezierCurveTo(-22, -62, -23, -76, -21, -87);
    ctx.bezierCurveTo(-13, -92, -1, -99, 3, -115);
    ctx.closePath();
  });

  // Right sleek side lobe tucking CLEANLY ABOVE/BEHIND the visible right ear at (+23, -83)!
  drawLock(ctx, grad, 1.95, () => {
    ctx.beginPath();
    ctx.moveTo(2, -115);
    ctx.bezierCurveTo(21, -120, 35, -105, 33.5, -86);
    ctx.quadraticCurveTo(29, -82, 23, -83);
    ctx.quadraticCurveTo(21, -93, 14, -99);
    ctx.quadraticCurveTo(6, -104, 2, -115);
    ctx.closePath();
  });

  // Crisp glossy parting curve + fine bob strand lines
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(3, -114);
  ctx.quadraticCurveTo(-1, -102, -15, -91);
  ctx.moveTo(-18, -106);
  ctx.bezierCurveTo(-29, -90, -30, -68, -23, -51);
  ctx.moveTo(19, -106);
  ctx.quadraticCurveTo(27, -96, 26, -85);
  ctx.stroke();

  // Signature Photo 2 sleek oval + twin dot highlights
  drawGlossSpots(ctx, p.shine, [
    { x: -17, y: -102, rx: 4.8, ry: 2.3, rot: -0.62 },
    { x: -24, y: -94, rx: 1.5, ry: 1.5, rot: 0 },
    { x: 17, y: -103, rx: 4.5, ry: 2.1, rot: 0.56 },
    { x: 23, y: -96, rx: 1.4, ry: 1.4, rot: 0 },
  ]);
}

// ============================================================================
// Photo 3: High Ponytail — big high arching tail + 3 sickle tips + bold bangs
// ============================================================================

function drawHighPonytailBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  const tailGrad = ctx.createLinearGradient(16, -128, 46, -46);
  tailGrad.addColorStop(0, p.midLight);
  tailGrad.addColorStop(0.32, p.base);
  tailGrad.addColorStop(0.85, p.dark);
  tailGrad.addColorStop(1, p.deepShadow);

  // Big high arching ponytail peaking at y = -126, sweeping out to x = +46, 3 sharp sickle tips
  drawLock(ctx, tailGrad, 2.0, () => {
    ctx.beginPath();
    ctx.moveTo(16, -109);
    ctx.bezierCurveTo(28, -134, 47, -122, 46, -88);
    ctx.bezierCurveTo(45, -70, 42, -56, 33, -46);
    // 3 crisp sickle-curved pointed tips
    ctx.quadraticCurveTo(34, -56, 29, -59);
    ctx.quadraticCurveTo(28, -50, 23, -47);
    ctx.quadraticCurveTo(26, -57, 22, -61);
    ctx.quadraticCurveTo(20, -54, 17, -51);
    ctx.bezierCurveTo(22, -70, 24, -92, 15, -102);
    ctx.closePath();
  });

  // Hair-tie band at high base
  ctx.fillStyle = p.deepShadow;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.65;
  ctx.beginPath();
  ctx.ellipse(19.5, -106.5, 4.8, 6.8, -0.58, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Flowing curved tail strand lines
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(24, -116);
  ctx.bezierCurveTo(38, -108, 40, -78, 32, -52);
  ctx.moveTo(22, -104);
  ctx.bezierCurveTo(32, -92, 32, -72, 24, -52);
  ctx.stroke();

  // Glossy ponytail crown highlight
  drawGlossSpots(ctx, p.shine, [
    { x: 31, y: -116, rx: 4.5, ry: 2.1, rot: 0.42 },
    { x: 37, y: -110, rx: 1.5, ry: 1.4, rot: 0 },
  ]);

  // Clean sleek rounded back crown (keeps right ear cleanly exposed behind cheek lock)
  ctx.fillStyle = p.dark;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.ellipse(0, -90, 27.5, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawHighPonytailFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Forehead cast shadow under bold anime bangs
  ctx.fillStyle = 'rgba(150, 92, 84, 0.2)';
  ctx.beginPath();
  ctx.moveTo(-22, -82);
  ctx.quadraticCurveTo(0, -74, 22, -82);
  ctx.lineTo(22, -97);
  ctx.lineTo(-22, -97);
  ctx.closePath();
  ctx.fill();

  const grad = ctx.createLinearGradient(0, -118, 0, -61);
  grad.addColorStop(0, p.midLight);
  grad.addColorStop(0.5, p.base);
  grad.addColorStop(1, p.dark);

  // Full smooth anime dome + long bold inward-curving cheek locks (y = -61)
  drawLock(ctx, grad, 1.95, () => {
    ctx.beginPath();
    ctx.moveTo(-23, -61);
    ctx.bezierCurveTo(-30, -76, -31, -114, 0, -116);
    ctx.bezierCurveTo(31, -114, 30, -76, 23, -61);
    // Right cheek lock tapering smoothly up while leaving right ear peeking behind
    ctx.quadraticCurveTo(20, -71, 21, -87);
    // Bold asymmetrical spiky-smooth anime bangs across forehead
    ctx.quadraticCurveTo(16, -90, 12, -82);
    ctx.quadraticCurveTo(6, -84, 4, -89);
    ctx.quadraticCurveTo(0, -74, -6, -88);
    ctx.quadraticCurveTo(-11, -81, -15, -80);
    ctx.quadraticCurveTo(-17, -86, -21, -88);
    ctx.quadraticCurveTo(-20, -71, -23, -61);
    ctx.closePath();
  });

  // Bold central-left dipping V-bang highlight accent
  drawLock(ctx, p.midLight, 1.35, () => {
    ctx.beginPath();
    ctx.moveTo(-7, -97);
    ctx.quadraticCurveTo(-3, -84, 1, -74);
    ctx.quadraticCurveTo(3, -85, 5, -97);
    ctx.closePath();
  });

  // Sweeping side strand grooves
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(-19, -104);
  ctx.quadraticCurveTo(-25, -86, -22, -68);
  ctx.moveTo(19, -104);
  ctx.quadraticCurveTo(25, -86, 22, -68);
  ctx.stroke();

  // Bold Photo 3 anime highlight pills + twin dots
  drawGlossSpots(ctx, p.shine, [
    { x: -12, y: -102, rx: 6.2, ry: 2.5, rot: -0.34 },
    { x: 9, y: -102, rx: 5.2, ry: 2.2, rot: 0.32 },
    { x: 17, y: -98, rx: 1.8, ry: 1.6, rot: 0 },
    { x: -21, y: -96, rx: 1.4, ry: 1.4, rot: 0 },
  ]);
}

// ============================================================================
// Photo 4: Fluffy Ahoge — big hooked ahoge, 2-tier wolf wings & curly volume
// ============================================================================

function drawFluffyAhogeBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  const grad = ctx.createLinearGradient(0, -116, 0, -30);
  grad.addColorStop(0, p.midLight);
  grad.addColorStop(0.45, p.base);
  grad.addColorStop(0.85, p.dark);
  grad.addColorStop(1, p.deepShadow);

  // Ultra-wide fluffy layered wolf-cut (±43px) with 2 stacked side wings + plump curly lower locks
  drawLock(ctx, grad, 2.2, () => {
    ctx.beginPath();
    ctx.moveTo(-29, -89);
    // Left upper wolf wing
    ctx.quadraticCurveTo(-36, -84, -43, -81);
    ctx.quadraticCurveTo(-36, -75, -34, -71);
    // Left lower wider wing
    ctx.quadraticCurveTo(-39, -66, -42, -61);
    ctx.quadraticCurveTo(-36, -57, -34, -52);
    // 3 plump curly scalloped bottom lobes on left -> center -> right
    ctx.bezierCurveTo(-40, -44, -36, -32, -26, -34);
    ctx.quadraticCurveTo(-21, -29, -15, -35);
    ctx.quadraticCurveTo(0, -29, 15, -35);
    ctx.quadraticCurveTo(21, -29, 26, -34);
    ctx.bezierCurveTo(36, -32, 40, -44, 34, -52);
    // Right lower wing
    ctx.quadraticCurveTo(36, -57, 42, -61);
    ctx.quadraticCurveTo(39, -66, 34, -71);
    // Right upper wing
    ctx.quadraticCurveTo(36, -75, 43, -81);
    ctx.quadraticCurveTo(36, -84, 29, -89);
    ctx.bezierCurveTo(28, -112, 15, -119, 0, -119);
    ctx.bezierCurveTo(-15, -119, -28, -112, -29, -89);
    ctx.closePath();
  });

  // Plump curl crease arcs inside lower mane
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-28, -68);
  ctx.bezierCurveTo(-34, -54, -32, -43, -25, -37);
  ctx.moveTo(28, -68);
  ctx.bezierCurveTo(34, -54, 32, -43, 25, -37);
  ctx.stroke();
}

function drawFluffyAhogeFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Big plump hooked top-center AHOGE arching up to y = -136! (Photo 4 signature!)
  drawLock(ctx, p.midLight, 2.15, () => {
    ctx.beginPath();
    ctx.moveTo(-3, -113);
    ctx.bezierCurveTo(-12, -130, 8, -142, 18, -126);
    ctx.quadraticCurveTo(17, -121, 13, -122);
    ctx.bezierCurveTo(10, -132, 1, -128, 4.5, -113);
    ctx.closePath();
  });
  // Ahoge glossy highlight stripe
  ctx.strokeStyle = p.shine;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(1, -126);
  ctx.quadraticCurveTo(7, -132, 12, -127);
  ctx.stroke();

  // Forehead cast shadow under plump parted bangs
  ctx.fillStyle = 'rgba(150, 92, 84, 0.19)';
  ctx.beginPath();
  ctx.moveTo(-22, -84);
  ctx.quadraticCurveTo(0, -76, 22, -84);
  ctx.lineTo(22, -97);
  ctx.lineTo(-22, -97);
  ctx.closePath();
  ctx.fill();

  const domeGrad = ctx.createLinearGradient(0, -118, 0, -63);
  domeGrad.addColorStop(0, p.midLight);
  domeGrad.addColorStop(0.5, p.base);
  domeGrad.addColorStop(1, p.dark);

  // Fluffy dome with flared cheek wings & soft inward cheek locks (y = -63)
  drawLock(ctx, domeGrad, 2.1, () => {
    ctx.beginPath();
    ctx.moveTo(-23, -63);
    ctx.quadraticCurveTo(-32, -70, -32, -80);
    ctx.lineTo(-40, -84);
    ctx.quadraticCurveTo(-31, -92, -30, -101);
    ctx.bezierCurveTo(-28, -114, -14, -117, 0, -116);
    ctx.bezierCurveTo(14, -117, 28, -114, 30, -101);
    ctx.quadraticCurveTo(31, -92, 40, -84);
    ctx.lineTo(32, -80);
    ctx.quadraticCurveTo(32, -70, 23, -63);
    // Inward-curving soft cheek locks
    ctx.quadraticCurveTo(20, -73, 21, -84);
    ctx.quadraticCurveTo(14, -81, 10, -88);
    // 3 plump parted bangs (center teardrop dipping right between eyes!)
    ctx.quadraticCurveTo(8, -79, 5, -77);
    ctx.quadraticCurveTo(2, -83, 0, -90);
    ctx.quadraticCurveTo(-2, -83, -5, -77);
    ctx.quadraticCurveTo(-8, -79, -10, -88);
    ctx.quadraticCurveTo(-14, -81, -21, -84);
    ctx.quadraticCurveTo(-20, -73, -23, -63);
    ctx.closePath();
  });

  // Soft center teardrop bang in foreground
  drawLock(ctx, p.midLight, 1.45, () => {
    ctx.beginPath();
    ctx.moveTo(-4, -99);
    ctx.quadraticCurveTo(-5, -86, 0, -77);
    ctx.quadraticCurveTo(5, -86, 4, -99);
    ctx.closePath();
  });

  // Layered hair part depth lines
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-3, -113);
  ctx.quadraticCurveTo(-11, -102, -12, -87);
  ctx.moveTo(3, -113);
  ctx.quadraticCurveTo(11, -102, 12, -87);
  ctx.stroke();

  // Warm oval + twin dots + vertical center-bang shine drop (Photo 4 charm!)
  drawGlossSpots(ctx, p.shine, [
    { x: -18, y: -99, rx: 4.8, ry: 2.9, rot: -0.45 },
    { x: -10, y: -103, rx: 1.6, ry: 1.6, rot: 0 },
    { x: 18, y: -99, rx: 4.8, ry: 2.9, rot: 0.45 },
    { x: 10, y: -103, rx: 1.6, ry: 1.6, rot: 0 },
    { x: 0, y: -91, rx: 1.2, ry: 2.8, rot: 0 },
  ]);
}

// ============================================================================
// Public Entry Points
// ============================================================================

export function drawFemaleBackHair(
  ctx: CanvasRenderingContext2D,
  rawStyle: string,
  color: string,
): void {
  const style = normalizeFemaleHairStyle(rawStyle);
  const p = getHairPalette(color);

  switch (style) {
    case 'bob':
      drawSleekBobBack(ctx, p);
      break;
    case 'ponytail':
      drawHighPonytailBack(ctx, p);
      break;
    case 'fluffy-wave':
      drawFluffyAhogeBack(ctx, p);
      break;
    case 'long':
    default:
      drawLongWaveBack(ctx, p);
      break;
  }
}

export function drawFemaleFrontHair(
  ctx: CanvasRenderingContext2D,
  rawStyle: string,
  color: string,
): void {
  const style = normalizeFemaleHairStyle(rawStyle);
  const p = getHairPalette(color);

  switch (style) {
    case 'bob':
      drawSleekBobFront(ctx, p);
      break;
    case 'ponytail':
      drawHighPonytailFront(ctx, p);
      break;
    case 'fluffy-wave':
      drawFluffyAhogeFront(ctx, p);
      break;
    case 'long':
    default:
      drawLongWaveFront(ctx, p);
      break;
  }
}
