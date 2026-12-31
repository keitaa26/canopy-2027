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

/** Soft glossy oval + tiny dot anime highlights seen across all 4 reference photos. */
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
// Photo 1: Long Wave — center-parted flowing waves past shoulders + ear peek
// ============================================================================

function drawLongWaveBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  const grad = ctx.createLinearGradient(0, -116, 0, -28);
  grad.addColorStop(0, p.base);
  grad.addColorStop(0.55, p.dark);
  grad.addColorStop(1, p.deepShadow);

  drawLock(ctx, grad, 1.9, () => {
    ctx.beginPath();
    ctx.moveTo(-29, -90);
    ctx.bezierCurveTo(-36, -70, -34, -50, -39, -36);
    // Flowing wavy bottom hem curving softly outward at tips
    ctx.quadraticCurveTo(-36, -28, -28, -32);
    ctx.quadraticCurveTo(-24, -26, -15, -31);
    ctx.quadraticCurveTo(0, -25, 15, -31);
    ctx.quadraticCurveTo(24, -26, 28, -32);
    ctx.quadraticCurveTo(36, -28, 39, -36);
    ctx.bezierCurveTo(34, -50, 36, -70, 29, -90);
    ctx.arc(0, -90, 29.5, 0, Math.PI, true);
    ctx.closePath();
  });

  // Subtle flowing lower wave grooves
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(-28, -68);
  ctx.bezierCurveTo(-32, -54, -29, -42, -31, -33);
  ctx.moveTo(28, -68);
  ctx.bezierCurveTo(32, -54, 29, -42, 31, -33);
  ctx.stroke();

  // Lower glossy strand dots
  drawGlossSpots(ctx, p.shine, [
    { x: -30, y: -44, rx: 1.5, ry: 3.1, rot: 0.15 },
    { x: 30, y: -48, rx: 1.5, ry: 2.9, rot: -0.15 },
  ]);
}

function drawLongWaveFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Soft warm forehead hairline shadow
  ctx.fillStyle = 'rgba(150, 92, 84, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, -97, 17, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  const domeGrad = ctx.createLinearGradient(0, -118, 0, -40);
  domeGrad.addColorStop(0, p.midLight);
  domeGrad.addColorStop(0.35, p.base);
  domeGrad.addColorStop(1, p.dark);

  // Left flowing center-parted curtain draping softly past cheek/shoulder
  drawLock(ctx, domeGrad, 1.85, () => {
    ctx.beginPath();
    ctx.moveTo(1, -114);
    ctx.bezierCurveTo(-18, -120, -32, -108, -32, -88);
    ctx.bezierCurveTo(-32, -68, -34, -52, -26, -34);
    ctx.quadraticCurveTo(-22, -39, -20, -52);
    ctx.bezierCurveTo(-22, -70, -24, -84, -18, -94);
    ctx.quadraticCurveTo(-10, -101, 0, -99);
    ctx.quadraticCurveTo(-1, -106, 1, -114);
    ctx.closePath();
  });

  // Right sweeping side tucking neatly behind the cute peeking ear
  drawLock(ctx, domeGrad, 1.85, () => {
    ctx.beginPath();
    ctx.moveTo(0, -114);
    ctx.bezierCurveTo(18, -120, 32, -108, 32, -86);
    ctx.bezierCurveTo(32, -66, 33, -52, 26, -35);
    ctx.quadraticCurveTo(22, -40, 21, -54);
    ctx.bezierCurveTo(23, -64, 24, -71, 21, -76);
    ctx.quadraticCurveTo(22, -86, 17, -94);
    ctx.quadraticCurveTo(9, -101, 0, -99);
    ctx.closePath();
  });

  // Center part line + subtle wave depth strokes
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(0, -114);
  ctx.quadraticCurveTo(-1, -106, 0, -99);
  ctx.moveTo(-20, -104);
  ctx.bezierCurveTo(-29, -89, -28, -66, -24, -44);
  ctx.moveTo(19, -104);
  ctx.bezierCurveTo(27, -91, 27, -69, 25, -45);
  ctx.stroke();

  // Signature oval + dot glossy highlights on crown & side waves
  drawGlossSpots(ctx, p.shine, [
    { x: -16, y: -102, rx: 5.2, ry: 2.3, rot: -0.68 },
    { x: -23, y: -93, rx: 1.8, ry: 1.6, rot: 0 },
    { x: 15, y: -103, rx: 4.5, ry: 2.1, rot: 0.65 },
    { x: 22, y: -95, rx: 1.7, ry: 1.5, rot: 0 },
  ]);
}

// ============================================================================
// Photo 2: Sleek Bob — diagonal side-parted rounded chin/shoulder bob
// ============================================================================

function drawSleekBobBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  const grad = ctx.createLinearGradient(0, -116, 0, -48);
  grad.addColorStop(0, p.base);
  grad.addColorStop(0.6, p.dark);
  grad.addColorStop(1, p.deepShadow);

  drawLock(ctx, grad, 1.9, () => {
    ctx.beginPath();
    ctx.moveTo(-30, -90);
    ctx.bezierCurveTo(-36, -72, -36, -54, -29, -46);
    // Feathered inward-curling bob bottom edge
    ctx.quadraticCurveTo(-24, -50, -21, -45);
    ctx.quadraticCurveTo(-11, -50, 0, -47);
    ctx.quadraticCurveTo(11, -50, 21, -45);
    ctx.quadraticCurveTo(24, -50, 29, -46);
    ctx.bezierCurveTo(36, -54, 36, -72, 30, -90);
    ctx.arc(0, -90, 30, 0, Math.PI, true);
    ctx.closePath();
  });

  // Subtle vertical feathered lock separations along bob ends
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(-26, -66);
  ctx.quadraticCurveTo(-28, -56, -24, -49);
  ctx.moveTo(26, -66);
  ctx.quadraticCurveTo(28, -56, 24, -49);
  ctx.stroke();
}

function drawSleekBobFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Subtle diagonal forehead shadow under side-swept bob bang
  ctx.fillStyle = 'rgba(150, 92, 84, 0.16)';
  ctx.beginPath();
  ctx.moveTo(-22, -88);
  ctx.quadraticCurveTo(-6, -96, 4, -102);
  ctx.lineTo(18, -90);
  ctx.lineTo(4, -108);
  ctx.lineTo(-22, -96);
  ctx.closePath();
  ctx.fill();

  const grad = ctx.createLinearGradient(0, -118, 0, -48);
  grad.addColorStop(0, p.midLight);
  grad.addColorStop(0.42, p.base);
  grad.addColorStop(1, p.dark);

  // Full glossy left diagonal sweep curving nicely down to chin/shoulder
  drawLock(ctx, grad, 1.85, () => {
    ctx.beginPath();
    ctx.moveTo(4, -114);
    ctx.bezierCurveTo(-18, -119, -35, -105, -34, -82);
    ctx.bezierCurveTo(-34, -64, -31, -50, -24, -47);
    ctx.quadraticCurveTo(-20, -56, -21, -72);
    ctx.quadraticCurveTo(-21, -86, -15, -91);
    ctx.bezierCurveTo(-6, -96, 2, -103, 4, -114);
    ctx.closePath();
  });

  // Sleek right bob lobe tucking behind the peeking right ear
  drawLock(ctx, grad, 1.85, () => {
    ctx.beginPath();
    ctx.moveTo(3, -114);
    ctx.bezierCurveTo(21, -118, 35, -104, 34, -82);
    ctx.bezierCurveTo(34, -64, 31, -50, 24, -47);
    ctx.quadraticCurveTo(20, -56, 21, -71);
    ctx.quadraticCurveTo(23, -84, 17, -91);
    ctx.quadraticCurveTo(10, -96, 3, -106);
    ctx.closePath();
  });

  // Crisp glossy parting stroke + fine hair lines
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(3, -113);
  ctx.quadraticCurveTo(-1, -103, -11, -93);
  ctx.moveTo(-18, -105);
  ctx.bezierCurveTo(-29, -90, -29, -68, -24, -52);
  ctx.moveTo(19, -105);
  ctx.bezierCurveTo(29, -90, 29, -68, 24, -52);
  ctx.stroke();

  // Signature sleek oval + tiny dot highlights (Photo 2 charm!)
  drawGlossSpots(ctx, p.shine, [
    { x: -16, y: -102, rx: 4.5, ry: 2.3, rot: -0.62 },
    { x: -23, y: -95, rx: 1.5, ry: 1.5, rot: 0 },
    { x: 16, y: -102, rx: 4.4, ry: 2.2, rot: 0.58 },
    { x: 22, y: -96, rx: 1.5, ry: 1.5, rot: 0 },
  ]);
}

// ============================================================================
// Photo 3: High Ponytail — high bouncy tied tail + full anime layered bangs
// ============================================================================

function drawHighPonytailBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  const tailGrad = ctx.createLinearGradient(18, -124, 38, -50);
  tailGrad.addColorStop(0, p.midLight);
  tailGrad.addColorStop(0.4, p.base);
  tailGrad.addColorStop(1, p.dark);

  // Bouncy high arching ponytail cascading behind right shoulder
  drawLock(ctx, tailGrad, 1.9, () => {
    ctx.beginPath();
    ctx.moveTo(16, -106);
    ctx.bezierCurveTo(28, -128, 44, -116, 42, -88);
    ctx.bezierCurveTo(41, -72, 38, -60, 32, -50);
    // Feathered curved tips at tail bottom
    ctx.quadraticCurveTo(30, -58, 26, -54);
    ctx.quadraticCurveTo(25, -62, 21, -58);
    ctx.bezierCurveTo(22, -74, 24, -90, 15, -101);
    ctx.closePath();
  });

  // Subtle hair-tie elastic band
  ctx.fillStyle = p.deepShadow;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(19, -104, 4.5, 6.2, -0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Internal tail strand lines + highlight dot
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(24, -110);
  ctx.bezierCurveTo(35, -102, 36, -78, 30, -58);
  ctx.moveTo(22, -102);
  ctx.bezierCurveTo(29, -90, 30, -74, 25, -60);
  ctx.stroke();
  drawGlossSpots(ctx, p.shine, [{ x: 30, y: -110, rx: 3.8, ry: 2.0, rot: 0.45 }]);

  // Sleek rounded back crown
  ctx.fillStyle = p.dark;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.85;
  ctx.beginPath();
  ctx.ellipse(0, -90, 27.5, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawHighPonytailFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Forehead cast shadow under full layered bangs
  ctx.fillStyle = 'rgba(150, 92, 84, 0.2)';
  ctx.beginPath();
  ctx.moveTo(-22, -83);
  ctx.quadraticCurveTo(0, -76, 22, -83);
  ctx.lineTo(22, -96);
  ctx.lineTo(-22, -96);
  ctx.closePath();
  ctx.fill();

  const grad = ctx.createLinearGradient(0, -117, 0, -76);
  grad.addColorStop(0, p.midLight);
  grad.addColorStop(0.55, p.base);
  grad.addColorStop(1, p.dark);

  // Full rounded dome + slender inward-curving cheek locks framing face
  drawLock(ctx, grad, 1.85, () => {
    ctx.beginPath();
    ctx.moveTo(-25, -68);
    ctx.bezierCurveTo(-30, -84, -30, -114, 0, -115);
    ctx.bezierCurveTo(30, -114, 30, -84, 25, -68);
    // Right cheek-framing lock tapering neatly toward chin while ear peeks
    ctx.quadraticCurveTo(21, -76, 21, -88);
    ctx.quadraticCurveTo(17, -92, 13, -84);
    ctx.quadraticCurveTo(8, -81, 5, -88);
    ctx.quadraticCurveTo(1, -78, -4, -88);
    ctx.quadraticCurveTo(-9, -81, -13, -88);
    ctx.quadraticCurveTo(-18, -80, -21, -88);
    ctx.quadraticCurveTo(-21, -75, -25, -68);
    ctx.closePath();
  });

  // Crisp foreground tapered bang locks
  const bangs: ReadonlyArray<{ x: number; tipX: number; tipY: number; w: number }> = [
    { x: -13, tipX: -14, tipY: -79, w: 6.4 },
    { x: -4.5, tipX: -3.5, tipY: -77, w: 6.8 },
    { x: 4.5, tipX: 4, tipY: -77.5, w: 6.6 },
    { x: 13.5, tipX: 15, tipY: -80, w: 6.2 },
  ];
  for (const b of bangs) {
    drawLock(ctx, grad, 1.15, () => {
      ctx.beginPath();
      ctx.moveTo(b.x - b.w * 0.5, -97);
      ctx.quadraticCurveTo(b.x - b.w * 0.35, -85, b.tipX, b.tipY);
      ctx.quadraticCurveTo(b.x + b.w * 0.4, -85, b.x + b.w * 0.5, -97);
      ctx.closePath();
    });
  }

  // Glossy anime shine patches across upper crown (Photo 3 charm!)
  drawGlossSpots(ctx, p.shine, [
    { x: -11, y: -102, rx: 5.5, ry: 2.3, rot: -0.35 },
    { x: 9, y: -102, rx: 4.8, ry: 2.1, rot: 0.32 },
    { x: 17, y: -99, rx: 1.7, ry: 1.5, rot: 0 },
  ]);
}

// ============================================================================
// Photo 4: Fluffy Ahoge — bouncy curled top ahoge, wolf wings & wavy volume
// ============================================================================

function drawFluffyAhogeBack(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  const grad = ctx.createLinearGradient(0, -114, 0, -34);
  grad.addColorStop(0, p.base);
  grad.addColorStop(0.6, p.dark);
  grad.addColorStop(1, p.deepShadow);

  drawLock(ctx, grad, 2.0, () => {
    ctx.beginPath();
    ctx.moveTo(-29, -86);
    // Left flared wolf-cut wing & wavy lower cloud curls
    ctx.bezierCurveTo(-36, -80, -40, -76, -42, -74);
    ctx.quadraticCurveTo(-35, -70, -33, -64);
    ctx.bezierCurveTo(-39, -56, -38, -42, -29, -36);
    ctx.quadraticCurveTo(-24, -31, -18, -36);
    ctx.quadraticCurveTo(-11, -30, 0, -35);
    ctx.quadraticCurveTo(11, -30, 18, -36);
    ctx.quadraticCurveTo(24, -31, 29, -36);
    ctx.bezierCurveTo(38, -42, 39, -56, 33, -64);
    ctx.quadraticCurveTo(35, -70, 42, -74);
    ctx.bezierCurveTo(40, -76, 36, -80, 29, -86);
    ctx.arc(0, -90, 29, 0, Math.PI, true);
    ctx.closePath();
  });

  // Internal wavy curl depth arcs
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(-28, -68);
  ctx.quadraticCurveTo(-33, -55, -26, -43);
  ctx.moveTo(28, -68);
  ctx.quadraticCurveTo(33, -55, 26, -43);
  ctx.stroke();
}

function drawFluffyAhogeFront(ctx: CanvasRenderingContext2D, p: HairPalette): void {
  // Iconic big bouncy curled top AHOGE antenna! (Photo 4 signature!)
  drawLock(ctx, p.midLight, 1.9, () => {
    ctx.beginPath();
    ctx.moveTo(-2, -112);
    ctx.bezierCurveTo(-10, -128, 12, -138, 16, -123);
    ctx.bezierCurveTo(10, -129, 1, -125, 4, -112);
    ctx.closePath();
  });

  // Soft forehead cast shadow underneath parted fluffy bangs
  ctx.fillStyle = 'rgba(150, 92, 84, 0.18)';
  ctx.beginPath();
  ctx.moveTo(-22, -85);
  ctx.quadraticCurveTo(0, -77, 22, -85);
  ctx.lineTo(22, -97);
  ctx.lineTo(-22, -97);
  ctx.closePath();
  ctx.fill();

  const domeGrad = ctx.createLinearGradient(0, -118, 0, -64);
  domeGrad.addColorStop(0, p.midLight);
  domeGrad.addColorStop(0.55, p.base);
  domeGrad.addColorStop(1, p.dark);

  // Fluffy layered dome with twin wolf-cut flared cheek wings & soft parted bangs
  drawLock(ctx, domeGrad, 1.9, () => {
    ctx.beginPath();
    ctx.moveTo(-24, -64);
    ctx.quadraticCurveTo(-33, -72, -32, -82);
    // Left flared wolf wing tip
    ctx.lineTo(-39, -86);
    ctx.quadraticCurveTo(-31, -93, -30, -100);
    ctx.bezierCurveTo(-28, -114, -14, -116, 0, -115);
    ctx.bezierCurveTo(14, -116, 28, -114, 30, -100);
    // Right flared wolf wing tip
    ctx.quadraticCurveTo(31, -93, 39, -86);
    ctx.lineTo(32, -82);
    ctx.quadraticCurveTo(33, -72, 24, -64);
    // Inward-curling cheek-hugging side locks
    ctx.quadraticCurveTo(21, -74, 21, -84);
    ctx.quadraticCurveTo(15, -80, 10, -87);
    ctx.lineTo(6, -80);
    ctx.quadraticCurveTo(2, -84, 0, -92);
    // Cute center bang dipping softly between eyes
    ctx.lineTo(-2, -79);
    ctx.quadraticCurveTo(-7, -85, -10, -87);
    ctx.quadraticCurveTo(-15, -80, -21, -84);
    ctx.quadraticCurveTo(-21, -74, -24, -64);
    ctx.closePath();
  });

  // Layered hair parting strokes
  ctx.strokeStyle = p.deepShadow;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(-2, -112);
  ctx.quadraticCurveTo(-9, -102, -10, -88);
  ctx.moveTo(2, -112);
  ctx.quadraticCurveTo(9, -102, 10, -88);
  ctx.stroke();

  // Warm soft oval + dot glossy highlights (Photo 4 charm!)
  drawGlossSpots(ctx, p.shine, [
    { x: -17, y: -99, rx: 4.5, ry: 2.8, rot: -0.45 },
    { x: -10, y: -103, rx: 1.5, ry: 1.5, rot: 0 },
    { x: 17, y: -99, rx: 4.5, ry: 2.8, rot: 0.45 },
    { x: 10, y: -103, rx: 1.5, ry: 1.5, rot: 0 },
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
