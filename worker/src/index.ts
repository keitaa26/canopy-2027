import { DurableObject } from 'cloudflare:workers';

export interface Env {
  NOBAR_ROOMS: DurableObjectNamespace<NobarRoom>;
}

interface AvatarProfile {
  nickname: string;
  gender: 'male' | 'female';
  skinTone: string;
  eyeColor?: string;
  hairStyle: string;
  hairColor: string;
  outfitId: string;
  accessoryId: string;
}

interface SocketAttachment {
  id: string;
  profile: AvatarProfile;
  posX: number;
  joinedAt: number;
  lastChatMs: number;
  lastFireworkMs: number;
}

interface ChatMessage {
  id: string;
  senderId: string;
  nickname: string;
  text: string;
  timestamp: number;
}

type ClientMessage =
  | { type: 'join'; id: string; profile: AvatarProfile; posX: number }
  | { type: 'update_profile'; profile: AvatarProfile }
  | { type: 'move'; posX: number }
  | { type: 'chat'; text: string }
  | { type: 'emote'; emoji: string }
  | { type: 'firework'; payload: Record<string, unknown> }
  | { type: 'ping' };

const MAX_HISTORY = 40;
const MAX_CHAT_LEN = 180;
const MAX_NICK_LEN = 16;

function sanitizeRoomKey(raw: string | null): string {
  if (!raw || raw === 'public') return 'public';
  const cleaned = raw.trim().slice(0, 24);
  if (cleaned === 'public') return 'public';
  const privMatch = cleaned.match(/^priv-([A-Za-z0-9-]{2,16})$/);
  if (privMatch) return `priv-${privMatch[1].toUpperCase()}`;
  const fallback = cleaned.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12);
  return fallback ? `priv-${fallback}` : 'public';
}

function sanitizeProfile(raw: Partial<AvatarProfile> | undefined): AvatarProfile {
  const gender: 'male' | 'female' = raw?.gender === 'female' ? 'female' : 'male';
  const nickname = String(raw?.nickname ?? 'Tamu')
    .replace(/[\r\n\t]/g, ' ')
    .trim()
    .slice(0, MAX_NICK_LEN) || 'Tamu';
  return {
    nickname,
    gender,
    skinTone: typeof raw?.skinTone === 'string' ? raw.skinTone.slice(0, 16) : '#f8cfb4',
    eyeColor: typeof raw?.eyeColor === 'string' ? raw.eyeColor.slice(0, 16) : '#3b2a26',
    hairStyle: typeof raw?.hairStyle === 'string' ? raw.hairStyle.slice(0, 24) : gender === 'male' ? 'messy' : 'long',
    hairColor: typeof raw?.hairColor === 'string' ? raw.hairColor.slice(0, 16) : '#212233',
    outfitId: typeof raw?.outfitId === 'string' ? raw.outfitId.slice(0, 24) : gender === 'male' ? 'm-hoodie' : 'f-hoodie',
    accessoryId: typeof raw?.accessoryId === 'string' ? raw.accessoryId.slice(0, 24) : 'none',
  };
}

function clampPosX(value: unknown): number {
  const num = typeof value === 'number' && Number.isFinite(value) ? value : 0.5;
  return Math.max(0.06, Math.min(0.94, num));
}

