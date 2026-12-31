import type { FireworkPalette, Particle, RGB } from '../types/fireworks';
import { hexToRgb, lerp, pickRandom } from './math';

const HOT_CORE: RGB = hexToRgb('#fffdf5');

export const RAINBOW_HUES: readonly RGB[] = [
  hexToRgb('#ff4f6d'), // Ruby Rose
  hexToRgb('#ff9b42'), // Solar Tangerine
  hexToRgb('#ffe55c'), // Lemon Gold
  hexToRgb('#59f08a'), // Electric Mint
  hexToRgb('#3ce5ff'), // Neon Cyan
  hexToRgb('#5f9cff'), // Sapphire Blue
  hexToRgb('#b66eff'), // Electric Violet
  hexToRgb('#ff62d6'), // Hot Magenta
  hexToRgb('#ff7b6b'), // Sunset Coral
  hexToRgb('#7dffcf'), // Aquamarine
];

export const PALETTES: readonly FireworkPalette[] = [
  {
    id: 'champagne-gold',
    name: 'Champagne Gold & Ivory',
    primary: hexToRgb('#ffd882'),
    secondary: hexToRgb('#fff4d4'),
    accent: hexToRgb('#ff9c38'),
    ember: hexToRgb('#b85c1b'),
  },
  {
    id: 'imperial-crimson',
    name: 'Imperial Crimson & Warm Amber',
    primary: hexToRgb('#ff4257'),
    secondary: hexToRgb('#ffba52'),
    accent: hexToRgb('#ffe6a6'),
    ember: hexToRgb('#991e2e'),
  },
  {
    id: 'electric-cyan',
    name: 'Electric Cyan & Ice White',
    primary: hexToRgb('#3be4ff'),
    secondary: hexToRgb('#e0fbff'),
    accent: hexToRgb('#5c8dff'),
    ember: hexToRgb('#245f9c'),
  },
  {
    id: 'royal-violet',
    name: 'Royal Violet & Neon Magenta',
    primary: hexToRgb('#b56eff'),
    secondary: hexToRgb('#ff5cd4'),
    accent: hexToRgb('#f6dcff'),
    ember: hexToRgb('#672d9c'),
  },
  {
    id: 'emerald-lime',
    name: 'Emerald & Electric Lime',
    primary: hexToRgb('#31e88d'),
    secondary: hexToRgb('#caff6b'),
    accent: hexToRgb('#ecffe0'),
    ember: hexToRgb('#1a784c'),
  },
  {
    id: 'sunset-coral',
    name: 'Sunset Coral & Rose Gold',
    primary: hexToRgb('#ff755c'),
    secondary: hexToRgb('#ffd1d9'),
    accent: hexToRgb('#ffde8f'),
    ember: hexToRgb('#9e3830'),
  },
  {
    id: 'sapphire-silver',
    name: 'Sapphire Blue & Silver Spark',
    primary: hexToRgb('#4f8cff'),
    secondary: hexToRgb('#e6f1ff'),
    accent: hexToRgb('#7ee8ff'),
    ember: hexToRgb('#23418a'),
  },
  {
    id: 'solar-orange',
    name: 'Solar Orange & Ruby Flame',
    primary: hexToRgb('#ff8e30'),
    secondary: hexToRgb('#ff4769'),
    accent: hexToRgb('#fff09e'),
    ember: hexToRgb('#9c3b14'),
  },
  {
    id: 'turquoise-aqua',
    name: 'Turquoise & Aquamarine',
    primary: hexToRgb('#24f0c4'),
    secondary: hexToRgb('#8cffef'),
    accent: hexToRgb('#45a8ff'),
    ember: hexToRgb('#146e68'),
  },
  {
    id: 'hot-pink',
    name: 'Hot Pink & Electric Orchid',
    primary: hexToRgb('#ff4da6'),
    secondary: hexToRgb('#d47dff'),
    accent: hexToRgb('#ffe6f5'),
    ember: hexToRgb('#8f1f5e'),
  },
  {
    id: 'lemon-chartreuse',
    name: 'Lemon Gold & Chartreuse',
    primary: hexToRgb('#ffe954'),
    secondary: hexToRgb('#a6ff4d'),
    accent: hexToRgb('#fffbe0'),
    ember: hexToRgb('#8a7612'),
  },
  {
    id: 'rainbow-carnival',
    name: 'Prism Rainbow Carnival',
    primary: hexToRgb('#ff57a8'),
    secondary: hexToRgb('#3ee6ff'),
    accent: hexToRgb('#ffe55c'),
    ember: hexToRgb('#8c3870'),
  },
];

