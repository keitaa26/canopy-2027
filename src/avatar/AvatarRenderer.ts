import type { LightSource, RGB } from '../types/fireworks';
import type { AvatarProfile, FloatingEmote, Participant } from '../types/nobar';
import { clamp } from '../utils/math';
import { getOutfitById, type OutfitOption } from './AvatarCatalog';

export interface ChibiDrawState {
  isMoving: boolean;
  facing: -1 | 1;
  cheering: boolean;
  waving: boolean;
  lookUpAmount: number; // 0..1
  isPreview?: boolean;
}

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

function drawOutfitBody(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitOption,
  isFemale: boolean,
  skinTone: string,
): void {
  const torsoTop = -44;
  const torsoW = isFemale ? 30 : 32;
  const torsoH = 29;
  const halfW = torsoW * 0.5;

  // Base torso shape
  ctx.fillStyle = outfit.style === 'noir-gala' && isFemale ? skinTone : outfit.primary;
  ctx.beginPath();
  ctx.moveTo(-halfW + 4, torsoTop);
  ctx.lineTo(halfW - 4, torsoTop);
  ctx.quadraticCurveTo(halfW + 2, torsoTop + 6, halfW + (outfit.style === 'coat' ? 4 : 2), torsoTop + torsoH);
  ctx.quadraticCurveTo(0, torsoTop + torsoH + 4, -halfW - (outfit.style === 'coat' ? 4 : 2), torsoTop + torsoH);
  ctx.quadraticCurveTo(-halfW - 2, torsoTop + 6, -halfW + 4, torsoTop);
  ctx.closePath();
  ctx.fill();

  // Outfit-specific details
  switch (outfit.style) {
    case 'cobalt-street': {
      if (!isFemale) {
        // Male: Open royal-cobalt zip jacket over cream plaid shirt + dusty-blue striped tie
        ctx.fillStyle = outfit.secondary;
        drawRoundedRect(ctx, -6.5, torsoTop + 1, 13, torsoH - 1, 2);
        ctx.fill();

        // Subtle plaid grid on inner shirt
        ctx.strokeStyle = 'rgba(130, 128, 120, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (let gx = -3.5; gx <= 3.5; gx += 3.5) {
          ctx.moveTo(gx, torsoTop + 1);
          ctx.lineTo(gx, torsoTop + torsoH - 1);
        }
        for (let gy = torsoTop + 6; gy < torsoTop + torsoH - 1; gy += 5) {
          ctx.moveTo(-6, gy);
          ctx.lineTo(6, gy);
        }
        ctx.stroke();

        // Jacket collar lapels
        ctx.fillStyle = '#2356a2';
        ctx.beginPath();
        ctx.moveTo(-6.5, torsoTop);
        ctx.lineTo(-14, torsoTop + 3);
        ctx.lineTo(-8, torsoTop + 10);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(6.5, torsoTop);
        ctx.lineTo(14, torsoTop + 3);
        ctx.lineTo(8, torsoTop + 10);
        ctx.closePath();
        ctx.fill();

        // Ribbed jacket bottom hem
        ctx.fillStyle = '#123466';
        ctx.fillRect(-halfW - 1, torsoTop + torsoH - 5, halfW - 5, 5);
        ctx.fillRect(6, torsoTop + torsoH - 5, halfW - 5, 5);

        // Dusty-blue striped tie
        ctx.fillStyle = outfit.accent;
        ctx.beginPath();
        ctx.moveTo(-2.5, torsoTop + 2);
        ctx.lineTo(2.5, torsoTop + 2);
        ctx.lineTo(3.6, torsoTop + 21);
        ctx.lineTo(0, torsoTop + 25.5);
        ctx.lineTo(-3.6, torsoTop + 21);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = outfit.trim;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-2.2, torsoTop + 8);
        ctx.lineTo(2.6, torsoTop + 10.5);
        ctx.moveTo(-2.6, torsoTop + 14);
        ctx.lineTo(3, torsoTop + 16.5);
        ctx.stroke();
      } else {
        // Female: Fitted cobalt off-shoulder top with light-blue neckline trim + choker tie
        ctx.fillStyle = skinTone;
        ctx.beginPath();
        ctx.moveTo(-12, torsoTop);
        ctx.lineTo(12, torsoTop);
        ctx.lineTo(10, torsoTop + 6);
        ctx.lineTo(-10, torsoTop + 6);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = outfit.secondary;
        drawRoundedRect(ctx, -14, torsoTop + 4, 28, 3.2, 1.5);
        ctx.fill();

        // Choker collar + dusty-blue striped tie
        ctx.fillStyle = '#163d78';
        ctx.fillRect(-7, torsoTop - 1.5, 14, 3);
        ctx.fillStyle = outfit.accent;
        ctx.beginPath();
        ctx.moveTo(-2, torsoTop + 1.5);
        ctx.lineTo(2, torsoTop + 1.5);
        ctx.lineTo(3, torsoTop + 19);
        ctx.lineTo(0, torsoTop + 23);
        ctx.lineTo(-3, torsoTop + 19);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = outfit.trim;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-2, torsoTop + 8);
        ctx.lineTo(2.2, torsoTop + 10.5);
        ctx.moveTo(-2.4, torsoTop + 14);
        ctx.lineTo(2.6, torsoTop + 16.5);
        ctx.stroke();
      }

      // Signature waist silver star chain + navy paisley bandana on side
      ctx.strokeStyle = '#dde6f5';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-12, torsoTop + torsoH - 1);
      ctx.quadraticCurveTo(-7, torsoTop + torsoH + 9, -4, torsoTop + torsoH + 1);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-8.5, torsoTop + torsoH + 7, 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Draped bandana handkerchief at hip
      ctx.fillStyle = '#132440';
      ctx.beginPath();
      ctx.moveTo(6, torsoTop + torsoH - 1);
      ctx.lineTo(15, torsoTop + torsoH - 1);
      ctx.lineTo(13, torsoTop + torsoH + 11);
      ctx.lineTo(8, torsoTop + torsoH + 6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(220, 232, 250, 0.7)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      break;
    }

    case 'charcoal-denim': {
      if (!isFemale) {
        // Male: Open charcoal denim jacket over crisp white tee + pocket + silver chain
        ctx.fillStyle = outfit.secondary;
        drawRoundedRect(ctx, -7, torsoTop + 1, 14, torsoH - 1, 2);
        ctx.fill();

        // Denim collar + chest pocket + buttons
        ctx.fillStyle = outfit.trim;
        ctx.beginPath();
        ctx.moveTo(-7, torsoTop);
        ctx.lineTo(-14, torsoTop + 3.5);
        ctx.lineTo(-8.5, torsoTop + 8.5);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(7, torsoTop);
        ctx.lineTo(14, torsoTop + 3.5);
        ctx.lineTo(8.5, torsoTop + 8.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(200, 207, 217, 0.4)';
        ctx.lineWidth = 0.9;
        ctx.strokeRect(8.5, torsoTop + 10, 5.5, 5.5);

        ctx.fillStyle = outfit.accent;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.arc(-8, torsoTop + 12 + i * 5.8, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }

        // Silver pendant necklace
        ctx.strokeStyle = outfit.accent;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, torsoTop + 1, 4.5, 0.15, Math.PI - 0.15);
        ctx.stroke();
        ctx.fillStyle = '#e6ecf5';
        ctx.fillRect(-1.2, torsoTop + 5.5, 2.4, 3);

        // Wallet chain draped at side
        ctx.strokeStyle = '#d4dce8';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(6, torsoTop + torsoH - 1);
        ctx.quadraticCurveTo(11, torsoTop + torsoH + 8, 15, torsoTop + torsoH);
        ctx.stroke();
      } else {
        // Female: Cropped washed charcoal denim jacket over white crop tank + high-waisted jeans
        ctx.fillStyle = outfit.secondary;
        ctx.fillRect(-7, torsoTop + 1, 14, 18);

        // Subtle midriff line + high-waist denim band
        ctx.fillStyle = skinTone;
        ctx.fillRect(-7, torsoTop + 19, 14, 4.5);
        ctx.fillStyle = outfit.pantsColor ?? '#22252b';
        ctx.fillRect(-halfW - 1, torsoTop + 23.5, torsoW + 2, 6);
        ctx.fillStyle = outfit.accent;
        ctx.beginPath();
        ctx.arc(0, torsoTop + 25.8, 1.3, 0, Math.PI * 2);
        ctx.fill();

        // Cropped jacket collar flaps
        ctx.fillStyle = outfit.trim;
        ctx.beginPath();
        ctx.moveTo(-7, torsoTop);
        ctx.lineTo(-13, torsoTop + 3);
        ctx.lineTo(-8, torsoTop + 8);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(7, torsoTop);
        ctx.lineTo(13, torsoTop + 3);
        ctx.lineTo(8, torsoTop + 8);
        ctx.closePath();
        ctx.fill();

        // Delicate layered silver necklace
        ctx.strokeStyle = '#dce4ef';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(0, torsoTop + 1, 4.8, 0.2, Math.PI - 0.2);
        ctx.stroke();
      }
      break;
    }

    case 'noir-gala': {
      if (!isFemale) {
        // Male: Tailored slate-grey blazer over black turtleneck + white pocket square
        ctx.fillStyle = outfit.secondary;
        ctx.beginPath();
        ctx.moveTo(-6, torsoTop);
        ctx.lineTo(6, torsoTop);
        ctx.lineTo(4.5, torsoTop + torsoH);
        ctx.lineTo(-4.5, torsoTop + torsoH);
        ctx.closePath();
        ctx.fill();

        // Crisp turtleneck collar
        drawRoundedRect(ctx, -6.5, torsoTop - 3, 13, 6, 2.5);
        ctx.fill();

        // Suit notched lapels
        ctx.fillStyle = outfit.trim;
        ctx.beginPath();
        ctx.moveTo(-6, torsoTop);
        ctx.lineTo(-13, torsoTop + 4);
        ctx.lineTo(-5.5, torsoTop + 17);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(6, torsoTop);
        ctx.lineTo(13, torsoTop + 4);
        ctx.lineTo(5.5, torsoTop + 17);
        ctx.closePath();
        ctx.fill();

        // White pocket square
        ctx.fillStyle = outfit.accent;
        ctx.fillRect(6.5, torsoTop + 10.5, 6, 2.2);

        // Blazer button
        ctx.fillStyle = '#1d1f26';
        ctx.beginPath();
        ctx.arc(0, torsoTop + 20, 1.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Female: Cold-shoulder sheer black halter blouse over bandeau + gold belt buckle
        // Solid inner bandeau
        ctx.fillStyle = '#11131a';
        drawRoundedRect(ctx, -11, torsoTop + 11, 22, 9, 2.5);
        ctx.fill();

        // Sheer gathered halter fabric draping from neck
        ctx.fillStyle = 'rgba(18, 20, 28, 0.72)';
        ctx.beginPath();
        ctx.moveTo(-5.5, torsoTop - 2);
        ctx.lineTo(5.5, torsoTop - 2);
        ctx.lineTo(14, torsoTop + 24);
        ctx.lineTo(-14, torsoTop + 24);
        ctx.closePath();
        ctx.fill();

        // Halter neckband
        ctx.fillStyle = '#12141c';
        drawRoundedRect(ctx, -7, torsoTop - 3, 14, 5, 2.2);
        ctx.fill();

        // High-waisted sleek black pants waistband + gold buckle
        ctx.fillStyle = outfit.pantsColor ?? '#14161d';
        ctx.fillRect(-halfW - 1, torsoTop + 22, torsoW + 2, 8);
        ctx.fillStyle = outfit.accent;
        drawRoundedRect(ctx, -3.2, torsoTop + 22.8, 6.4, 3.6, 1);
        ctx.fill();
      }
      break;
    }

    case 'hoodie': {
      // Soft collar hood rim + kangaroo pocket + drawstrings
      ctx.fillStyle = outfit.secondary;
      drawRoundedRect(ctx, -10, torsoTop + 17, 20, 9, 4);
      ctx.fill();

      ctx.strokeStyle = outfit.trim;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, torsoTop + 3);
      ctx.lineTo(-4.5, torsoTop + 13);
      ctx.moveTo(4, torsoTop + 3);
      ctx.lineTo(4.5, torsoTop + 13);
      ctx.stroke();

      ctx.fillStyle = outfit.accent;
      ctx.beginPath();
      ctx.arc(-4.5, torsoTop + 13.5, 1.4, 0, Math.PI * 2);
      ctx.arc(4.5, torsoTop + 13.5, 1.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'varsity': {
      // Cream contrast sleeves/placket + gold snaps
      ctx.fillStyle = outfit.secondary;
      drawRoundedRect(ctx, -5.5, torsoTop + 1, 11, torsoH - 1, 3);
      ctx.fill();

      ctx.fillStyle = outfit.trim;
      drawRoundedRect(ctx, -halfW - 1, torsoTop + torsoH - 5, torsoW + 2, 5, 2);
      ctx.fill();

      ctx.fillStyle = outfit.accent;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(0, torsoTop + 7 + i * 7.5, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'sweater': {
      // Cozy knit collar band + chest stripe
      ctx.fillStyle = outfit.secondary;
      ctx.fillRect(-halfW - 1, torsoTop + 10, torsoW + 2, 6);
      ctx.fillStyle = outfit.accent;
      ctx.fillRect(-halfW - 1, torsoTop + 16, torsoW + 2, 2.5);
      ctx.fillStyle = outfit.trim;
      drawRoundedRect(ctx, -8, torsoTop - 1, 16, 4.5, 2);
      ctx.fill();
      break;
    }

    case 'puffer': {
      // Quilted horizontal seams + cyan zip accent
      ctx.strokeStyle = outfit.secondary;
      ctx.lineWidth = 1.6;
      for (let y = torsoTop + 8; y < torsoTop + torsoH; y += 7) {
        ctx.beginPath();
        ctx.moveTo(-halfW + 1, y);
        ctx.lineTo(halfW - 1, y);
        ctx.stroke();
      }
      ctx.strokeStyle = outfit.accent;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, torsoTop + 1);
      ctx.lineTo(0, torsoTop + torsoH);
      ctx.stroke();
      break;
    }

    case 'cardigan': {
      // Inner pastel blouse V-shape + tiny wooden buttons
      ctx.fillStyle = outfit.secondary;
      ctx.beginPath();
      ctx.moveTo(-6, torsoTop);
      ctx.lineTo(6, torsoTop);
      ctx.lineTo(0, torsoTop + 12);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = outfit.trim;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, torsoTop + 12);
      ctx.lineTo(0, torsoTop + torsoH);
      ctx.stroke();

      ctx.fillStyle = outfit.trim;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(3.5, torsoTop + 14 + i * 5.2, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'sailor': {
      // Starry sailor collar + cute ribbon bow
      ctx.fillStyle = outfit.secondary;
      ctx.beginPath();
      ctx.moveTo(-12, torsoTop);
      ctx.lineTo(12, torsoTop);
      ctx.lineTo(9, torsoTop + 9);
      ctx.lineTo(0, torsoTop + 14);
      ctx.lineTo(-9, torsoTop + 9);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = outfit.accent;
      ctx.beginPath();
      ctx.moveTo(-5.5, torsoTop + 8);
      ctx.lineTo(0, torsoTop + 11.5);
      ctx.lineTo(5.5, torsoTop + 8);
      ctx.lineTo(4, torsoTop + 13.5);
      ctx.lineTo(0, torsoTop + 11.5);
      ctx.lineTo(-4, torsoTop + 13.5);
      ctx.closePath();
      ctx.fill();

      // Tiny star emblem
      ctx.fillStyle = outfit.trim;
      ctx.beginPath();
      ctx.arc(8, torsoTop + 21, 1.7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'coat': {
      // Double-breasted cozy coat lapel + sash belt
      ctx.fillStyle = outfit.secondary;
      drawRoundedRect(ctx, -halfW - 2, torsoTop + 13, torsoW + 4, 4, 2);
      ctx.fill();
      ctx.fillStyle = outfit.accent;
      drawRoundedRect(ctx, -4, torsoTop + 12.5, 8, 5, 1.5);
      ctx.fill();
      ctx.fillStyle = outfit.trim;
      ctx.beginPath();
      ctx.moveTo(-5, torsoTop);
      ctx.lineTo(5, torsoTop);
      ctx.lineTo(0, torsoTop + 9);
      ctx.closePath();
      ctx.fill();
      break;
    }
  }

  // Cute outline for crisp readability against night sky
  ctx.strokeStyle = 'rgba(10, 14, 28, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-halfW + 4, torsoTop);
  ctx.lineTo(halfW - 4, torsoTop);
  ctx.quadraticCurveTo(halfW + 2, torsoTop + 6, halfW + (outfit.style === 'coat' ? 4 : 2), torsoTop + torsoH);
  ctx.quadraticCurveTo(0, torsoTop + torsoH + 4, -halfW - (outfit.style === 'coat' ? 4 : 2), torsoTop + torsoH);
  ctx.quadraticCurveTo(-halfW - 2, torsoTop + 6, -halfW + 4, torsoTop);
  ctx.closePath();
  ctx.stroke();
}

function drawBackHair(
  ctx: CanvasRenderingContext2D,
  style: string,
  color: string,
): void {
  ctx.fillStyle = color;
  switch (style) {
    case 'long': {
      ctx.beginPath();
      ctx.moveTo(-24, -64);
      ctx.quadraticCurveTo(-30, -40, -25, -22);
      ctx.quadraticCurveTo(0, -14, 25, -22);
      ctx.quadraticCurveTo(30, -40, 24, -64);
      ctx.arc(0, -68, 25, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'twintails': {
      // Two fluffy bouncy low/side tails
      ctx.beginPath();
      ctx.ellipse(-28, -56, 10, 18, 0.25, 0, Math.PI * 2);
      ctx.ellipse(28, -56, 10, 18, -0.25, 0, Math.PI * 2);
      ctx.fill();
      // Main back hair cap
      ctx.beginPath();
      ctx.arc(0, -68, 24.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'bob': {
      ctx.beginPath();
      ctx.moveTo(-25, -66);
      ctx.quadraticCurveTo(-29, -46, -21, -40);
      ctx.lineTo(21, -40);
      ctx.quadraticCurveTo(29, -46, 25, -66);
      ctx.arc(0, -68, 25, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'ponytail': {
      ctx.beginPath();
      ctx.ellipse(18, -58, 9, 17, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -68, 24.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    default: {
      // Male styles soft base cap behind head
      ctx.beginPath();
      ctx.arc(0, -68, 24, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
}

function drawFrontHair(
  ctx: CanvasRenderingContext2D,
  style: string,
  color: string,
): void {
  ctx.fillStyle = color;

  // Top dome
  ctx.beginPath();
  ctx.arc(0, -69, 23.8, Math.PI * 0.94, Math.PI * 2.06);
  ctx.quadraticCurveTo(18, -68, 12, -74);
  ctx.quadraticCurveTo(0, -68, -12, -74);
  ctx.quadraticCurveTo(-18, -68, -23.5, -66);
  ctx.closePath();
  ctx.fill();

  // Signature front bangs per style
  switch (style) {
    case 'spiky': {
      ctx.beginPath();
      ctx.moveTo(-22, -70);
      ctx.lineTo(-16, -88);
      ctx.lineTo(-8, -76);
      ctx.lineTo(0, -92);
      ctx.lineTo(9, -77);
      ctx.lineTo(18, -87);
      ctx.lineTo(22, -70);
      ctx.lineTo(14, -67);
      ctx.lineTo(6, -73);
      ctx.lineTo(0, -65);
      ctx.lineTo(-7, -73);
      ctx.lineTo(-15, -67);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'curtain': {
      ctx.beginPath();
      ctx.moveTo(-23, -64);
      ctx.quadraticCurveTo(-12, -78, -2, -63);
      ctx.quadraticCurveTo(-14, -66, -21, -54);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(23, -64);
      ctx.quadraticCurveTo(12, -78, 2, -63);
      ctx.quadraticCurveTo(14, -66, 21, -54);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'fluffy': {
      ctx.beginPath();
      ctx.arc(-11, -83, 9, 0, Math.PI * 2);
      ctx.arc(0, -86, 10, 0, Math.PI * 2);
      ctx.arc(11, -82, 9, 0, Math.PI * 2);
      ctx.arc(-19, -73, 7, 0, Math.PI * 2);
      ctx.arc(19, -73, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'twintails':
    case 'long':
    case 'bob':
    case 'ponytail': {
      // Soft rounded cute bangs + cheek framing locks
      ctx.beginPath();
      ctx.moveTo(-22, -64);
      ctx.quadraticCurveTo(-18, -82, 0, -82);
      ctx.quadraticCurveTo(18, -82, 22, -64);
      ctx.quadraticCurveTo(14, -68, 9, -73);
      ctx.quadraticCurveTo(4, -65, -2, -72);
      ctx.quadraticCurveTo(-8, -64, -15, -72);
      ctx.closePath();
      ctx.fill();

      // Side cheek-framing hair strands
      ctx.beginPath();
      ctx.moveTo(-22, -66);
      ctx.quadraticCurveTo(-24, -52, -18, -46);
      ctx.quadraticCurveTo(-17, -56, -18, -64);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(22, -66);
      ctx.quadraticCurveTo(24, -52, 18, -46);
      ctx.quadraticCurveTo(17, -56, 18, -64);
      ctx.closePath();
      ctx.fill();
      break;
    }
    default: {
      // Messy cute bangs
      ctx.beginPath();
      ctx.moveTo(-22, -66);
      ctx.quadraticCurveTo(-12, -83, 0, -83);
      ctx.quadraticCurveTo(14, -83, 22, -65);
      ctx.lineTo(14, -67);
      ctx.lineTo(9, -62);
      ctx.lineTo(2, -71);
      ctx.lineTo(-5, -62);
      ctx.lineTo(-12, -71);
      ctx.closePath();
      ctx.fill();
      break;
    }
  }

  // Soft glossy anime hair highlight arc
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, -69, 17, Math.PI * 1.24, Math.PI * 1.56);
  ctx.stroke();
}

function drawAccessory(
  ctx: CanvasRenderingContext2D,
  accessoryId: string,
  timeSec: number,
): void {
  switch (accessoryId) {
    case 'beanie-goggles': {
      // Dark navy cuffed knit beanie with sleek retro sunglasses resting on the brim
      ctx.fillStyle = '#203b66';
      ctx.beginPath();
      ctx.arc(0, -76, 22.8, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#182f54';
      drawRoundedRect(ctx, -23.8, -79.5, 47.6, 9, 4);
      ctx.fill();
      // Sunglasses strap + twin dark lenses
      ctx.strokeStyle = '#101520';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-22.5, -76);
      ctx.lineTo(22.5, -76);
      ctx.stroke();
      ctx.fillStyle = '#0f1726';
      ctx.strokeStyle = '#cdd6e6';
      ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, -15, -80.5, 13, 8.2, 3.8);
      ctx.fill();
      ctx.stroke();
      drawRoundedRect(ctx, 2, -80.5, 13, 8.2, 3.8);
      ctx.fill();
      ctx.stroke();
      // Lens gloss
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-12, -78.2);
      ctx.lineTo(-7, -78.2);
      ctx.moveTo(5, -78.2);
      ctx.lineTo(10, -78.2);
      ctx.stroke();
      break;
    }
    case 'star-beanie': {
      // Navy cuffed knit beanie with light-blue star/bolt emblem
      ctx.fillStyle = '#233e69';
      ctx.beginPath();
      ctx.arc(0, -76, 22.8, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1b3154';
      drawRoundedRect(ctx, -23.8, -79.5, 47.6, 9, 4);
      ctx.fill();
      // Light-blue stylized star patch
      ctx.save();
      ctx.translate(-3, -86);
      ctx.fillStyle = '#9bb6db';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 7.2 : 3.2;
        const a = -Math.PI * 0.5 + (i / 10) * Math.PI * 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // Small woven patch tag
      ctx.fillStyle = '#cfc5b6';
      ctx.fillRect(6, -77.5, 8.5, 4.2);
      break;
    }
    case 'gold-earrings': {
      // Elegant dangling gold flower earrings framing both cheeks
      for (const ex of [-22, 22]) {
        const sway = Math.sin(timeSec * 2.4 + ex) * 1.1;
        ctx.fillStyle = '#e8c166';
        ctx.beginPath();
        ctx.arc(ex + sway, -56, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffe9a8';
        ctx.beginPath();
        ctx.arc(ex + sway, -56, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'beanie': {
      ctx.fillStyle = '#c84b5c';
      ctx.beginPath();
      ctx.arc(0, -76, 22.5, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f5e9d4';
      drawRoundedRect(ctx, -23.5, -79, 47, 8.5, 4);
      ctx.fill();
      // Cute pom-pom
      ctx.fillStyle = '#fff5e4';
      ctx.beginPath();
      ctx.arc(0, -99, 6.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'headphones': {
      ctx.strokeStyle = '#3c455c';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.arc(0, -68, 25.5, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
      ctx.fillStyle = '#4ee3ff';
      drawRoundedRect(ctx, -29, -70, 7, 15, 3.5);
      ctx.fill();
      drawRoundedRect(ctx, 22, -70, 7, 15, 3.5);
      ctx.fill();
      break;
    }
    case 'scarf': {
      ctx.fillStyle = '#d9534f';
      drawRoundedRect(ctx, -16, -46, 32, 9, 4.5);
      ctx.fill();
      // Hanging tail gently fluttering
      const sway = Math.sin(timeSec * 3.1) * 2.5;
      ctx.beginPath();
      ctx.moveTo(5, -40);
      ctx.lineTo(13, -40);
      ctx.lineTo(15 + sway, -24);
      ctx.lineTo(7 + sway, -25);
      ctx.closePath();
      ctx.fill();
      // Cream stripe
      ctx.fillStyle = '#fff2d8';
      ctx.fillRect(6.5 + sway * 0.65, -30, 7, 2.2);
      break;
    }
    case 'cat-ears': {
      ctx.fillStyle = '#2a2b3d';
      // Left ear
      ctx.beginPath();
      ctx.moveTo(-18, -83);
      ctx.lineTo(-22, -101);
      ctx.lineTo(-6, -90);
      ctx.closePath();
      ctx.fill();
      // Right ear
      ctx.beginPath();
      ctx.moveTo(18, -83);
      ctx.lineTo(22, -101);
      ctx.lineTo(6, -90);
      ctx.closePath();
      ctx.fill();
      // Pink inner ears
      ctx.fillStyle = '#ff9bb3';
      ctx.beginPath();
      ctx.moveTo(-16, -86);
      ctx.lineTo(-19, -97);
      ctx.lineTo(-9, -90);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(16, -86);
      ctx.lineTo(19, -97);
      ctx.lineTo(9, -90);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'star-clip': {
      ctx.save();
      ctx.translate(15, -75);
      ctx.rotate(0.25 + Math.sin(timeSec * 2.2) * 0.06);
      ctx.fillStyle = '#ffe275';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 6.5 : 3;
        const a = -Math.PI * 0.5 + (i / 10) * Math.PI * 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      break;
    }
  }
}

/**
 * Draws a cute, expressive Chibi avatar anchored at feet center (x, y).
 * Used both on the live nobar stage and inside the character creator preview!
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
  const phaseOffset = profile.nickname.length * 1.13;
  const breath = Math.sin(timeSec * 2.6 + phaseOffset) * 1.6;
  const walkHop = state.isMoving ? Math.abs(Math.sin(timeSec * 14)) * 7 : 0;
  const cheerHop = state.cheering ? Math.abs(Math.sin(timeSec * 9.5 + phaseOffset)) * 6 : 0;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Ground contact shadow on hilltop meadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 20, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dynamic explosion rim-light halo behind chibi
  if (rimStrength > 0.04) {
    const glow = ctx.createRadialGradient(0, -48, 8, 0, -48, 52);
    glow.addColorStop(
      0,
      `rgba(${rimColor.r},${rimColor.g},${rimColor.b},${clamp(rimStrength * 0.38, 0, 0.4).toFixed(3)})`,
    );
    glow.addColorStop(1, `rgba(${rimColor.r},${rimColor.g},${rimColor.b},0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -48, 52, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.translate(0, -walkHop - cheerHop);
  if (state.facing < 0) {
    ctx.scale(-1, 1);
  }

  // Cute short chibi legs & shoes (wide baggy denim option for photo-referenced outfits)
  const legSwing = state.isMoving ? Math.sin(timeSec * 14) * 5 : 0;
  const isBaggy = Boolean(outfit.baggyPants);
  const legW = isBaggy ? 12.2 : 8.5;
  ctx.fillStyle = outfit.pantsColor ?? '#25283a';
  drawRoundedRect(ctx, isBaggy ? -13.2 : -10, -17 + legSwing * 0.25, legW, 13.5, isBaggy ? 5 : 4);
  ctx.fill();
  drawRoundedRect(ctx, isBaggy ? 1 : 1.5, -17 - legSwing * 0.25, legW, 13.5, isBaggy ? 5 : 4);
  ctx.fill();

  const shoeMain = outfit.shoePrimary ?? (isFemale ? '#5a3a3d' : '#1b1e2e');
  const shoeTrim = outfit.shoeSecondary;
  ctx.fillStyle = shoeMain;
  drawRoundedRect(ctx, -12.5, -7 + legSwing * 0.25, 12, 7, 3.5);
  ctx.fill();
  drawRoundedRect(ctx, 0.5, -7 - legSwing * 0.25, 12, 7, 3.5);
  ctx.fill();
  if (shoeTrim) {
    ctx.fillStyle = shoeTrim;
    drawRoundedRect(ctx, -11.5, -2.8 + legSwing * 0.25, 10, 2.4, 1.2);
    ctx.fill();
    drawRoundedRect(ctx, 1.5, -2.8 - legSwing * 0.25, 10, 2.4, 1.2);
    ctx.fill();
  }

  // Upper body gently breathing
  ctx.save();
  ctx.translate(0, breath * 0.7);

  // Cute arms (raise happily when cheering/waving!)
  const armWave = state.cheering
    ? Math.sin(timeSec * 11 + phaseOffset) * 0.28 - 2.15
    : state.waving
      ? Math.sin(timeSec * 8.5) * 0.35 - 1.9
      : Math.sin(timeSec * 2.6 + phaseOffset) * 0.08 + 0.24;

  const isSheerSleeves = isFemale && outfit.style === 'noir-gala';
  const sleeveColor = isSheerSleeves
    ? 'rgba(20, 22, 30, 0.62)'
    : outfit.style === 'varsity'
      ? outfit.secondary
      : outfit.primary;

  // Left arm
  ctx.save();
  ctx.translate(-15, -39);
  ctx.rotate(state.cheering ? -armWave : -0.22 - Math.sin(timeSec * 2.6 + phaseOffset) * 0.06);
  if (isSheerSleeves) {
    ctx.fillStyle = profile.skinTone;
    ctx.beginPath();
    ctx.arc(0, 1.5, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = sleeveColor;
  drawRoundedRect(ctx, -4.5, isSheerSleeves ? 4 : 0, 9, isSheerSleeves ? 13 : 17, 4.5);
  ctx.fill();
  ctx.fillStyle = profile.skinTone;
  ctx.beginPath();
  ctx.arc(0, 17, 4.2, 0, Math.PI * 2);
  ctx.fill();
  // Cute mini black handbag on resting hand for Charcoal Denim & Noir Gala female outfits
  if (isFemale && (outfit.style === 'charcoal-denim' || outfit.style === 'noir-gala') && !state.cheering) {
    ctx.strokeStyle = outfit.style === 'charcoal-denim' ? '#d4b86a' : '#2a2d3a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-1, 20, 4, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#0e1016';
    drawRoundedRect(ctx, -6.5, 20, 11, 8.5, 2.5);
    ctx.fill();
    ctx.fillStyle = '#e5c16c';
    ctx.beginPath();
    ctx.arc(-1, 24, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Right arm
  ctx.save();
  ctx.translate(15, -39);
  ctx.rotate(armWave);
  if (isSheerSleeves) {
    ctx.fillStyle = profile.skinTone;
    ctx.beginPath();
    ctx.arc(0, 1.5, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = sleeveColor;
  drawRoundedRect(ctx, -4.5, isSheerSleeves ? 4 : 0, 9, isSheerSleeves ? 13 : 17, 4.5);
  ctx.fill();
  ctx.fillStyle = profile.skinTone;
  ctx.beginPath();
  ctx.arc(0, 17, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Modular outfit torso
  drawOutfitBody(ctx, outfit, isFemale, profile.skinTone);

  // Scarf sits nicely between neck and head
  if (profile.accessoryId === 'scarf') {
    drawAccessory(ctx, 'scarf', timeSec);
  }

  // Head tilts softly up to watch fireworks explode
  ctx.save();
  ctx.translate(0, breath * 0.35);
  const headTilt = Math.sin(timeSec * 1.4 + phaseOffset) * 0.035 - state.lookUpAmount * 0.06;
  ctx.rotate(headTilt);

  // Back hair layer
  drawBackHair(ctx, profile.hairStyle, profile.hairColor);

  // Cute round chibi face
  ctx.fillStyle = profile.skinTone;
  ctx.beginPath();
  ctx.ellipse(0, -64, 21.5, 19.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle rim highlight along top-outer face cheek
  if (rimStrength > 0.08) {
    ctx.strokeStyle = `rgba(${rimColor.r},${rimColor.g},${rimColor.b},${clamp(rimStrength * 0.55, 0, 0.58).toFixed(3)})`;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(0, -64, 21, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }

  // Soft rosy blush cheeks
  ctx.fillStyle = 'rgba(255, 128, 152, 0.38)';
  ctx.beginPath();
  ctx.ellipse(-11.5, -58, 4.5, 2.7, 0, 0, Math.PI * 2);
  ctx.ellipse(11.5, -58, 4.5, 2.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expressive blinking chibi eyes (glancing upward toward fireworks)
  const blinkCycle = (timeSec * 0.72 + phaseOffset) % 4.6;
  const isBlinking = blinkCycle > 4.42;
  const eyeY = -62.5 - state.lookUpAmount * 1.8;

  if (isBlinking || state.cheering) {
    // Happy curved ^ ^ eyes when cheering or blinking
    ctx.strokeStyle = '#241e2e';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (state.cheering) {
      ctx.arc(-8.5, eyeY + 1, 3.6, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(8.5, eyeY + 1, 3.6, Math.PI * 1.1, Math.PI * 1.9);
    } else {
      ctx.moveTo(-12, eyeY + 1);
      ctx.lineTo(-5, eyeY + 1);
      ctx.moveTo(5, eyeY + 1);
      ctx.lineTo(12, eyeY + 1);
    }
    ctx.stroke();
  } else {
    // Big sparkling chibi eyes
    for (const ex of [-8.5, 8.5]) {
      ctx.fillStyle = '#231d2e';
      ctx.beginPath();
      ctx.ellipse(ex, eyeY, 3.4, 4.4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Twinkling sparkle catchlight
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - 1.1, eyeY - 1.6, 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ex + 1.0, eyeY + 1.2, 0.75, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Cute smile or excited "wow" mouth during mega bursts
  if (state.cheering || state.lookUpAmount > 0.72) {
    ctx.fillStyle = '#d96f7b';
    ctx.beginPath();
    ctx.ellipse(0, -54.5, 3.2, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#6c3e44';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -56.5, 3.4, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }

  // Front hair bangs + glossy highlight
  drawFrontHair(ctx, profile.hairStyle, profile.hairColor);

  // Head accessories (beanie, headphones, cat-ears, star-clip)
  if (profile.accessoryId !== 'none' && profile.accessoryId !== 'scarf') {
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
    const baseScale = (isMobile ? 0.74 : clamp(w / 1280, 0.84, 1.08)) * densityShrink;

    // Keep foreground viewers subtly locked to front canopy parallax
    const px = clamp(parallaxX, -1, 1) * 20;
    const py = clamp(parallaxY, -1, 1) * 12;
    const sx = clamp(shakeX, -6, 6);
    const sy = clamp(shakeY, -6, 6);
    const nowMs = Date.now();

    // Draw remote participants first, then local user on top so you never get occluded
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

      // Draw crisp nickname pill above head
      const headTopY = drawY - 102 * baseScale;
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

      // Draw floating speech bubble if participant chatted recently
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

        // Pointer triangle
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

    // Draw rising quick reaction emotes
    for (let i = 0; i < emotes.length; i++) {
      const em = emotes[i];
      const anchor = posMap.get(em.participantId);
      if (!anchor) continue;
      const t = em.age / em.life;
      const alpha = t < 0.72 ? 1 : 1 - (t - 0.72) / 0.28;
      const ex = anchor.x + em.xOffset + Math.sin(t * Math.PI * 3) * 8;
      const ey = anchor.y - 125 * baseScale - t * 68;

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