function corsHeaders(): HeadersInit {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

export class NobarRoom extends DurableObject<Env> {
  private roomKey = 'public';

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS messages (
          id TEXT PRIMARY KEY,
          sender_id TEXT NOT NULL,
          nickname TEXT NOT NULL,
          text TEXT NOT NULL,
          timestamp INTEGER NOT NULL
        )
      `);
      this.ctx.storage.sql.exec(`
        CREATE INDEX IF NOT EXISTS idx_messages_ts ON messages (timestamp)
      `);
    });
  }

  async fetch(request: Request): Promise<Response> {
    const upgradeHeader = request.headers.get('Upgrade');
    if (upgradeHeader !== 'websocket') {
      return new Response('Expected WebSocket upgrade', { status: 426, headers: corsHeaders() });
    }

    const url = new URL(request.url);
    this.roomKey = sanitizeRoomKey(url.searchParams.get('room'));

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];

    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  private getRecentHistory(): ChatMessage[] {
    const rows = this.ctx.storage.sql
      .exec<{ id: string; sender_id: string; nickname: string; text: string; timestamp: number }>(
        `SELECT id, sender_id, nickname, text, timestamp
         FROM messages
         ORDER BY timestamp DESC
         LIMIT ?`,
        MAX_HISTORY,
      )
      .toArray();

    return rows.reverse().map((r) => ({
      id: r.id,
      senderId: r.sender_id,
      nickname: r.nickname,
      text: r.text,
      timestamp: r.timestamp,
    }));
  }

  private persistMessage(msg: ChatMessage): void {
    this.ctx.storage.sql.exec(
      `INSERT INTO messages (id, sender_id, nickname, text, timestamp) VALUES (?, ?, ?, ?, ?)`,
      msg.id,
      msg.senderId,
      msg.nickname,
      msg.text,
      msg.timestamp,
    );
    // Keep only latest MAX_HISTORY messages per room
    this.ctx.storage.sql.exec(
      `DELETE FROM messages WHERE id NOT IN (
         SELECT id FROM messages ORDER BY timestamp DESC LIMIT ?
       )`,
      MAX_HISTORY,
    );
  }

  private broadcast(payload: unknown, exclude?: WebSocket): void {
    const encoded = JSON.stringify(payload);
    const sockets = this.ctx.getWebSockets();
    for (const sock of sockets) {
      if (exclude && sock === exclude) continue;
      try {
        sock.send(encoded);
      } catch {
        // Socket likely already closed
      }
    }
  }

  private getActiveParticipants(): Array<{
    id: string;
    profile: AvatarProfile;
    posX: number;
    joinedAt: number;
  }> {
    const list: Array<{
      id: string;
      profile: AvatarProfile;
      posX: number;
      joinedAt: number;
    }> = [];
    for (const sock of this.ctx.getWebSockets()) {
      const att = sock.deserializeAttachment() as SocketAttachment | null;
      if (att && att.id) {
        list.push({
          id: att.id,
          profile: att.profile,
          posX: att.posX,
          joinedAt: att.joinedAt,
        });
      }
    }
    return list;
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message !== 'string') return;
    let parsed: ClientMessage;
    try {
      parsed = JSON.parse(message) as ClientMessage;
    } catch {
      return;
    }

    if (!parsed || typeof parsed !== 'object') return;

    if (parsed.type === 'ping') {
      try {
        ws.send(JSON.stringify({ type: 'pong' }));
      } catch {
        // ignore
      }
      return;
    }

    if (parsed.type === 'join') {
      const id =
        typeof parsed.id === 'string' && parsed.id.length <= 48
          ? parsed.id
          : `u_${crypto.randomUUID().slice(0, 8)}`;
      const profile = sanitizeProfile(parsed.profile);
      const posX = clampPosX(parsed.posX);
      const attachment: SocketAttachment = {
        id,
        profile,
        posX,
        joinedAt: Date.now(),
        lastChatMs: 0,
        lastFireworkMs: 0,
      };
      ws.serializeAttachment(attachment);

      // Send authoritative room state + isolated chat history
      ws.send(
        JSON.stringify({
          type: 'welcome',
          yourId: id,
          roomId: this.roomKey,
          participants: this.getActiveParticipants(),
          history: this.getRecentHistory(),
        }),
      );

      // Notify everyone else in this room
      this.broadcast(
        {
          type: 'participant_joined',
          participant: {
            id,
            profile,
            posX,
            joinedAt: attachment.joinedAt,
          },
        },
        ws,
      );
      return;
    }

    const att = ws.deserializeAttachment() as SocketAttachment | null;
    if (!att) return;

    if (parsed.type === 'update_profile') {
      const profile = sanitizeProfile(parsed.profile);
      att.profile = profile;
      ws.serializeAttachment(att);
      this.broadcast({ type: 'participant_updated', id: att.id, profile }, ws);
      return;
    }

    if (parsed.type === 'move') {
      const posX = clampPosX(parsed.posX);
      att.posX = posX;
      ws.serializeAttachment(att);
      this.broadcast({ type: 'participant_moved', id: att.id, posX }, ws);
      return;
    }

    if (parsed.type === 'chat') {
      const now = Date.now();
      if (now - att.lastChatMs < 350) return; // gentle rate limit
      const text = String(parsed.text ?? '').replace(/[\r\n]/g, ' ').trim().slice(0, MAX_CHAT_LEN);
      if (!text) return;

      att.lastChatMs = now;
      ws.serializeAttachment(att);

      const chatMsg: ChatMessage = {
        id: `m_${now.toString(36)}_${crypto.randomUUID().slice(0, 6)}`,
        senderId: att.id,
        nickname: att.profile.nickname,
        text,
        timestamp: now,
      };
      this.persistMessage(chatMsg);
      this.broadcast({ type: 'chat', message: chatMsg });
      return;
    }

    if (parsed.type === 'emote') {
      const emoji = String(parsed.emoji ?? '').trim().slice(0, 8);
      if (!emoji) return;
      this.broadcast({ type: 'emote', id: att.id, emoji }, ws);
      return;
    }

    if (parsed.type === 'firework') {
      const now = Date.now();
      if (now - att.lastFireworkMs < 110) return; // prevent flood
      att.lastFireworkMs = now;
      ws.serializeAttachment(att);

      const payload = parsed.payload;
      if (!payload || typeof payload !== 'object') return;
      this.broadcast(
        {
          type: 'firework',
          payload: {
            ...payload,
            senderId: att.id,
            nickname: att.profile.nickname,
          },
        },
        ws,
      );
    }
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    const att = ws.deserializeAttachment() as SocketAttachment | null;
    if (att?.id) {
      this.broadcast({ type: 'participant_left', id: att.id }, ws);
    }
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    const att = ws.deserializeAttachment() as SocketAttachment | null;
    if (att?.id) {
      this.broadcast({ type: 'participant_left', id: att.id }, ws);
    }
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    if (url.pathname === '/health') {
      return Response.json(
        { ok: true, service: 'canopy-2027-rooms' },
        { headers: corsHeaders() },
      );
    }

    if (url.pathname === '/ws') {
      const roomKey = sanitizeRoomKey(url.searchParams.get('room'));
      const stub = env.NOBAR_ROOMS.getByName(roomKey);
      return stub.fetch(request);
    }

    return new Response('Canopy 2027 Nobar Rooms Worker', {
      status: 200,
      headers: corsHeaders(),
    });
  },
};
