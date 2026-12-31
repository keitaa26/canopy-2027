import type { AvatarGender, AvatarProfile, RoomInfo } from '../types/nobar';

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface HairStyleOption {
  id: string;
  label: string;
  gender: AvatarGender;
}

export type OutfitStyleTag = 'hoodie' | 'varsity' | 'sweater' | 'puffer' | 'cardigan' | 'sailor' | 'coat';

export interface OutfitOption {
  id: string;
  name: string;
  gender: AvatarGender;
  style: OutfitStyleTag;
  primary: string;
  secondary: string;
  accent: string;
  trim: string;
}

export interface AccessoryOption {
  id: string;
  label: string;
  emoji: string;
}

export const SKIN_TONES: readonly ColorOption[] = [
  { id: 'porcelain', label: 'Porcelain', hex: '#ffe3d2' },
  { id: 'peach', label: 'Peach', hex: '#f8cfb4' },
  { id: 'honey', label: 'Warm Honey', hex: '#e5b185' },
  { id: 'tan', label: 'Tan', hex: '#c88c63' },
  { id: 'espresso', label: 'Deep Espresso', hex: '#8d5b3e' },
];

export const HAIR_COLORS: readonly ColorOption[] = [
  { id: 'midnight', label: 'Midnight Black', hex: '#212233' },
  { id: 'chestnut', label: 'Chestnut', hex: '#5c3828' },
  { id: 'caramel', label: 'Caramel', hex: '#a96c40' },
  { id: 'silver', label: 'Ash Silver', hex: '#b8bfd0' },
  { id: 'sakura', label: 'Sakura Pink', hex: '#f29ab4' },
  { id: 'ocean', label: 'Ocean Blue', hex: '#4a85c9' },
  { id: 'lavender', label: 'Lavender', hex: '#9b7ed9' },
];

export const HAIR_STYLES: readonly HairStyleOption[] = [
  { id: 'messy', label: 'Messy', gender: 'male' },
  { id: 'spiky', label: 'Spiky', gender: 'male' },
  { id: 'curtain', label: 'Curtain', gender: 'male' },
  { id: 'fluffy', label: 'Fluffy', gender: 'male' },
  { id: 'long', label: 'Long Wave', gender: 'female' },
  { id: 'twintails', label: 'Twintails', gender: 'female' },
  { id: 'bob', label: 'Cute Bob', gender: 'female' },
  { id: 'ponytail', label: 'Ponytail', gender: 'female' },
];

/**
 * Modular outfit registry.
 * Custom outfits from user reference photos can be added directly to this list
 * with their own palette and style renderer inside AvatarRenderer.ts.
 */
export const DEFAULT_OUTFITS: readonly OutfitOption[] = [
  // Male default outfits
  {
    id: 'm-hoodie',
    name: 'Midnight Hoodie',
    gender: 'male',
    style: 'hoodie',
    primary: '#304368',
    secondary: '#1d2942',
    accent: '#ffd882',
    trim: '#cbd8f0',
  },
  {
    id: 'm-varsity',
    name: 'Varsity Jacket',
    gender: 'male',
    style: 'varsity',
    primary: '#b3384a',
    secondary: '#f2eadc',
    accent: '#ffd882',
    trim: '#2c3142',
  },
  {
    id: 'm-sweater',
    name: 'Cozy Knit',
    gender: 'male',
    style: 'sweater',
    primary: '#3e6e60',
    secondary: '#f0e6d2',
    accent: '#e5a365',
    trim: '#2b4d43',
  },
  {
    id: 'm-puffer',
    name: 'Night Puffer',
    gender: 'male',
    style: 'puffer',
    primary: '#464d68',
    secondary: '#262b3d',
    accent: '#5ce1ff',
    trim: '#181c29',
  },
  // Female default outfits
  {
    id: 'f-hoodie',
    name: 'Pastel Hoodie',
    gender: 'female',
    style: 'hoodie',
    primary: '#e88ea8',
    secondary: '#b85a77',
    accent: '#fff2cf',
    trim: '#ffffff',
  },
  {
    id: 'f-cardigan',
    name: 'Cream Cardigan',
    gender: 'female',
    style: 'cardigan',
    primary: '#efe3cf',
    secondary: '#d99a9e',
    accent: '#ffd882',
    trim: '#8c6e63',
  },
  {
    id: 'f-sailor',
    name: 'Starry Sweater',
    gender: 'female',
    style: 'sailor',
    primary: '#385282',
    secondary: '#f7f3eb',
    accent: '#ff8da1',
    trim: '#ffd882',
  },
  {
    id: 'f-coat',
    name: 'Cozy Trench',
    gender: 'female',
    style: 'coat',
    primary: '#b58a6a',
    secondary: '#694934',
    accent: '#ffe2ad',
    trim: '#f5ebdc',
  },
];

