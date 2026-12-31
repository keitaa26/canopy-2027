import type {
  AvatarProfile,
  ChatMessage,
  ClientToServerMessage,
  ConnectionMode,
  ConnectionStatus,
  RemoteParticipantState,
  RoomInfo,
  ServerToClientMessage,
  SyncedFireworkPayload,
} from '../types/nobar';

export interface RoomTransportCallbacks {
  onStatusChange: (mode: ConnectionMode, status: ConnectionStatus) => void;
  onWelcome: (
    participants: RemoteParticipantState[],
    history: ChatMessage[],
    roomId: string,
  ) => void;
  onParticipantJoined: (participant: RemoteParticipantState) => void;
  onParticipantUpdated: (id: string, profile: AvatarProfile) => void;
  onParticipantMoved: (id: string, posX: number) => void;
  onParticipantLeft: (id: string) => void;
  onChat: (message: ChatMessage) => void;
  onEmote: (id: string, emoji: string) => void;
  onFirework: (payload: SyncedFireworkPayload) => void;
}

const LOCAL_ID_KEY = 'canopy-2027-client-id-v1';

function getOrCreateClientId(): string {
  try {
    const existing = window.sessionStorage.getItem(LOCAL_ID_KEY);
    if (existing) return existing;
    const id = `u_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
    window.sessionStorage.setItem(LOCAL_ID_KEY, id);
    return id;
  } catch {
    return `u_${Math.random().toString(36).slice(2, 10)}`;
  }
}

type LocalWireEvent =
  | { kind: 'hello'; participant: RemoteParticipantState }
  | { kind: 'hello_ack'; to: string; participant: RemoteParticipantState }
  | { kind: 'update_profile'; id: string; profile: AvatarProfile }
  | { kind: 'move'; id: string; posX: number }
  | { kind: 'leave'; id: string }
  | { kind: 'chat'; message: ChatMessage }
  | { kind: 'emote'; id: string; emoji: string }
  | { kind: 'firework'; payload: SyncedFireworkPayload };

/**
 * Unified room transport for Virtual Nobar:
 * - Uses Cloudflare Workers + Durable Objects WebSocket when VITE_WORKER_URL is configured.
 * - Falls back seamlessly to room-isolated BroadcastChannel so multi-tab local testing
 *   (public vs private room chat, chibi neighbors, synced fireworks) works instantly.
 */
export class RoomTransport {
  public readonly clientId = getOrCreateClientId();
  private readonly callbacks: RoomTransportCallbacks;
  private readonly workerUrl: string;

  private currentRoom: RoomInfo | null = null;
  private currentProfile: AvatarProfile | null = null;
  private currentPosX = 0.5;

  private ws: WebSocket | null = null;
  private reconnectTimer: number | null = null;
  private pingTimer: number | null = null;
  private reconnectAttempts = 0;
  private intentionalClose = false;

  private bc: BroadcastChannel | null = null;

  constructor(callbacks: RoomTransportCallbacks) {
    this.callbacks = callbacks;
    const envUrl = (import.meta.env.VITE_WORKER_URL as string | undefined) ?? '';
    this.workerUrl = envUrl.trim().replace(/\/+$/, '');
  }

  public getMode(): ConnectionMode {
    return this.workerUrl.length > 0 ? 'cloudflare' : 'local-preview';
  }

  public getCurrentRoom(): RoomInfo | null {
    return this.currentRoom;
  }

  public connect(room: RoomInfo, profile: AvatarProfile, posX: number): void {
    this.disconnect();
    this.currentRoom = room;
    this.currentProfile = { ...profile };
    this.currentPosX = posX;
    this.intentionalClose = false;
    this.reconnectAttempts = 0;

    if (this.workerUrl.length > 0) {
      this.connectWebSocket();
    } else {
      this.connectBroadcastChannel();
    }
  }

  public disconnect(): void {
    this.intentionalClose = true;

    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }

    if (this.ws) {
      try {
        this.ws.close(1000, 'Switching room');
      } catch {
        // Ignore close error
      }
      this.ws = null;
    }

    if (this.bc) {
      try {
        const leaveEvt: LocalWireEvent = { kind: 'leave', id: this.clientId };
        this.bc.postMessage(leaveEvt);
        this.bc.close();
      } catch {
        // Ignore BroadcastChannel close error
      }
      this.bc = null;
    }
  }

  public updateProfile(profile: AvatarProfile): void {
    this.currentProfile = { ...profile };
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const msg: ClientToServerMessage = { type: 'update_profile', profile: this.currentProfile };
      this.ws.send(JSON.stringify(msg));
    } else if (this.bc) {
      const evt: LocalWireEvent = {
        kind: 'update_profile',
        id: this.clientId,
        profile: this.currentProfile,
      };
      this.bc.postMessage(evt);
    }
  }

  public sendMove(posX: number): void {
    this.currentPosX = posX;
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const msg: ClientToServerMessage = { type: 'move', posX };
      this.ws.send(JSON.stringify(msg));
    } else if (this.bc) {
      const evt: LocalWireEvent = { kind: 'move', id: this.clientId, posX };
      this.bc.postMessage(evt);
    }
  }

  public sendChat(text: string): ChatMessage | null {
    const cleaned = text.trim().slice(0, 180);
    if (!cleaned || !this.currentProfile) return null;

    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const msg: ClientToServerMessage = { type: 'chat', text: cleaned };
      this.ws.send(JSON.stringify(msg));
      return null; // Server echoes authoritative message to everyone in the room
    }

    const message: ChatMessage = {
      id: `m_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      senderId: this.clientId,
      nickname: this.currentProfile.nickname || 'Kamu',
      text: cleaned,
      timestamp: Date.now(),
    };
    if (this.bc) {
      const evt: LocalWireEvent = { kind: 'chat', message };
      this.bc.postMessage(evt);
    }
    this.callbacks.onChat(message);
    return message;
  }

  public sendEmote(emoji: string): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const msg: ClientToServerMessage = { type: 'emote', emoji };
      this.ws.send(JSON.stringify(msg));
    } else if (this.bc) {
      const evt: LocalWireEvent = { kind: 'emote', id: this.clientId, emoji };
      this.bc.postMessage(evt);
    }
  }

  public sendFirework(payload: SyncedFireworkPayload): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const msg: ClientToServerMessage = { type: 'firework', payload };
      this.ws.send(JSON.stringify(msg));
    } else if (this.bc) {
      const evt: LocalWireEvent = { kind: 'firework', payload };
      this.bc.postMessage(evt);
    }
  }

  private connectWebSocket(): void {
    if (!this.currentRoom || !this.currentProfile) return;

    const wsBase = this.workerUrl
      .replace(/^https:\/\//i, 'wss://')
      .replace(/^http:\/\//i, 'ws://');
    const url = `${wsBase}/ws?room=${encodeURIComponent(this.currentRoom.roomId)}`;

    this.callbacks.onStatusChange('cloudflare', 'connecting');

    try {
      const ws = new WebSocket(url);
      this.ws = ws;

      ws.addEventListener('open', () => {
        this.reconnectAttempts = 0;
        this.callbacks.onStatusChange('cloudflare', 'connected');
        if (this.currentProfile) {
          const joinMsg: ClientToServerMessage = {
            type: 'join',
            id: this.clientId,
            profile: this.currentProfile,
            posX: this.currentPosX,
          };
          ws.send(JSON.stringify(joinMsg));
        }

        if (this.pingTimer !== null) window.clearInterval(this.pingTimer);
        this.pingTimer = window.setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'ping' } satisfies ClientToServerMessage));
          }
        }, 25000);
      });

      ws.addEventListener('message', (event) => {
        if (typeof event.data !== 'string') return;
        try {
          const msg = JSON.parse(event.data) as ServerToClientMessage;
          this.handleServerMessage(msg);
        } catch {
          // Ignore malformed packet
        }
      });

      ws.addEventListener('close', () => {
        if (this.pingTimer !== null) {
          window.clearInterval(this.pingTimer);
          this.pingTimer = null;
        }
        if (this.intentionalClose) return;
        this.callbacks.onStatusChange('cloudflare', 'connecting');
        const delay = Math.min(8000, 1000 * Math.pow(1.6, this.reconnectAttempts++));
        this.reconnectTimer = window.setTimeout(() => {
          if (!this.intentionalClose) {
            this.connectWebSocket();
          }
        }, delay);
      });

      ws.addEventListener('error', () => {
        ws.close();
      });
    } catch {
      this.connectBroadcastChannel();
    }
  }

  private handleServerMessage(msg: ServerToClientMessage): void {
    switch (msg.type) {
      case 'welcome':
        this.callbacks.onWelcome(msg.participants, msg.history, msg.roomId);
        break;
      case 'participant_joined':
        this.callbacks.onParticipantJoined(msg.participant);
        break;
      case 'participant_updated':
        this.callbacks.onParticipantUpdated(msg.id, msg.profile);
        break;
      case 'participant_moved':
        this.callbacks.onParticipantMoved(msg.id, msg.posX);
        break;
      case 'participant_left':
        this.callbacks.onParticipantLeft(msg.id);
        break;
      case 'chat':
        this.callbacks.onChat(msg.message);
        break;
      case 'emote':
        this.callbacks.onEmote(msg.id, msg.emoji);
        break;
      case 'firework':
        if (msg.payload.senderId !== this.clientId) {
          this.callbacks.onFirework(msg.payload);
        }
        break;
      case 'pong':
        break;
    }
  }

  private connectBroadcastChannel(): void {
    if (!this.currentRoom || !this.currentProfile) return;

    this.callbacks.onStatusChange('local-preview', 'local');
    const localSelf: RemoteParticipantState = {
      id: this.clientId,
      profile: { ...this.currentProfile },
      posX: this.currentPosX,
      joinedAt: Date.now(),
    };

    this.callbacks.onWelcome([localSelf], [], this.currentRoom.roomId);

    if (typeof BroadcastChannel === 'undefined') return;

    const channel = new BroadcastChannel(`canopy-2027-room:${this.currentRoom.roomId}`);
    this.bc = channel;

    channel.addEventListener('message', (event: MessageEvent<LocalWireEvent>) => {
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      switch (data.kind) {
        case 'hello':
          if (data.participant.id === this.clientId) return;
          this.callbacks.onParticipantJoined(data.participant);
          if (this.currentProfile) {
            const ack: LocalWireEvent = {
              kind: 'hello_ack',
              to: data.participant.id,
              participant: {
                id: this.clientId,
                profile: { ...this.currentProfile },
                posX: this.currentPosX,
                joinedAt: localSelf.joinedAt,
              },
            };
            channel.postMessage(ack);
          }
          break;
        case 'hello_ack':
          if (data.to === this.clientId && data.participant.id !== this.clientId) {
            this.callbacks.onParticipantJoined(data.participant);
          }
          break;
        case 'update_profile':
          if (data.id !== this.clientId) {
            this.callbacks.onParticipantUpdated(data.id, data.profile);
          }
          break;
        case 'move':
          if (data.id !== this.clientId) {
            this.callbacks.onParticipantMoved(data.id, data.posX);
          }
          break;
        case 'leave':
          if (data.id !== this.clientId) {
            this.callbacks.onParticipantLeft(data.id);
          }
          break;
        case 'chat':
          if (data.message.senderId !== this.clientId) {
            this.callbacks.onChat(data.message);
          }
          break;
        case 'emote':
          if (data.id !== this.clientId) {
            this.callbacks.onEmote(data.id, data.emoji);
          }
          break;
        case 'firework':
          if (data.payload.senderId !== this.clientId) {
            this.callbacks.onFirework(data.payload);
          }
          break;
      }
    });

    const hello: LocalWireEvent = { kind: 'hello', participant: localSelf };
    channel.postMessage(hello);

    window.addEventListener(
      'beforeunload',
      () => {
        try {
          channel.postMessage({ kind: 'leave', id: this.clientId } satisfies LocalWireEvent);
        } catch {
          // Ignore unload send error
        }
      },
      { once: true },
    );
  }
}