export const GOLD_PALETTE: FireworkPalette = PALETTES[0];

// Anti-repeat shuffled deck so consecutive bursts never feel monotonous
let paletteDeck: number[] = [];
let lastPaletteIndex = -1;

function refillPaletteDeck(): void {
  paletteDeck = PALETTES.map((_, i) => i);
  for (let i = paletteDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = paletteDeck[i];
    paletteDeck[i] = paletteDeck[j];
    paletteDeck[j] = tmp;
  }
  // Avoid immediate repeat across deck boundaries
  if (paletteDeck.length > 1 && paletteDeck[paletteDeck.length - 1] === lastPaletteIndex) {
    const tmp = paletteDeck[0];
    paletteDeck[0] = paletteDeck[paletteDeck.length - 1];
    paletteDeck[paletteDeck.length - 1] = tmp;
  }
}

export function getNextVariedPalette(): FireworkPalette {
  if (paletteDeck.length === 0) {
    refillPaletteDeck();
  }
  const idx = paletteDeck.pop() ?? 0;
  lastPaletteIndex = idx;
  return PALETTES[idx];
}

export function getContrastingPalette(palette: FireworkPalette): FireworkPalette {
  const currentIdx = PALETTES.indexOf(palette);
  if (currentIdx === -1) {
    return getNextVariedPalette();
  }
  // Jump roughly opposite around the palette list for vivid contrast
  const offset = 3 + Math.floor(Math.random() * (PALETTES.length - 5));
  return PALETTES[(currentIdx + offset) % PALETTES.length];
}

export function getRandomPalette(rng: () => number = Math.random): FireworkPalette {
  return pickRandom(PALETTES, rng);
}

export function getPaletteById(id: string | undefined): FireworkPalette | undefined {
  if (!id) return undefined;
  return PALETTES.find((p) => p.id === id);
}

/**
 * Zero-allocation luminance lifecycle:
 * - 0.00..0.14: white-hot ignition core -> curated hue
 * - 0.14..0.72: rich saturated hue (with optional mid-flight chameleon shift)
 * - 0.72..1.00: cooling ember glow
 */
export function sampleParticleColor(particle: Particle, progress: number, out: RGB): void {
  const coreEnd = 0.14;
  const shiftStart = 0.28;
  const shiftEnd = 0.68;
  const holdEnd = 0.72;

  if (progress < coreEnd) {
    const t = progress / coreEnd;
    const blend = particle.isCoreSpark ? t * 0.65 : t;
    out.r = lerp(HOT_CORE.r, particle.color.r, blend);
    out.g = lerp(HOT_CORE.g, particle.color.g, blend);
    out.b = lerp(HOT_CORE.b, particle.color.b, blend);
    return;
  }

  if (progress < holdEnd) {
    if (particle.hasColorShift && progress > shiftStart) {
      const sT = Math.min(1, (progress - shiftStart) / (shiftEnd - shiftStart));
      out.r = lerp(particle.color.r, particle.shiftColor.r, sT);
      out.g = lerp(particle.color.g, particle.shiftColor.g, sT);
      out.b = lerp(particle.color.b, particle.shiftColor.b, sT);
    } else {
      out.r = particle.color.r;
      out.g = particle.color.g;
      out.b = particle.color.b;
    }
    return;
  }

  const base = particle.hasColorShift ? particle.shiftColor : particle.color;
  const t = (progress - holdEnd) / (1 - holdEnd);
  const coolT = t * t * particle.holdColorFactor;
  out.r = lerp(base.r, particle.ember.r, coolT);
  out.g = lerp(base.g, particle.ember.g, coolT);
  out.b = lerp(base.b, particle.ember.b, coolT);
}