export const ACCESSORIES: readonly AccessoryOption[] = [
  { id: 'none', label: 'Polos', emoji: '✨' },
  { id: 'beanie', label: 'Beanie', emoji: '🧶' },
  { id: 'headphones', label: 'Headset', emoji: '🎧' },
  { id: 'scarf', label: 'Syal', emoji: '🧣' },
  { id: 'cat-ears', label: 'Cat Ears', emoji: '🐱' },
  { id: 'star-clip', label: 'Star Clip', emoji: '⭐' },
];

export const QUICK_EMOTES: readonly string[] = ['🎆', '✨', '❤️', '🥳', '👏'];

const STORAGE_KEY = 'canopy-2027-avatar-profile-v1';

export function getHairStylesForGender(gender: AvatarGender): readonly HairStyleOption[] {
  return HAIR_STYLES.filter((h) => h.gender === gender);
}

export function getOutfitsForGender(gender: AvatarGender): readonly OutfitOption[] {
  return DEFAULT_OUTFITS.filter((o) => o.gender === gender);
}

export function getOutfitById(id: string, gender: AvatarGender): OutfitOption {
  const exact = DEFAULT_OUTFITS.find((o) => o.id === id);
  if (exact) return exact;
  return getOutfitsForGender(gender)[0];
}

export function createDefaultProfile(gender: AvatarGender = 'male', nickname = ''): AvatarProfile {
  return {
    nickname: nickname.trim().slice(0, 16),
    gender,
    skinTone: SKIN_TONES[1].hex,
    hairStyle: gender === 'male' ? 'messy' : 'long',
    hairColor: gender === 'male' ? HAIR_COLORS[0].hex : HAIR_COLORS[1].hex,
    outfitId: gender === 'male' ? 'm-hoodie' : 'f-hoodie',
    accessoryId: 'none',
  };
}

export function loadSavedProfile(): AvatarProfile | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AvatarProfile>;
    if (!parsed || typeof parsed !== 'object') return null;
    const gender: AvatarGender = parsed.gender === 'female' ? 'female' : 'male';
    const base = createDefaultProfile(gender, typeof parsed.nickname === 'string' ? parsed.nickname : '');
    const validSkin = SKIN_TONES.some((s) => s.hex === parsed.skinTone) ? parsed.skinTone! : base.skinTone;
    const validHairColor = HAIR_COLORS.some((c) => c.hex === parsed.hairColor)
      ? parsed.hairColor!
      : base.hairColor;
    const validHairStyle = HAIR_STYLES.some((h) => h.id === parsed.hairStyle && h.gender === gender)
      ? parsed.hairStyle!
      : base.hairStyle;
    const validOutfit = DEFAULT_OUTFITS.some((o) => o.id === parsed.outfitId && o.gender === gender)
      ? parsed.outfitId!
      : base.outfitId;
    const validAcc = ACCESSORIES.some((a) => a.id === parsed.accessoryId)
      ? parsed.accessoryId!
      : 'none';

    return {
      nickname: base.nickname,
      gender,
      skinTone: validSkin,
      hairStyle: validHairStyle,
      hairColor: validHairColor,
      outfitId: validOutfit,
      accessoryId: validAcc,
    };
  } catch {
    return null;
  }
}

export function saveProfile(profile: AvatarProfile): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }
}

export function sanitizeRoomCode(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12);
  return cleaned;
}

export function generatePrivateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `NY27-${suffix}`;
}

export function makePublicRoomInfo(): RoomInfo {
  return {
    roomId: 'public',
    type: 'public',
    code: '',
    label: 'Publik',
  };
}

export function makePrivateRoomInfo(rawCode: string): RoomInfo {
  const code = sanitizeRoomCode(rawCode) || generatePrivateRoomCode();
  return {
    roomId: `priv-${code}`,
    type: 'private',
    code,
    label: code,
  };
}
