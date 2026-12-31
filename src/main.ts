import './styles.css';
import { AvatarStageRenderer } from './avatar/AvatarRenderer';
import { AudioEngine } from './engine/audio/AudioEngine';
import { FireworkEngine } from './engine/fireworks/FireworkEngine';
import { ShowSequencer } from './engine/fireworks/ShowSequencer';
import { CanopyRenderer } from './engine/scenery/CanopyRenderer';
import { SkyRenderer } from './engine/scenery/SkyRenderer';
import { RoomTransport } from './net/RoomTransport';
import type {
  AvatarProfile,
  FloatingEmote,
  Participant,
  RemoteParticipantState,
  RoomInfo,
  SyncedFireworkPayload,
} from './types/nobar';
import { NobarUI } from './ui/NobarUI';
import { UIController } from './ui/UIController';
import { clamp, lerp, randomRange } from './utils/math';
import { getNextVariedPalette, getPaletteById } from './utils/palettes';

function requireCanvas(id: string): HTMLCanvasElement {
  const el = document.getElementById(id);
  if (!(el instanceof HTMLCanvasElement)) {
    throw new Error(`Missing required canvas #${id}`);
  }
  return el;
}

function bootstrap(): void {
  const skyCanvas = requireCanvas('sky-canvas');
  const fireworksCanvas = requireCanvas('fireworks-canvas');
  const canopyCanvas = requireCanvas('canopy-canvas');
  const avatarCanvas = requireCanvas('avatar-canvas');

  const audio = new AudioEngine();
  const sky = new SkyRenderer(skyCanvas);
  const canopy = new CanopyRenderer(canopyCanvas);
  const avatarStage = new AvatarStageRenderer(avatarCanvas);

  const participants = new Map<string, Participant>();
  const emotes: FloatingEmote[] = [];
  let hasEnteredRoomOnce = false;
  let localPosX = randomRange(0.32, 0.68);
  let localProfile: AvatarProfile | null = null;

  const triggerReaction = (id: string, type: 'cheer' | 'wave', durationMs: number): void => {
    const p = participants.get(id);
    if (!p) return;
    p.reactionType = type;
    p.reactionUntil = Math.max(p.reactionUntil, Date.now() + durationMs);
  };

  const triggerAllCheer = (durationMs: number): void => {
    const until = Date.now() + durationMs;
    for (const p of participants.values()) {
      p.reactionType = 'cheer';
      p.reactionUntil = Math.max(p.reactionUntil, until);
    }
  };

  const spawnFloatingEmote = (participantId: string, emoji: string): void => {
    emotes.push({
      id: `e_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      participantId,
      emoji,
      xOffset: randomRange(-18, 18),
      age: 0,
      life: 1.9,
    });
    if (emotes.length > 36) emotes.shift();
  };

  const upsertParticipant = (remote: RemoteParticipantState): void => {
    const existing = participants.get(remote.id);
    if (existing) {
      existing.profile = { ...remote.profile };
      existing.targetPosX = clamp(remote.posX, 0.06, 0.94);
      return;
    }
    participants.set(remote.id, {
      id: remote.id,
      profile: { ...remote.profile },
      posX: clamp(remote.posX, 0.06, 0.94),
      targetPosX: clamp(remote.posX, 0.06, 0.94),
      facing: 1,
      joinedAt: remote.joinedAt || Date.now(),
      reactionUntil: Date.now() + 1800,
      reactionType: 'wave',
      speechText: '',
      speechUntil: 0,
    });
  };

  const fireworks = new FireworkEngine(fireworksCanvas, {
    onLaunch: (tier, xNorm) => audio.playLaunch(tier, xNorm),
    onBurst: (event, xNorm) => {
      audio.playBurst(event.tier, event.shape, xNorm);
      if (event.tier === 'mega' || event.shape === 'text2027' || event.shape === 'customText') {
        triggerAllCheer(2200);
      }
    },
    onCrackle: (tier, xNorm) => audio.playCrackle(tier, xNorm),
  });
  const sequencer = new ShowSequencer(fireworks);

  let nobarUI: NobarUI | null = null;

  const transport = new RoomTransport({
    onStatusChange: (mode, status) => {
      nobarUI?.setConnectionStatus(mode, status);
    },
    onWelcome: (remoteList, history) => {
      participants.clear();
      for (const r of remoteList) {
        upsertParticipant(r);
      }
      if (localProfile && !participants.has(transport.clientId)) {
        upsertParticipant({
          id: transport.clientId,
          profile: localProfile,
          posX: localPosX,
          joinedAt: Date.now(),
        });
      }
      nobarUI?.setOnlineCount(participants.size);
      for (const msg of history) {
        nobarUI?.appendChatMessage(msg);
      }
    },
    onParticipantJoined: (remote) => {
      const wasPresent = participants.has(remote.id);
      upsertParticipant(remote);
      nobarUI?.setOnlineCount(participants.size);
      if (!wasPresent && remote.id !== transport.clientId) {
        nobarUI?.addSystemMessage(`${remote.profile.nickname} bergabung ke room.`);
      }
    },
    onParticipantUpdated: (id, profile) => {
      const p = participants.get(id);
      if (p) {
        p.profile = { ...profile };
      }
    },
    onParticipantMoved: (id, posX) => {
      const p = participants.get(id);
      if (p) {
        const target = clamp(posX, 0.06, 0.94);
        p.facing = target >= p.posX ? 1 : -1;
        p.targetPosX = target;
      }
    },
    onParticipantLeft: (id) => {
      const leaving = participants.get(id);
      if (!leaving) return;
      participants.delete(id);
      nobarUI?.setOnlineCount(participants.size);
      nobarUI?.addSystemMessage(`${leaving.profile.nickname} meninggalkan room.`);
    },
    onChat: (msg) => {
      nobarUI?.appendChatMessage(msg);
      const speaker = participants.get(msg.senderId);
      if (speaker) {
        speaker.speechText = msg.text;
        speaker.speechUntil = Date.now() + 4600;
      }
    },
    onEmote: (id, emoji) => {
      spawnFloatingEmote(id, emoji);
      triggerReaction(id, 'cheer', 1400);
    },
    onFirework: (payload: SyncedFireworkPayload) => {
      const { width, height } = fireworks.getViewportSize();
      triggerReaction(payload.senderId, 'cheer', 1300);

      if (payload.kind === 'finale') {
        sequencer.triggerGrandFinale();
        nobarUI?.showToast(`${payload.nickname} menyalakan Grand Finale!`);
        return;
      }

      if (payload.kind === 'swipe' && payload.points && payload.points.length > 0) {
        fireworks.launchSwipeBarrage(
          payload.points.map((pt) => ({ x: pt.xNorm * width, y: pt.yNorm * height })),
        );
        return;
      }

      if (payload.kind === 'customText' && payload.customText) {
        fireworks.launch({
          targetX: width * 0.5,
          targetY: height * 0.25,
          startX: width * 0.5,
          tier: 'large',
          shape: 'customText',
          palette: getPaletteById(payload.paletteId) ?? getNextVariedPalette(),
          multiColor: payload.multiColor,
          customText: payload.customText,
        });
        nobarUI?.showToast(`${payload.nickname}: "${payload.customText}"`);
        return;
      }

      fireworks.launch({
        targetX: payload.xNorm !== undefined ? payload.xNorm * width : undefined,
        targetY: payload.yNorm !== undefined ? payload.yNorm * height : undefined,
        tier: payload.tier ?? (payload.kind === 'mega' ? 'mega' : 'medium'),
        shape: payload.shape,
        palette: getPaletteById(payload.paletteId) ?? getNextVariedPalette(),
        multiColor: payload.multiColor,
      });
    },
  });

  const params = new URLSearchParams(window.location.search);
  const initialRoomCode = params.get('room');

  nobarUI = new NobarUI(
    {
      onEnterRoom: (room: RoomInfo, profile: AvatarProfile) => {
        localProfile = { ...profile };
        audio.unlockFromGesture();
        transport.connect(room, profile, localPosX);
        if (!hasEnteredRoomOnce) {
          hasEnteredRoomOnce = true;
          sequencer.startOpeningShow();
        }
      },
      onUpdateProfile: (profile: AvatarProfile) => {
        localProfile = { ...profile };
        const me = participants.get(transport.clientId);
        if (me) {
          me.profile = { ...profile };
        }
        transport.updateProfile(profile);
      },
      onSendChat: (text: string) => {
        transport.sendChat(text);
      },
      onSendEmote: (emoji: string) => {
        spawnFloatingEmote(transport.clientId, emoji);
        triggerReaction(transport.clientId, 'cheer', 1400);
        transport.sendEmote(emoji);
      },
      getLocalClientId: () => transport.clientId,
    },
    initialRoomCode,
  );

  new UIController(fireworks, sequencer, audio, sky, {
    isModalOpen: () => nobarUI?.isModalOpen() ?? false,
    getGroundThresholdY: () => avatarStage.getGroundThresholdY(),
    onLocalFirework: (payload) => {
      triggerReaction(transport.clientId, 'cheer', 1200);
      transport.sendFirework({
        ...payload,
        senderId: transport.clientId,
        nickname: localProfile?.nickname ?? 'Kamu',
      });
    },
    onMeadowWalk: (xNorm) => {
      localPosX = clamp(xNorm, 0.06, 0.94);
      const me = participants.get(transport.clientId);
      if (me) {
        me.facing = localPosX >= me.posX ? 1 : -1;
        me.targetPosX = localPosX;
      }
      transport.sendMove(localPosX);
    },
  });

  audio.tryAutoStart();

  // Smooth 3D depth parallax driven by desktop mouse or mobile tilt
  let targetPx = 0;
  let targetPy = 0;
  let parallaxX = 0;
  let parallaxY = 0;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      targetPx = clamp((e.clientX / Math.max(1, window.innerWidth)) * 2 - 1, -1, 1);
      targetPy = clamp((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1, -1, 1);
    },
    { passive: true },
  );

  window.addEventListener(
    'deviceorientation',
    (e) => {
      if (e.gamma === null || e.beta === null) return;
      targetPx = clamp(e.gamma / 28, -1, 1);
      targetPy = clamp((e.beta - 45) / 28, -1, 1);
    },
    { passive: true },
  );

  const applyResize = (): void => {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    sky.resize(width, height, dpr);
    fireworks.resize(width, height, dpr);
    canopy.resize(width, height, dpr);
    avatarStage.resize(width, height, dpr);
  };

  applyResize();

  let resizeTimer: number | null = null;
  const scheduleResize = (): void => {
    if (resizeTimer !== null) {
      window.clearTimeout(resizeTimer);
    }
    resizeTimer = window.setTimeout(() => {
      applyResize();
      resizeTimer = null;
    }, 150);
  };

  window.addEventListener('resize', scheduleResize);
  window.addEventListener('orientationchange', scheduleResize);

  let lastTimestamp = 0;
  let elapsedSec = 0;
  let paused = document.hidden;

  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (!paused) {
      lastTimestamp = 0;
    }
  });

  const frame = (timestamp: number): void => {
    if (!paused) {
      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
      }
      const rawDt = (timestamp - lastTimestamp) / 1000;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      lastTimestamp = timestamp;
      elapsedSec += dt;

      const smooth = 1 - Math.exp(-4.5 * dt);
      parallaxX = lerp(parallaxX, targetPx, smooth);
      parallaxY = lerp(parallaxY, targetPy, smooth);

      // Smoothly walk chibi avatars horizontally toward target meadow position
      for (const p of participants.values()) {
        const diff = p.targetPosX - p.posX;
        if (Math.abs(diff) > 0.002) {
          const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 0.28);
          p.posX += step;
        } else {
          p.posX = p.targetPosX;
        }
      }

      // Advance floating reaction emotes
      for (let i = emotes.length - 1; i >= 0; i--) {
        emotes[i].age += dt;
        if (emotes[i].age >= emotes[i].life) {
          emotes.splice(i, 1);
        }
      }

      sky.update(dt);
      sequencer.update(dt);
      fireworks.update(dt);
      canopy.update(dt);
      audio.updateAmbience(dt);

      const lights = fireworks.getLightSources();
      const shake = fireworks.getCameraShake();
      sky.render(elapsedSec, lights, parallaxX, parallaxY);
      fireworks.render(dt, parallaxX, parallaxY);
      canopy.render(elapsedSec, lights, shake.x, shake.y, parallaxX, parallaxY);
      avatarStage.render(
        elapsedSec,
        Array.from(participants.values()),
        transport.clientId,
        emotes,
        lights,
        shake.x,
        shake.y,
        parallaxX,
        parallaxY,
      );
    }

    window.requestAnimationFrame(frame);
  };

  window.requestAnimationFrame(frame);
}

bootstrap();
