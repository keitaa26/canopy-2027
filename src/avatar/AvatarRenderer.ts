import type { LightSource, RGB } from '../types/fireworks';
import type { AvatarProfile, FloatingEmote, Participant } from '../types/nobar';
import { clamp } from '../utils/math';
import { EYE_COLORS, getOutfitById, type OutfitOption } from './AvatarCatalog';

export interface ChibiDrawState {
  isMoving: boolean;
  facing: -1 | 1;
  cheering: boolean;
  waving: boolean;
  lookUpAmount: number; // 0..1
  isPreview?: boolean;
}

const INK = '#261d22';

/**
 * Shared meadow hilltop ground curve so chibi viewers stand grounded
 * cohesively along CanopyRenderer's bottom lookout hill silhouette.
 */
export function getMeadowGroundY(x: number, width: number, height: number): number {
  const isTight = width < 768 || height > width;
  const t = clamp(x / Math.max(1, width), 0, 1);
  const edgeDist = Math.abs(t - 0.5) * 2;
  const centerHeight = isTight ? 0.088 : 0.118;
  const cornerRise = isTight ? 0.045 : 0.068;
  const hillArch = Math.sin(t * Math.PI) * (isTight ? 0.012 : 0.018);
  const heightFromBottom = centerHeight + Math.pow(edgeDist, 2.0) * cornerRise + hillArch;
  return height * (1 - clamp(heightFromBottom, 0.075, 0.22));
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function shadeHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = Math.max(0, Math.min(255, Math.round(((num >> 16) & 255) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(((num >> 8) & 255) * factor)));
  const b = Math.max(0, Math.min(255, Math.round((num & 255) * factor)));
  return `rgb(${r},${g},${b})`;
}

/** Draw chunky Korean/anime sticker sneaker matching Ref 1 & Ref 3. */
function drawChunkySneaker(
  ctx: CanvasRenderingContext2D,
  cx: number,
  bottomY: number,
  upperColor: string,
  trimColor: string,
): void {
  // Upper shoe body
  ctx.fillStyle = upperColor;
  ctx.beginPath();
  ctx.moveTo(cx - 8, bottomY - 4);
  ctx.quadraticCurveTo(cx - 8.5, bottomY - 10, cx - 2, bottomY - 10.5);
  ctx.quadraticCurveTo(cx + 6, bottomY - 10.5, cx + 8.5, bottomY - 5);
  ctx.lineTo(cx + 8.5, bottomY - 3.5);
  ctx.lineTo(cx - 8, bottomY - 3.5);
  ctx.closePath();
  ctx.fill();

  // Toe cap accent
  ctx.fillStyle = trimColor;
  ctx.beginPath();
  ctx.ellipse(cx + 3.2, bottomY - 6.2, 4.2, 2.3, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Thick chunky midsole
  ctx.fillStyle = '#f6f5f0';
  drawRoundedRect(ctx, cx - 8.6, bottomY - 4.2, 17.6, 4.4, 2.2);
  ctx.fill();

  // Crisp espresso ink outlines
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.65;
  ctx.beginPath();
  ctx.moveTo(cx - 8, bottomY - 4);
  ctx.quadraticCurveTo(cx - 8.5, bottomY - 10, cx - 2, bottomY - 10.5);
  ctx.quadraticCurveTo(cx + 6, bottomY - 10.5, cx + 8.5, bottomY - 5);
  ctx.lineTo(cx + 8.5, bottomY - 3.5);
  ctx.closePath();
  ctx.stroke();

  drawRoundedRect(ctx, cx - 8.6, bottomY - 4.2, 17.6, 4.4, 2.2);
  ctx.stroke();

  // Tiny shoelace strokes
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(cx - 2.5, bottomY - 8.6);
  ctx.lineTo(cx + 1.5, bottomY - 8.4);
  ctx.moveTo(cx - 1.5, bottomY - 6.8);
  ctx.lineTo(cx + 2.5, bottomY - 6.6);
  ctx.stroke();
}

/** Baggy anime streetwear trousers with soft ankle-bunching folds (Ref 1, 2, 3). */
function drawBaggyPants(
  ctx: CanvasRenderingContext2D,
  pantsColor: string,
  legSwing: number,
  hasCargo: boolean,
): void {
  const shadow = shadeHex(pantsColor, 0.78);
  const drawLeg = (sign: -1 | 1, swing: number) => {
    const lx = sign * 8.5;
    const topY = -33;
    const botY = -6 + swing * 0.28;

    ctx.fillStyle = pantsColor;
    ctx.beginPath();
    ctx.moveTo(lx - 8, topY);
    ctx.quadraticCurveTo(lx - 10.5, topY + 14, lx - 9.2, botY - 4);
    ctx.quadraticCurveTo(lx - 10.2, botY + 1, lx - 6, botY + 1.2);
    ctx.lineTo(lx + 6, botY + 1.2);
    ctx.quadraticCurveTo(lx + 10.2, botY + 1, lx + 9.2, botY - 4);
    ctx.quadraticCurveTo(lx + 10.5, topY + 14, lx + 8, topY);
    ctx.closePath();
    ctx.fill();

    // Inner-leg soft cel shadow
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.moveTo(lx - sign * 4.5, topY + 1);
    ctx.lineTo(lx - sign * 8, topY + 1);
    ctx.quadraticCurveTo(lx - sign * 9.5, topY + 14, lx - sign * 8.2, botY);
    ctx.lineTo(lx - sign * 4.2, botY);
    ctx.closePath();
    ctx.fill();

    // Cute fabric folds near ankles
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(lx - 6.5, botY - 5.5);
    ctx.quadraticCurveTo(lx - 1, botY - 3.5, lx + 4, botY - 5.2);
    ctx.moveTo(lx - 5, botY - 2.3);
    ctx.quadraticCurveTo(lx, botY - 1, lx + 5.5, botY - 2.6);
    ctx.stroke();

    // Optional streetwear cargo pocket (Ref 2 & Ref 3)
    if (hasCargo) {
      ctx.fillStyle = shadeHex(pantsColor, 1.08);
      drawRoundedRect(ctx, lx + sign * 3.5 - 3.5, topY + 10, 7, 8, 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(lx + sign * 3.5 - 3.5, topY + 12.6);
      ctx.lineTo(lx + sign * 3.5 + 3.5, topY + 12.6);
      ctx.stroke();
    }

    // Main outer espresso ink outline
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.85;
    ctx.beginPath();
    ctx.moveTo(lx - 8, topY);
    ctx.quadraticCurveTo(lx - 10.5, topY + 14, lx - 9.2, botY - 4);
    ctx.quadraticCurveTo(lx - 10.2, botY + 1, lx - 6, botY + 1.2);
    ctx.lineTo(lx + 6, botY + 1.2);
    ctx.quadraticCurveTo(lx + 10.2, botY + 1, lx + 9.2, botY - 4);
    ctx.quadraticCurveTo(lx + 10.5, topY + 14, lx + 8, topY);
    ctx.stroke();
  };

  drawLeg(-1, legSwing);
  drawLeg(1, -legSwing);

  // Hip bridge seam
  ctx.fillStyle = pantsColor;
  ctx.fillRect(-14.5, -35, 29, 6);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, -25);
  ctx.stroke();
}

function drawOutfitBody(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitOption,
  isFemale: boolean,
  skinTone: string,
): void {
  const top = -58;
  const h = 28;
  const topW = isFemale ? 14 : 16;
  const botW = outfit.style === 'coat' ? 21 : isFemale ? 16.5 : 18.5;

  // Base torso silhouette (relaxed boxy anime chibi hoodie/jacket feel)
  ctx.fillStyle = outfit.style === 'noir-gala' && isFemale ? skinTone : outfit.primary;
  ctx.beginPath();
  ctx.moveTo(-topW + 3, top);
  ctx.lineTo(topW - 3, top);
  ctx.quadraticCurveTo(topW + 2, top + 4, botW, top + h);
  ctx.quadraticCurveTo(0, top + h + 3.5, -botW, top + h);
  ctx.quadraticCurveTo(-topW - 2, top + 4, -topW + 3, top);
  ctx.closePath();
  ctx.fill();

  // Outfit-specific layered illustration details
  switch (outfit.style) {
    case 'cobalt-street': {
      if (!isFemale) {
        // Cream plaid shirt under open royal-cobalt zip jacket + dusty-blue striped tie
        ctx.fillStyle = outfit.secondary;
        ctx.fillRect(-6.5, top + 1, 13, h - 1);
        ctx.strokeStyle = 'rgba(130, 128, 120, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (let gx = -3.2; gx <= 3.2; gx += 3.2) {
          ctx.moveTo(gx, top + 1);
          ctx.lineTo(gx, top + h - 1);
        }
        for (let gy = top + 5; gy < top + h - 1; gy += 5) {
          ctx.moveTo(-6, gy);
          ctx.lineTo(6, gy);
        }
        ctx.stroke();

        // Ribbed jacket hem
        ctx.fillStyle = shadeHex(outfit.primary, 0.72);
        ctx.fillRect(-botW + 1, top + h - 4.5, botW - 7.5, 4.5);
        ctx.fillRect(6.5, top + h - 4.5, botW - 7.5, 4.5);

        // Collars + tie
        ctx.fillStyle = shadeHex(outfit.primary, 1.15);
        ctx.beginPath();
        ctx.moveTo(-6.5, top);
        ctx.lineTo(-14, top + 3);
        ctx.lineTo(-8, top + 9.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(6.5, top);
        ctx.lineTo(14, top + 3);
        ctx.lineTo(8, top + 9.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Striped tie
        ctx.fillStyle = outfit.accent;
        ctx.beginPath();
        ctx.moveTo(-2.5, top + 2);
        ctx.lineTo(2.5, top + 2);
        ctx.lineTo(3.8, top + 21);
        ctx.lineTo(0, top + 25.5);
        ctx.lineTo(-3.8, top + 21);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = outfit.trim;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-2.2, top + 8);
        ctx.lineTo(2.6, top + 10.5);
        ctx.moveTo(-2.8, top + 14);
        ctx.lineTo(3, top + 16.5);
        ctx.stroke();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.1;
        ctx.strokeRect(-2, top + 2, 4, 2.5);
      } else {
        // Female: Off-shoulder cobalt top + light-blue trim + choker tie
        ctx.fillStyle = skinTone;
        ctx.fillRect(-11, top, 22, 6);
        ctx.fillStyle = outfit.secondary;
        drawRoundedRect(ctx, -14, top + 4.5, 28, 3.2, 1.5);
        ctx.fill();
        ctx.fillStyle = '#163d78';
        ctx.fillRect(-6.5, top - 1, 13, 3.2);
        ctx.fillStyle = outfit.accent;
        ctx.beginPath();
        ctx.moveTo(-2, top + 2);
        ctx.lineTo(2, top + 2);
        ctx.lineTo(3, top + 19);
        ctx.lineTo(0, top + 23.5);
        ctx.lineTo(-3, top + 19);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = outfit.trim;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-2, top + 8);
        ctx.lineTo(2.2, top + 10.5);
        ctx.moveTo(-2.4, top + 14);
        ctx.lineTo(2.6, top + 16.5);
        ctx.stroke();
      }

      // Silver star chain + paisley bandana hanging over baggy jeans
      ctx.strokeStyle = '#dde6f5';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-12.5, top + h - 1);
      ctx.quadraticCurveTo(-7, top + h + 9.5, -3.5, top + h + 1);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-8.5, top + h + 7, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.fillStyle = '#132440';
      ctx.beginPath();
      ctx.moveTo(6.5, top + h - 1);
      ctx.lineTo(16, top + h - 1);
      ctx.lineTo(13.5, top + h + 11.5);
      ctx.lineTo(8, top + h + 6.5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      break;
    }

    case 'charcoal-denim': {
      if (!isFemale) {
        ctx.fillStyle = outfit.secondary;
        ctx.fillRect(-7, top + 1, 14, h - 1);
        ctx.strokeStyle = outfit.trim;
        ctx.lineWidth = 1;
        ctx.strokeRect(8.5, top + 10, 6, 6);
        ctx.fillStyle = outfit.accent;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.arc(-8.5, top + 11 + i * 6, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = '#dce4ef';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, top + 1, 4.5, 0.2, Math.PI - 0.2);
        ctx.stroke();
        ctx.fillStyle = '#e6ecf5';
        ctx.fillRect(-1.2, top + 5.5, 2.4, 3);
        // Wallet chain
        ctx.strokeStyle = '#d4dce8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(6.5, top + h - 1);
        ctx.quadraticCurveTo(11.5, top + h + 8.5, 16, top + h);
        ctx.stroke();
      } else {
        ctx.fillStyle = outfit.secondary;
        ctx.fillRect(-7, top + 1, 14, 17);
        ctx.fillStyle = skinTone;
        ctx.fillRect(-7, top + 18, 14, 4.5);
        ctx.fillStyle = outfit.pantsColor ?? '#22252b';
        ctx.fillRect(-botW + 1, top + 22.5, botW * 2 - 2, 6);
        ctx.fillStyle = outfit.accent;
        ctx.beginPath();
        ctx.arc(0, top + 25.2, 1.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#dce4ef';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(0, top + 1, 4.8, 0.2, Math.PI - 0.2);
        ctx.stroke();
      }
      // Collars
      ctx.fillStyle = outfit.trim;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 6.5, top);
        ctx.lineTo(s * 13.5, top + 3.2);
        ctx.lineTo(s * 8, top + 8.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'noir-gala': {
      if (!isFemale) {
        ctx.fillStyle = outfit.secondary;
        ctx.beginPath();
        ctx.moveTo(-6, top);
        ctx.lineTo(6, top);
        ctx.lineTo(4.5, top + h);
        ctx.lineTo(-4.5, top + h);
        ctx.closePath();
        ctx.fill();
        drawRoundedRect(ctx, -6.5, top - 3.5, 13, 6.5, 2.5);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.3;
        ctx.stroke();

        ctx.fillStyle = shadeHex(outfit.primary, 0.86);
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(s * 6, top);
          ctx.lineTo(s * 13.5, top + 4);
          ctx.lineTo(s * 5.5, top + 17);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = outfit.accent;
        ctx.fillRect(6.5, top + 11, 6, 2.3);
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(0, top + 20, 1.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#11131a';
        drawRoundedRect(ctx, -11, top + 10.5, 22, 9, 2.5);
        ctx.fill();
        ctx.fillStyle = 'rgba(20, 22, 30, 0.72)';
        ctx.beginPath();
        ctx.moveTo(-5.5, top - 2);
        ctx.lineTo(5.5, top - 2);
        ctx.lineTo(14.5, top + 23.5);
        ctx.lineTo(-14.5, top + 23.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#12141c';
        drawRoundedRect(ctx, -7, top - 3, 14, 5, 2.2);
        ctx.fill();
        ctx.fillStyle = outfit.pantsColor ?? '#14161d';
        ctx.fillRect(-botW + 1, top + 22, botW * 2 - 2, 7.5);
        ctx.fillStyle = outfit.accent;
        drawRoundedRect(ctx, -3.6, top + 22.8, 7.2, 3.8, 1);
        ctx.fill();
      }
      break;
    }

    case 'hoodie': {
      // Korean chibi zip-up hoodie matching Ref 1 & Ref 2 inner layer
      ctx.fillStyle = '#9aa0a8';
      ctx.beginPath();
      ctx.moveTo(-4.5, top);
      ctx.lineTo(4.5, top);
      ctx.lineTo(3.5, top + 8);
      ctx.lineTo(-3.5, top + 8);
      ctx.closePath();
      ctx.fill();

      // Hood rim around neck
      ctx.fillStyle = shadeHex(outfit.primary, 0.85);
      ctx.beginPath();
      ctx.ellipse(0, top + 2, 13.5, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Zipper & kangaroo pocket
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, top + 5);
      ctx.lineTo(0, top + h);
      ctx.stroke();

      ctx.fillStyle = shadeHex(outfit.primary, 0.82);
      drawRoundedRect(ctx, -11, top + 16.5, 22, 8.5, 3.5);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Drawstrings
      ctx.strokeStyle = outfit.trim;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4.2, top + 4);
      ctx.lineTo(-4.8, top + 13.5);
      ctx.moveTo(4.2, top + 4);
      ctx.lineTo(4.8, top + 13.5);
      ctx.stroke();
      break;
    }

    case 'varsity': {
      ctx.fillStyle = outfit.secondary;
      drawRoundedRect(ctx, -6, top + 1, 12, h - 1, 2);
      ctx.fill();
      ctx.fillStyle = outfit.trim;
      ctx.fillRect(-botW + 1, top + h - 4.5, botW * 2 - 2, 4.5);
      ctx.fillStyle = outfit.accent;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(0, top + 7 + i * 7, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'sweater': {
      ctx.fillStyle = outfit.secondary;
      ctx.fillRect(-botW + 2, top + 10, botW * 2 - 4, 6);
      ctx.fillStyle = outfit.accent;
      ctx.fillRect(-botW + 2, top + 16, botW * 2 - 4, 2.8);
      ctx.fillStyle = outfit.trim;
      drawRoundedRect(ctx, -8.5, top - 1, 17, 4.5, 2);
      ctx.fill();
      break;
    }

    case 'puffer': {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.25;
      for (let y = top + 7.5; y < top + h; y += 7) {
        ctx.beginPath();
        ctx.moveTo(-botW + 3, y);
        ctx.lineTo(botW - 3, y);
        ctx.stroke();
      }
      ctx.strokeStyle = outfit.accent;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, top + 1);
      ctx.lineTo(0, top + h);
      ctx.stroke();
      break;
    }

    case 'cardigan': {
      ctx.fillStyle = outfit.secondary;
      ctx.beginPath();
      ctx.moveTo(-6, top);
      ctx.lineTo(6, top);
      ctx.lineTo(0, top + 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, top + 12);
      ctx.lineTo(0, top + h);
      ctx.stroke();
      ctx.fillStyle = outfit.trim;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(3.5, top + 14 + i * 5.2, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'sailor': {
      ctx.fillStyle = outfit.secondary;
      ctx.beginPath();
      ctx.moveTo(-13, top);
      ctx.lineTo(13, top);
      ctx.lineTo(9.5, top + 9);
      ctx.lineTo(0, top + 14);
      ctx.lineTo(-9.5, top + 9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = outfit.accent;
      ctx.beginPath();
      ctx.moveTo(-5.5, top + 8);
      ctx.lineTo(0, top + 11.5);
      ctx.lineTo(5.5, top + 8);
      ctx.lineTo(4, top + 13.5);
      ctx.lineTo(0, top + 11.5);
      ctx.lineTo(-4, top + 13.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = outfit.trim;
      ctx.beginPath();
      ctx.arc(8.5, top + 20.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'coat': {
      // Trench/long coat style inspired by Ref 2!
      ctx.fillStyle = '#383b42';
      ctx.fillRect(-6, top + 1, 12, h - 1);
      ctx.fillStyle = outfit.secondary;
      drawRoundedRect(ctx, -botW + 1, top + 13.5, botW * 2 - 2, 4, 2);
      ctx.fill();
      ctx.fillStyle = outfit.accent;
      drawRoundedRect(ctx, -4, top + 13, 8, 5, 1.5);
      ctx.fill();
      ctx.fillStyle = outfit.trim;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 6, top);
        ctx.lineTo(s * 13, top + 4);
        ctx.lineTo(s * 6.5, top + 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      break;
    }
  }

  // Crisp anime espresso outline around torso
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(-topW + 3, top);
  ctx.lineTo(topW - 3, top);
  ctx.quadraticCurveTo(topW + 2, top + 4, botW, top + h);
  ctx.quadraticCurveTo(0, top + h + 3.5, -botW, top + h);
  ctx.quadraticCurveTo(-topW - 2, top + 4, -topW + 3, top);
  ctx.closePath();
  ctx.stroke();
}

function normalizeHairStyle(style: string): string {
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

function drawBackHair(
  ctx: CanvasRenderingContext2D,
  rawStyle: string,
  color: string,
): void {
  const style = normalizeHairStyle(rawStyle);
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.95;

  switch (style) {
    case 'long': {
      ctx.beginPath();
      ctx.moveTo(-29, -86);
      ctx.quadraticCurveTo(-36, -64, -30, -46);
      ctx.quadraticCurveTo(-24, -49, -22, -41);
      ctx.quadraticCurveTo(-11, -46, 0, -42);
      ctx.quadraticCurveTo(11, -46, 22, -41);
      ctx.quadraticCurveTo(24, -49, 30, -46);
      ctx.quadraticCurveTo(36, -64, 29, -86);
      ctx.arc(0, -88, 29, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'twintails': {
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(s * 32, -74, 10.5, 19, -s * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, -88, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'bob': {
      // Soft feathered shoulder-length anime bob matching Ref 3!
      ctx.beginPath();
      ctx.moveTo(-28, -90);
      ctx.quadraticCurveTo(-35, -72, -31, -55);
      ctx.quadraticCurveTo(-26, -59, -24, -52);
      ctx.lineTo(24, -52);
      ctx.quadraticCurveTo(26, -59, 31, -55);
      ctx.quadraticCurveTo(35, -72, 28, -90);
      ctx.arc(0, -88, 28.5, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'ponytail': {
      ctx.beginPath();
      ctx.ellipse(22, -76, 9.5, 18.5, -0.46, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -88, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'curly': {
      // Photo 1: Voluminous scalloped curly back dome + tiny dark curls peeking under both ears
      ctx.beginPath();
      ctx.arc(-20, -96, 13, 0, Math.PI * 2);
      ctx.arc(0, -104, 16, 0, Math.PI * 2);
      ctx.arc(20, -96, 13, 0, Math.PI * 2);
      ctx.arc(-27, -84, 10, 0, Math.PI * 2);
      ctx.arc(27, -84, 10, 0, Math.PI * 2);
      ctx.fill();
      // Tiny cute curls under ears
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(s * 21.5, -69.5, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.ellipse(0, -91, 29, 25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'comma': {
      // Photo 2: Full rounded Korean back silhouette with subtle nape wisps under ears
      ctx.beginPath();
      ctx.ellipse(0, -90, 29.5, 24.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 20, -76);
        ctx.lineTo(s * 23.5, -65.5);
        ctx.lineTo(s * 16.5, -69);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      break;
    }
    case 'undercut': {
      // Photo 3: Sleek tight tapered sides — no puffy hair peeking behind ears
      ctx.beginPath();
      ctx.ellipse(0, -92, 26.2, 22.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'fringe': {
      // Photo 4: Airy rounded textured crop silhouette slightly wider at temples
      ctx.beginPath();
      ctx.ellipse(0, -91, 28.8, 24.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    default: {
      ctx.beginPath();
      ctx.ellipse(0, -89, 28.5, 25.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
  }
}

function drawFrontHair(
  ctx: CanvasRenderingContext2D,
  rawStyle: string,
  color: string,
): void {
  const style = normalizeHairStyle(rawStyle);
  const shadow = shadeHex(color, 0.78);
  const lightTint = 'rgba(255, 255, 255, 0.34)';
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.85;

  switch (style) {
    case 'curly': {
      // Photo 1: Bouncy Curly Fluffy — scalloped cloud puffs, flicked side curls & S-curl bangs
      ctx.beginPath();
      ctx.moveTo(-26, -77);
      // Left flicked curls rising outward above ear
      ctx.quadraticCurveTo(-36, -79, -35, -87);
      ctx.quadraticCurveTo(-30, -85, -31, -93);
      ctx.quadraticCurveTo(-36, -98, -28, -104);
      ctx.quadraticCurveTo(-24, -114, -11, -114);
      // Fluffy top crown puffs
      ctx.quadraticCurveTo(-4, -123, 8, -117);
      ctx.quadraticCurveTo(21, -117, 26, -106);
      // Right flicked curls
      ctx.quadraticCurveTo(36, -100, 31, -92);
      ctx.quadraticCurveTo(36, -86, 33, -79);
      ctx.quadraticCurveTo(29, -81, 26, -76);
      // Right side curl tuck
      ctx.quadraticCurveTo(24, -84, 19, -85);
      // Soft S-curved curly bangs dipping over forehead
      ctx.quadraticCurveTo(17, -95, 10, -93);
      ctx.quadraticCurveTo(8, -81, -1, -83);
      ctx.quadraticCurveTo(-6, -85, -7, -91);
      ctx.quadraticCurveTo(-13, -95, -16, -87);
      ctx.quadraticCurveTo(-21, -89, -22, -79);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Internal swirling curl depth arcs
      ctx.strokeStyle = shadow;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(-14, -101, 7, Math.PI * 0.85, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(3, -105, 8.5, Math.PI * 0.65, Math.PI * 1.7);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(17, -99, 6.5, Math.PI * 0.9, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-2, -97);
      ctx.quadraticCurveTo(6, -90, 0, -83);
      ctx.moveTo(-18, -96);
      ctx.quadraticCurveTo(-10, -98, -10, -89);
      ctx.stroke();

      // Soft sheen dots along upper curl crown
      ctx.fillStyle = lightTint;
      ctx.beginPath();
      ctx.ellipse(-9, -108, 4.5, 2.2, -0.35, 0, Math.PI * 2);
      ctx.ellipse(9, -109, 4.8, 2.2, 0.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'comma': {
      // Photo 2: Korean Middle-Part Comma Hair — clean V-part & inward comma lock
      ctx.beginPath();
      ctx.moveTo(-27, -76);
      ctx.quadraticCurveTo(-35, -80, -34, -85);
      ctx.quadraticCurveTo(-31, -86, -29, -98);
      ctx.quadraticCurveTo(-25, -116, -3, -116);
      ctx.quadraticCurveTo(1, -114, 3, -116);
      ctx.quadraticCurveTo(25, -116, 29, -98);
      ctx.quadraticCurveTo(32, -88, 35, -86);
      ctx.quadraticCurveTo(30, -80, 27, -76);
      // Right sweeping side lock
      ctx.quadraticCurveTo(22, -81, 14, -84);
      ctx.quadraticCurveTo(8, -87, 5, -96);
      // Exposed forehead V-part apex
      ctx.quadraticCurveTo(2, -101, 0, -96);
      // Iconic inward-curving left comma lock
      ctx.quadraticCurveTo(-2, -85, -8, -82);
      ctx.quadraticCurveTo(-4, -87, -8, -93);
      ctx.quadraticCurveTo(-12, -87, -15, -81);
      ctx.quadraticCurveTo(-20, -82, -27, -76);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle Korean parted strand lines
      ctx.strokeStyle = shadow;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(-1, -114);
      ctx.quadraticCurveTo(-5, -104, -3, -95);
      ctx.moveTo(2, -114);
      ctx.quadraticCurveTo(10, -104, 15, -92);
      ctx.moveTo(-13, -112);
      ctx.quadraticCurveTo(-20, -102, -22, -87);
      ctx.stroke();

      // Soft glossy highlight arcs on both parted lobes
      ctx.strokeStyle = lightTint;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(-11, -99, 12, Math.PI * 1.18, Math.PI * 1.56);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(11, -99, 12, Math.PI * 1.46, Math.PI * 1.82);
      ctx.stroke();
      break;
    }

    case 'undercut': {
      // Photo 3: Clean side-swept pompadour Undercut with exposed forehead & tapered fade
      // Subtle fade shadow painted along left & right temples
      ctx.fillStyle = shadow;
      ctx.globalAlpha = 0.52;
      ctx.beginPath();
      ctx.moveTo(-25.5, -79);
      ctx.lineTo(-26, -92);
      ctx.lineTo(-21, -94);
      ctx.lineTo(-22.5, -79);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(25.5, -79);
      ctx.lineTo(26, -92);
      ctx.lineTo(21, -94);
      ctx.lineTo(22.5, -79);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      // Swept-up voluminous pompadour + sharp right side part
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-25.5, -83);
      ctx.quadraticCurveTo(-29.5, -97, -23, -107);
      ctx.lineTo(-27, -110);
      ctx.quadraticCurveTo(-18, -119, -5, -118);
      ctx.lineTo(-9, -121);
      ctx.quadraticCurveTo(6, -123, 18, -114);
      ctx.quadraticCurveTo(28, -108, 28, -94);
      ctx.quadraticCurveTo(29, -86, 25.5, -83);
      // Clean high exposed forehead hairline dipping slightly at side part
      ctx.quadraticCurveTo(21, -96, 15, -98);
      ctx.lineTo(13, -95);
      ctx.quadraticCurveTo(0, -103, -17, -96);
      ctx.quadraticCurveTo(-22, -93, -25.5, -83);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Layered brushed-back texture lines flowing diagonally toward the part
      ctx.strokeStyle = shadow;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-19, -102);
      ctx.quadraticCurveTo(-2, -112, 13, -103);
      ctx.moveTo(-15, -109);
      ctx.quadraticCurveTo(2, -117, 17, -109);
      ctx.moveTo(14, -99);
      ctx.quadraticCurveTo(20, -104, 24, -98);
      ctx.stroke();

      // Glossy top pompadour sheen
      ctx.strokeStyle = lightTint;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(-2, -100, 14.5, Math.PI * 1.22, Math.PI * 1.68);
      ctx.stroke();
      break;
    }

    case 'fringe': {
      // Photo 4: Airy Textured Fringe Crop with soft overlapping brow-length bangs & crown tufts
      ctx.beginPath();
      ctx.moveTo(-25.5, -77);
      // Left ear sideburn & soft flared tips
      ctx.lineTo(-27.5, -82);
      ctx.quadraticCurveTo(-33, -90, -29, -97);
      ctx.lineTo(-31.5, -102);
      ctx.quadraticCurveTo(-24, -112, -13, -113);
      // Cute crown cowlick tufts
      ctx.lineTo(-10, -119);
      ctx.quadraticCurveTo(-2, -116, 4, -117);
      ctx.lineTo(10, -119);
      ctx.quadraticCurveTo(18, -114, 24, -109);
      ctx.lineTo(31, -101);
      ctx.quadraticCurveTo(33, -92, 28, -84);
      ctx.lineTo(25.5, -77);
      // Right sideburn & textured overlapping fringe resting softly above eyebrows
      ctx.quadraticCurveTo(22, -83, 18, -85);
      ctx.lineTo(16, -80);
      ctx.quadraticCurveTo(11, -83, 7, -85);
      ctx.lineTo(4, -79);
      ctx.quadraticCurveTo(-1, -83, -5, -85);
      ctx.lineTo(-8, -79);
      ctx.quadraticCurveTo(-13, -82, -16, -86);
      ctx.lineTo(-19, -81);
      ctx.quadraticCurveTo(-22, -83, -25.5, -77);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Delicate overlapping fringe separation strokes
      ctx.strokeStyle = shadow;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-12, -102);
      ctx.quadraticCurveTo(-10, -93, -8, -85);
      ctx.moveTo(0, -105);
      ctx.quadraticCurveTo(2, -94, 4, -85);
      ctx.moveTo(12, -102);
      ctx.quadraticCurveTo(14, -93, 14, -86);
      ctx.stroke();

      // Playful glossy white anime highlight dots (Ref 4 signature charm!)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.arc(-13, -97, 2.0, 0, Math.PI * 2);
      ctx.arc(-6, -98, 1.3, 0, Math.PI * 2);
      ctx.arc(8, -98, 2.0, 0, Math.PI * 2);
      ctx.arc(15, -96, 1.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'long':
    case 'twintails':
    case 'bob':
    case 'ponytail': {
      // Soft rounded layered bangs + cheek-framing anime locks (Ref 3)
      ctx.beginPath();
      ctx.moveTo(-28, -78);
      ctx.quadraticCurveTo(-30, -112, 0, -114);
      ctx.quadraticCurveTo(30, -112, 28, -78);
      ctx.quadraticCurveTo(25, -62, 20, -59);
      ctx.quadraticCurveTo(23, -76, 18, -86);
      ctx.lineTo(12, -79);
      ctx.lineTo(8, -89);
      ctx.lineTo(1, -78);
      ctx.lineTo(-4, -88);
      ctx.lineTo(-11, -78);
      ctx.lineTo(-17, -87);
      ctx.quadraticCurveTo(-23, -76, -20, -59);
      ctx.quadraticCurveTo(-25, -62, -28, -78);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = lightTint;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, -90, 19, Math.PI * 1.24, Math.PI * 1.58);
      ctx.stroke();
      ctx.strokeStyle = shadow;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(-8, -104);
      ctx.quadraticCurveTo(-11, -93, -9, -85);
      ctx.moveTo(8, -104);
      ctx.quadraticCurveTo(11, -93, 9, -85);
      ctx.stroke();
      break;
    }

    default: {
      // Fallback wispy bangs
      ctx.beginPath();
      ctx.moveTo(-27, -79);
      ctx.quadraticCurveTo(-34, -95, -24, -106);
      ctx.quadraticCurveTo(-14, -116, 0, -115);
      ctx.quadraticCurveTo(16, -116, 25, -105);
      ctx.quadraticCurveTo(34, -94, 27, -79);
      ctx.lineTo(22, -85);
      ctx.lineTo(18, -76);
      ctx.lineTo(13, -84);
      ctx.lineTo(8, -74);
      ctx.lineTo(2, -84);
      ctx.lineTo(-3, -73);
      ctx.lineTo(-9, -84);
      ctx.lineTo(-15, -75);
      ctx.lineTo(-20, -85);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
  }
}

function drawAccessory(
  ctx: CanvasRenderingContext2D,
  accessoryId: string,
  timeSec: number,
): void {
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.85;

  switch (accessoryId) {
    case 'beanie-goggles': {
      ctx.fillStyle = '#203b66';
      ctx.beginPath();
      ctx.arc(0, -97, 26, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#182f54';
      drawRoundedRect(ctx, -27.5, -100, 55, 10, 4.5);
      ctx.fill();
      ctx.stroke();
      // Retro goggles on brim
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = '#d4dceb';
      ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, -16.5, -102, 14.5, 9, 4);
      ctx.fill();
      ctx.stroke();
      drawRoundedRect(ctx, 2, -102, 14.5, 9, 4);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-13, -99);
      ctx.lineTo(-7, -99);
      ctx.moveTo(5.5, -99);
      ctx.lineTo(11.5, -99);
      ctx.stroke();
      break;
    }
    case 'star-beanie': {
      ctx.fillStyle = '#233e69';
      ctx.beginPath();
      ctx.arc(0, -97, 26, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1b3154';
      drawRoundedRect(ctx, -27.5, -100, 55, 10, 4.5);
      ctx.fill();
      ctx.stroke();
      ctx.save();
      ctx.translate(-4, -108);
      ctx.fillStyle = '#9bb6db';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 7.8 : 3.4;
        const a = -Math.PI * 0.5 + (i / 10) * Math.PI * 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#d5cab8';
      ctx.fillRect(7, -98, 9, 4.5);
      break;
    }
    case 'gold-earrings': {
      for (const ex of [-27, 27]) {
        const sway = Math.sin(timeSec * 2.4 + ex) * 1.1;
        ctx.fillStyle = '#e8c166';
        ctx.beginPath();
        ctx.arc(ex + sway, -72, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.fillStyle = '#fff0b8';
        ctx.beginPath();
        ctx.arc(ex + sway, -72, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'beanie': {
      ctx.fillStyle = '#c84b5c';
      ctx.beginPath();
      ctx.arc(0, -97, 25.5, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f5e9d4';
      drawRoundedRect(ctx, -27, -100, 54, 9.5, 4.2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff5e4';
      ctx.beginPath();
      ctx.arc(0, -122, 6.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'headphones': {
      // Chunky cream padded headphones inspired directly by Ref 1!
      ctx.strokeStyle = '#efeae1';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.arc(0, -87, 30.5, Math.PI * 1.04, Math.PI * 1.96);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -87, 33.8, Math.PI * 1.04, Math.PI * 1.96);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -87, 27.2, Math.PI * 1.04, Math.PI * 1.96);
      ctx.stroke();

      // Big rounded cushion earcups
      for (const s of [-1, 1]) {
        ctx.fillStyle = '#d8d2c7';
        drawRoundedRect(ctx, s * 29 - 5.5, -88, 11, 22, 5.5);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.7;
        ctx.stroke();

        ctx.fillStyle = '#f5f1e9';
        drawRoundedRect(ctx, s * 32 - 4.5, -86, 9, 18, 4.5);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }
    case 'scarf': {
      ctx.fillStyle = '#d9534f';
      drawRoundedRect(ctx, -15, -60, 30, 9.5, 4.5);
      ctx.fill();
      ctx.stroke();
      const sway = Math.sin(timeSec * 3.1) * 2.5;
      ctx.beginPath();
      ctx.moveTo(5, -52);
      ctx.lineTo(13, -52);
      ctx.lineTo(15 + sway, -36);
      ctx.lineTo(7 + sway, -37);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff2d8';
      ctx.fillRect(6.5 + sway * 0.65, -42, 7, 2.2);
      break;
    }
    case 'cat-ears': {
      for (const s of [-1, 1]) {
        ctx.fillStyle = '#2a2b3d';
        ctx.beginPath();
        ctx.moveTo(s * 19, -104);
        ctx.lineTo(s * 24, -124);
        ctx.lineTo(s * 6, -112);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ff9bb3';
        ctx.beginPath();
        ctx.moveTo(s * 17, -107);
        ctx.lineTo(s * 20.5, -119);
        ctx.lineTo(s * 9.5, -111);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }
    case 'star-clip': {
      ctx.save();
      ctx.translate(18, -93);
      ctx.rotate(0.25 + Math.sin(timeSec * 2.2) * 0.06);
      ctx.fillStyle = '#ffe275';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 7.2 : 3.2;
        const a = -Math.PI * 0.5 + (i / 10) * Math.PI * 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      break;
    }
  }
}

/**
 * Draws a cute Korean/Anime Sticker Chibi avatar anchored at feet center (x, y).
 * Features espresso ink lineart, glossy two-tone eyes, chubby cheeks, blush hatches,
 * feathered hair locks, puffy backpack/headphones, baggy pants, and chunky sneakers.
 */
export function drawChibiAvatar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  profile: AvatarProfile,
  state: ChibiDrawState,
  timeSec: number,
  rimColor: RGB = { r: 255, g: 224, b: 152 },
  rimStrength = 0,
): void {
  const isFemale = profile.gender === 'female';
  const outfit = getOutfitById(profile.outfitId, profile.gender);
  const eyeColor = profile.eyeColor ?? EYE_COLORS[0].hex;
  const phaseOffset = profile.nickname.length * 1.13;
  const breath = Math.sin(timeSec * 2.6 + phaseOffset) * 1.4;
  const walkHop = state.isMoving ? Math.abs(Math.sin(timeSec * 14)) * 7 : 0;
  const cheerHop = state.cheering ? Math.abs(Math.sin(timeSec * 9.5 + phaseOffset)) * 6 : 0;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Soft ground shadow oval
  ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 22, 5.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ambient explosion rim-light halo behind chibi
  if (rimStrength > 0.04) {
    const glow = ctx.createRadialGradient(0, -60, 10, 0, -60, 62);
    glow.addColorStop(
      0,
      `rgba(${rimColor.r},${rimColor.g},${rimColor.b},${clamp(rimStrength * 0.38, 0, 0.42).toFixed(3)})`,
    );
    glow.addColorStop(1, `rgba(${rimColor.r},${rimColor.g},${rimColor.b},0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -60, 62, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.translate(0, -walkHop - cheerHop);
  if (state.facing < 0) {
    ctx.scale(-1, 1);
  }

  // 1. Baggy streetwear trousers & chunky midsole sneakers
  const legSwing = state.isMoving ? Math.sin(timeSec * 14) * 5.2 : 0;
  const hasCargo =
    outfit.style === 'hoodie' ||
    outfit.style === 'coat' ||
    outfit.style === 'puffer' ||
    outfit.style === 'charcoal-denim';
  drawBaggyPants(ctx, outfit.pantsColor ?? '#22242d', legSwing, hasCargo);

  const shoeMain = outfit.shoePrimary ?? '#1b1d24';
  const shoeTrim = outfit.shoeSecondary ?? '#f5f4ef';
  drawChunkySneaker(ctx, -9.5, 0 + legSwing * 0.25, shoeMain, shoeTrim);
  drawChunkySneaker(ctx, 9.5, 0 - legSwing * 0.25, shoeMain, shoeTrim);

  // 2. Upper body + breathing animation
  ctx.save();
  ctx.translate(0, breath * 0.65);

  // Optional puffy streetwear backpack behind torso (Ref 1 & Ref 3!)
  if (profile.accessoryId === 'backpack') {
    ctx.fillStyle = '#1f222a';
    drawRoundedRect(ctx, -23, -55, 46, 30, 10);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.stroke();
  }

  // Cute arms with cuffed sleeves & rounded chibi hands
  const armWave = state.cheering
    ? Math.sin(timeSec * 11 + phaseOffset) * 0.26 - 2.15
    : state.waving
      ? Math.sin(timeSec * 8.5) * 0.34 - 1.9
      : Math.sin(timeSec * 2.6 + phaseOffset) * 0.08 + 0.22;

  const isSheerSleeves = isFemale && outfit.style === 'noir-gala';
  const sleeveColor = isSheerSleeves
    ? 'rgba(20, 22, 30, 0.65)'
    : outfit.style === 'varsity'
      ? outfit.secondary
      : outfit.primary;

  const drawArm = (side: -1 | 1, rot: number, showBag: boolean) => {
    ctx.save();
    ctx.translate(side * 15, -52);
    ctx.rotate(rot);
    if (isSheerSleeves) {
      ctx.fillStyle = profile.skinTone;
      ctx.beginPath();
      ctx.arc(0, 1.5, 4.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = sleeveColor;
    drawRoundedRect(ctx, -4.8, isSheerSleeves ? 4 : 0, 9.6, isSheerSleeves ? 13 : 17.5, 4.6);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.75;
    ctx.stroke();

    // Ribbed cuff accent
    ctx.fillStyle = shadeHex(outfit.primary, 0.78);
    drawRoundedRect(ctx, -4.6, 13.5, 9.2, 3.6, 1.6);
    ctx.fill();

    // Cute tiny chibi hand
    ctx.fillStyle = profile.skinTone;
    ctx.beginPath();
    ctx.arc(0, 18.2, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    if (showBag) {
      ctx.strokeStyle = outfit.style === 'charcoal-denim' ? '#d4b86a' : '#2a2d3a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(-1, 21.5, 4, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#0e1016';
      drawRoundedRect(ctx, -6.5, 21.5, 11, 8.5, 2.5);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#e5c16c';
      ctx.beginPath();
      ctx.arc(-1, 25.2, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  drawArm(
    -1,
    state.cheering ? -armWave : -0.22 - Math.sin(timeSec * 2.6 + phaseOffset) * 0.06,
    isFemale && (outfit.style === 'charcoal-denim' || outfit.style === 'noir-gala') && !state.cheering,
  );
  drawArm(1, armWave, false);

  // Modular inked outfit torso
  drawOutfitBody(ctx, outfit, isFemale, profile.skinTone);

  // Backpack padded shoulder straps over torso
  if (profile.accessoryId === 'backpack') {
    ctx.fillStyle = '#2c303a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    for (const s of [-1, 1]) {
      drawRoundedRect(ctx, s * 10 - 2.6, -57, 5.2, 24, 2.2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Scarf sits nicely between neck and head
  if (profile.accessoryId === 'scarf') {
    drawAccessory(ctx, 'scarf', timeSec);
  }

  // Slender neck + soft chin shadow
  ctx.fillStyle = profile.skinTone;
  ctx.fillRect(-5.5, -63, 11, 7.5);
  ctx.fillStyle = shadeHex(profile.skinTone, 0.86);
  ctx.fillRect(-5.5, -63, 11, 3.2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-5.5, -63);
  ctx.lineTo(-5.5, -56.5);
  ctx.moveTo(5.5, -63);
  ctx.lineTo(5.5, -56.5);
  ctx.stroke();

  // 3. Large Cute Anime Chibi Head (~2.2-head proportions!)
  ctx.save();
  ctx.translate(0, breath * 0.3);
  const headTilt = Math.sin(timeSec * 1.4 + phaseOffset) * 0.032 - state.lookUpAmount * 0.055;
  ctx.rotate(headTilt);

  // Back hair layer
  drawBackHair(ctx, profile.hairStyle, profile.hairColor);

  // Little cute ears flanking head
  for (const s of [-1, 1]) {
    ctx.fillStyle = profile.skinTone;
    ctx.beginPath();
    ctx.ellipse(s * 24.5, -77.5, 4.6, 5.8, s * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.65;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(170, 110, 100, 0.48)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(s * 23.6, -77.5, 2.2, s < 0 ? 0.4 : Math.PI - 0.4, s < 0 ? Math.PI * 1.2 : Math.PI * 1.6);
    ctx.stroke();
  }

  // Soft chubby-cheeked anime face silhouette
  ctx.fillStyle = profile.skinTone;
  ctx.beginPath();
  ctx.moveTo(0, -104);
  ctx.bezierCurveTo(22, -104, 26.5, -90, 25.5, -77);
  ctx.bezierCurveTo(24.5, -65, 13, -60, 0, -60);
  ctx.bezierCurveTo(-13, -60, -24.5, -65, -25.5, -77);
  ctx.bezierCurveTo(-26.5, -90, -22, -104, 0, -104);
  ctx.closePath();
  ctx.fill();

  // Warm explosion rim highlight along top cheek edge
  if (rimStrength > 0.08) {
    ctx.strokeStyle = `rgba(${rimColor.r},${rimColor.g},${rimColor.b},${clamp(rimStrength * 0.58, 0, 0.6).toFixed(3)})`;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(0, -82, 24.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }

  // Espresso ink face contour
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(-25.2, -80);
  ctx.bezierCurveTo(-24.8, -65, -13, -60, 0, -60);
  ctx.bezierCurveTo(13, -60, 24.8, -65, 25.2, -80);
  ctx.stroke();

  // Peachy cheek blush ovals + iconic anime '///' hatch marks (Ref 1, 2, 3!)
  for (const s of [-1, 1]) {
    ctx.fillStyle = 'rgba(255, 132, 148, 0.36)';
    ctx.beginPath();
    ctx.ellipse(s * 14.5, -71.5, 5.2, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 108, 126, 0.55)';
    ctx.lineWidth = 0.9;
    for (let k = -1; k <= 1; k++) {
      const bx = s * 14.5 + k * 2.5;
      ctx.beginPath();
      ctx.moveTo(bx - 0.8, -70.5);
      ctx.lineTo(bx + 0.8, -72.8);
      ctx.stroke();
    }
  }

  // Big Glossy Anime Chibi Eyes
  const blinkCycle = (timeSec * 0.72 + phaseOffset) % 4.6;
  const isBlinking = blinkCycle > 4.42;
  const eyeY = -78.5 - state.lookUpAmount * 1.5;

  if (isBlinking || state.cheering) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      if (state.cheering) {
        ctx.arc(s * 10.5, eyeY + 1.5, 4.5, Math.PI * 1.12, Math.PI * 1.88);
      } else {
        ctx.moveTo(s * 10.5 - 4.8, eyeY + 1.5);
        ctx.quadraticCurveTo(s * 10.5, eyeY + 3.2, s * 10.5 + 4.8, eyeY + 1.5);
      }
      ctx.stroke();
    }
  } else {
    for (const s of [-1, 1]) {
      const ex = s * 10.5;
      // Clean white sclera
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(ex, eyeY, 5.6, 5.9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Vertical gradient glossy colored iris
      const irisGrad = ctx.createLinearGradient(0, eyeY - 4.8, 0, eyeY + 5.2);
      irisGrad.addColorStop(0, shadeHex(eyeColor, 0.58));
      irisGrad.addColorStop(0.55, eyeColor);
      irisGrad.addColorStop(1, shadeHex(eyeColor, 1.48));
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.ellipse(ex + s * -0.3, eyeY + 0.3, 4.2, 4.9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Dark pupil center
      ctx.fillStyle = '#1b141a';
      ctx.beginPath();
      ctx.ellipse(ex + s * -0.3, eyeY + 0.1, 2.1, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Double anime sparkle catchlights
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - 1.6, eyeY - 1.9, 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ex + 1.6, eyeY + 2.1, 0.9, 0, Math.PI * 2);
      ctx.fill();

      // Thick expressive upper eyelash arch
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 0.5, 5.9, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();

      // Delicate eyebrow
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      ctx.arc(ex, eyeY - 6.8, 5.5, Math.PI * 1.24, Math.PI * 1.76);
      ctx.stroke();
    }
  }

  // Tiny nose dot
  ctx.fillStyle = 'rgba(130, 82, 76, 0.38)';
  ctx.beginPath();
  ctx.arc(0, -72.2, 0.9, 0, Math.PI * 2);
  ctx.fill();

  // Cute expressive mouth
  if (state.cheering || state.lookUpAmount > 0.72) {
    ctx.fillStyle = '#e07a8a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(0, -66.8, 3.6, 4.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, -69, 3.5, Math.PI * 0.16, Math.PI * 0.84);
    ctx.stroke();
  }

  // Front feathered hair bangs + glossy arc
  drawFrontHair(ctx, profile.hairStyle, profile.hairColor);

  // Head accessories (beanie, goggle beanie, star beanie, chunky cream headphones, etc.)
  if (
    profile.accessoryId !== 'none' &&
    profile.accessoryId !== 'scarf' &&
    profile.accessoryId !== 'backpack'
  ) {
    drawAccessory(ctx, profile.accessoryId, timeSec);
  }

  ctx.restore(); // head
  ctx.restore(); // body breath
  ctx.restore(); // root
}

/**
 * Renders all participants in the current nobar room standing/hopping
 * along the foreground hilltop meadow with nicknames, speech bubbles, and emotes.
 */
export class AvatarStageRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private width = 1;
  private height = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D context for AvatarStageRenderer.');
    }
    this.ctx = ctx;
  }

  public resize(width: number, height: number, dpr: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.canvas.width = Math.max(1, Math.round(this.width * dpr));
    this.canvas.height = Math.max(1, Math.round(this.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  public getGroundThresholdY(): number {
    return this.height * 0.76;
  }

  public render(
    timeSec: number,
    participants: readonly Participant[],
    localId: string,
    emotes: readonly FloatingEmote[],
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

    if (participants.length === 0) return;

    // Dominant ambient rim-light from active bursts
    let rimR = 255;
    let rimG = 224;
    let rimB = 152;
    let rimStrength = 0;
    if (lights.length > 0) {
      let total = 0;
      let ar = 0;
      let ag = 0;
      let ab = 0;
      for (let i = 0; i < lights.length; i++) {
        const l = lights[i];
        total += l.intensity;
        ar += l.color.r * l.intensity;
        ag += l.color.g * l.intensity;
        ab += l.color.b * l.intensity;
      }
      if (total > 0.02) {
        rimR = Math.round(ar / total);
        rimG = Math.round(ag / total);
        rimB = Math.round(ab / total);
        rimStrength = clamp(total, 0, 1);
      }
    }
    const rimColor: RGB = { r: rimR, g: rimG, b: rimB };

    const isMobile = w < 768;
    const densityShrink = participants.length > 8 ? clamp(8 / participants.length, 0.72, 1.0) : 1.0;
    const baseScale = (isMobile ? 0.68 : clamp(w / 1380, 0.78, 0.98)) * densityShrink;

    const px = clamp(parallaxX, -1, 1) * 20;
    const py = clamp(parallaxY, -1, 1) * 12;
    const sx = clamp(shakeX, -6, 6);
    const sy = clamp(shakeY, -6, 6);
    const nowMs = Date.now();

    const ordered = [...participants].sort((a, b) => {
      if (a.id === localId) return 1;
      if (b.id === localId) return -1;
      return a.joinedAt - b.joinedAt;
    });

    const posMap = new Map<string, { x: number; y: number }>();

    for (let i = 0; i < ordered.length; i++) {
      const p = ordered[i];
      const worldX = clamp(p.posX, 0.06, 0.94) * w;
      const worldY = getMeadowGroundY(worldX, w, h) + 6;
      const drawX = worldX + px + sx;
      const drawY = worldY + py + sy;
      posMap.set(p.id, { x: drawX, y: drawY });

      const isMoving = Math.abs(p.targetPosX - p.posX) > 0.004;
      const cheering = p.reactionUntil > nowMs && p.reactionType === 'cheer';
      const waving = p.reactionUntil > nowMs && p.reactionType === 'wave';

      drawChibiAvatar(
        ctx,
        drawX,
        drawY,
        baseScale,
        p.profile,
        {
          isMoving,
          facing: p.facing,
          cheering,
          waving,
          lookUpAmount: clamp(rimStrength * 0.9 + (cheering ? 0.35 : 0.15), 0.12, 1.0),
        },
        timeSec,
        rimColor,
        rimStrength,
      );

      // Draw crisp nickname pill cleanly above the taller anime chibi head
      const headTopY = drawY - 122 * baseScale;
      const isLocal = p.id === localId;
      const label = p.profile.nickname || (isLocal ? 'Kamu' : 'Tamu');
      ctx.font = `${isLocal ? 600 : 500} ${isMobile ? 11 : 12}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      const textW = ctx.measureText(isLocal ? `★ ${label}` : label).width;
      const pillW = textW + 16;
      const pillH = isMobile ? 20 : 22;
      const pillX = drawX - pillW * 0.5;
      const pillY = headTopY - pillH;

      ctx.fillStyle = isLocal ? 'rgba(30, 24, 12, 0.78)' : 'rgba(8, 14, 28, 0.68)';
      ctx.strokeStyle = isLocal ? 'rgba(255, 222, 138, 0.72)' : 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1;
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, pillH * 0.5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isLocal ? '#ffeab0' : '#f4efe6';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isLocal ? `★ ${label}` : label, drawX, pillY + pillH * 0.5 + 0.5);

      // Floating speech bubble above nickname
      if (p.speechUntil > nowMs && p.speechText) {
        const remain = p.speechUntil - nowMs;
        const alpha = remain < 600 ? clamp(remain / 600, 0, 1) : 1;
        const snippet =
          p.speechText.length > 34 ? `${p.speechText.slice(0, 31)}…` : p.speechText;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = `500 ${isMobile ? 11 : 12}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
        const bw = clamp(ctx.measureText(snippet).width + 20, 48, 210);
        const bh = 26;
        const bx = clamp(drawX - bw * 0.5, 10, w - bw - 10);
        const by = pillY - bh - 10;

        ctx.fillStyle = 'rgba(255, 250, 240, 0.94)';
        drawRoundedRect(ctx, bx, by, bw, bh, 11);
        ctx.fill();

        const tailX = clamp(drawX, bx + 12, bx + bw - 12);
        ctx.beginPath();
        ctx.moveTo(tailX - 5, by + bh);
        ctx.lineTo(tailX + 5, by + bh);
        ctx.lineTo(tailX, by + bh + 6);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#1b1d2b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(snippet, bx + bw * 0.5, by + bh * 0.5 + 0.5, bw - 14);
        ctx.restore();
      }
    }

    // Rising quick reaction emotes
    for (let i = 0; i < emotes.length; i++) {
      const em = emotes[i];
      const anchor = posMap.get(em.participantId);
      if (!anchor) continue;
      const t = em.age / em.life;
      const alpha = t < 0.72 ? 1 : 1 - (t - 0.72) / 0.28;
      const ex = anchor.x + em.xOffset + Math.sin(t * Math.PI * 3) * 8;
      const ey = anchor.y - 146 * baseScale - t * 68;

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.font = `${Math.round(22 * (0.9 + 0.25 * Math.sin(t * Math.PI)))}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(em.emoji, ex, ey);
      ctx.restore();
    }
  }
}
