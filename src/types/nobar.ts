import type { BurstShape, ShellTier } from './fireworks';

export type AvatarGender = 'male' | 'female';

export interface AvatarProfile {
  nickname: string;
  gender: AvatarGender;
  skinTone: string;
  eyeColor?: string;
  hairStyle: string;
  hairColor: string;
  outfitId: string;
  accessoryId: string;
}

export type RoomType = 'public' | 'private';

export interface RoomInfo {
  roomId: string; // 'public' or 'priv-XXXXXX'
  type: RoomType;
  code: string; // '' for public, 'NY27-XXXX' for private
  label: string;
}

export type ReactionType = 'none' | 'cheer' | 'wave';

export interface Participant {
  id: string;
  profile: AvatarProfile;
  posX: number; // normalized [0.06..0.94]
  targetPosX: number;
  facing: -1 | 1;
  joinedAt: number;
  reactionUntil: number;
  reactionType: ReactionType;
  speechText: string;
  speechUntil: number;
}

export interface FloatingEmote {
  id: string;
  participantId: string;
  emoji: string;
  xOffset: number;
  age: number;
  life: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  nickname: string;
  text: string;
  timestamp: number;
  isSystem?: boolean;
}

export type SyncedFireworkKind = 'single' | 'mega' | 'swipe' | 'finale' | 'customText';

export interface SyncedFireworkPayload {
  senderId: string;
  nickname: string;
  kind: SyncedFireworkKind;
  xNorm?: number;
  yNorm?: number;
  tier?: ShellTier;
  shape?: BurstShape;
  paletteId?: string;
  multiColor?: boolean;
  customText?: string;
  points?: Array<{ xNorm: number; yNorm: number }>;
}

export type ConnectionMode = 'cloudflare' | 'local-preview';
export type ConnectionStatus = 'connected' | 'connecting' | 'local';

export interface RemoteParticipantState {
  id: string;
  profile: AvatarProfile;
  posX: number;
  joinedAt: number;
}

export type ClientToServerMessage =
  | { type: 'join'; id: string; profile: AvatarProfile; posX: number }
  | { type: 'update_profile'; profile: AvatarProfile }
  | { type: 'move'; posX: number }
  | { type: 'chat'; text: string }
  | { type: 'emote'; emoji: string }
  | { type: 'firework'; payload: SyncedFireworkPayload }
  | { type: 'ping' };

export type ServerToClientMessage =
  | {
      type: 'welcome';
      yourId: string;
      roomId: string;
      participants: RemoteParticipantState[];
      history: ChatMessage[];
    }
  | { type: 'participant_joined'; participant: RemoteParticipantState }
  | { type: 'participant_updated'; id: string; profile: AvatarProfile }
  | { type: 'participant_moved'; id: string; posX: number }
  | { type: 'participant_left'; id: string }
  | { type: 'chat'; message: ChatMessage }
  | { type: 'emote'; id: string; emoji: string }
  | { type: 'firework'; payload: SyncedFireworkPayload }
  | { type: 'pong' };
