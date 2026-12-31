import type { BurstShape, IFireworkEmitter, ISkyInteractor, ShellTier } from '../types/fireworks';
import type { SyncedFireworkPayload } from '../types/nobar';
import { pickRandom } from '../utils/math';
import { getNextVariedPalette } from '../utils/palettes';
import type { AudioEngine } from '../engine/audio/AudioEngine';
import type { ShowSequencer } from '../engine/fireworks/ShowSequencer';

export type RendererQualityMode = 'ultra' | 'balanced' | 'mobile' | '2d';

export interface UIControllerHooks {
  isModalOpen: () => boolean;
  getGroundThresholdY: () => number;
  isMeadowHit?: (clientX: number, clientY: number) => boolean;
  resolveMeadowWalkX?: (clientX: number, clientY: number) => number | null;
  getQualityMode?: () => RendererQualityMode;
  onSelectQualityMode?: (mode: RendererQualityMode) => void;
  onLocalFirework: (payload: Omit<SyncedFireworkPayload, 'senderId' | 'nickname'>) => void;
  onMeadowWalk: (xNorm: number) => void;
}

const TAP_SHAPES: readonly BurstShape[] = [
  'peony',
  'chrysanthemum',
  'willow',
  'ring',
  'crossette',
  'palm',
  'heart',
  'star',
  'flower',
  'waterfall',
];
const HERO_SHAPES: readonly BurstShape[] = [
  'chrysanthemum',
  'willow',
  'palm',
  'ring',
  'crossette',
  'heart',
  'star',
  'flower',
  'waterfall',
];
const HOLD_THRESHOLD_MS = 300;
const IDLE_DIM_MS = 3500;
const SWIPE_MIN_DIST = 95;
const SWIPE_MAX_MS = 550;

export class UIController {
  private readonly engine: IFireworkEmitter;
  private readonly sequencer: ShowSequencer;
  private readonly audio: AudioEngine;
  private readonly sky: ISkyInteractor;
  private readonly hooks: UIControllerHooks;

  private readonly stage: HTMLElement;
  private readonly toolbar: HTMLElement;
  private readonly chargeRing: HTMLElement;
  private readonly launchHint: HTMLElement;

  private readonly btnSound: HTMLButtonElement;
  private readonly soundLabel: HTMLElement;
  private readonly iconSoundOff: Element;
  private readonly iconSoundOn: Element;

  private readonly btnFinale: HTMLButtonElement;
  private readonly btnPace: HTMLButtonElement;
  private readonly paceLabel: HTMLElement;
  private readonly btnText: HTMLButtonElement;
  private readonly textPopover: HTMLElement;
  private readonly customTextInput: HTMLInputElement;
  private readonly btnLaunchText: HTMLButtonElement;
  private readonly btnQuality: HTMLButtonElement;
  private readonly qualityLabel: HTMLElement;
  private readonly qualityPopover: HTMLElement;
  private readonly btnHideUi: HTMLButtonElement;
  private readonly btnRestoreUi: HTMLButtonElement;

  private activePointerId: number | null = null;
  private pointerDownTime = 0;
  private pointerDownX = 0;
  private pointerDownY = 0;
  private pointerX = 0;
  private pointerY = 0;
  private swipePoints: Array<{ x: number; y: number }> = [];
  private chargeTimer: number | null = null;
  private isChargingHero = false;
  private startedOnMeadow = false;

  private idleTimer: number | null = null;
  private hintTimer: number | null = null;
  private finaleFlashTimer: number | null = null;
  private lastSparkleMs = 0;
  private lastMoveX = 0;
  private lastMoveY = 0;
  private hasMoveSample = false;

  constructor(
    engine: IFireworkEmitter,
    sequencer: ShowSequencer,
    audio: AudioEngine,
    sky: ISkyInteractor,
    hooks: UIControllerHooks,
  ) {
    this.engine = engine;
    this.sequencer = sequencer;
    this.audio = audio;
    this.sky = sky;
    this.hooks = hooks;

    this.stage = this.requireElement('stage');
    this.toolbar = this.requireElement('toolbar');
    this.chargeRing = this.requireElement('charge-ring');
    this.launchHint = this.requireElement('launch-hint');

    this.btnSound = this.requireElement<HTMLButtonElement>('btn-sound');
    this.soundLabel = this.requireElement('sound-label');
    this.iconSoundOff = this.requireElement('icon-sound-off');
    this.iconSoundOn = this.requireElement('icon-sound-on');

    this.btnFinale = this.requireElement<HTMLButtonElement>('btn-finale');
    this.btnPace = this.requireElement<HTMLButtonElement>('btn-pace');
    this.paceLabel = this.requireElement('pace-label');
    this.btnText = this.requireElement<HTMLButtonElement>('btn-text');
    this.textPopover = this.requireElement('text-popover');
    this.customTextInput = this.requireElement<HTMLInputElement>('custom-text-input');
    this.btnLaunchText = this.requireElement<HTMLButtonElement>('btn-launch-text');
    this.btnQuality = this.requireElement<HTMLButtonElement>('btn-quality');
    this.qualityLabel = this.requireElement('quality-label');
    this.qualityPopover = this.requireElement('quality-popover');
    this.btnHideUi = this.requireElement<HTMLButtonElement>('btn-hide-ui');
    this.btnRestoreUi = this.requireElement<HTMLButtonElement>('restore-ui-btn');

    this.audio.setOnStateChange((active) => this.updateSoundUI(active));
    this.updateSoundUI(this.audio.isActive());
    this.syncQualityUI(this.hooks.getQualityMode?.() ?? 'ultra');

    this.bindEvents();
    this.resetIdleTimer();
  }

  private requireElement<T extends HTMLElement = HTMLElement>(id: string): T {
    const el = document.getElementById(id);
    if (!el) {
      throw new Error(`Missing required UI element #${id}`);
    }
    return el as T;
  }

  private bindEvents(): void {
    this.stage.addEventListener('pointerdown', this.handleStagePointerDown);
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerup', this.handlePointerUp);
    window.addEventListener('pointercancel', this.handlePointerCancel);

    this.toolbar.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      this.wakeToolbar();
    });
    this.toolbar.addEventListener('pointerenter', () => this.wakeToolbar());

    this.textPopover.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.qualityPopover.addEventListener('pointerdown', (e) => e.stopPropagation());

    this.btnSound.addEventListener('click', (e) => {
      e.stopPropagation();
      const active = this.audio.toggleMute();
      this.updateSoundUI(active);
      this.fadeHint();
      this.resetIdleTimer();
    });

    this.btnFinale.addEventListener('click', (e) => {
      e.stopPropagation();
      const active = this.audio.unlockFromGesture();
      this.updateSoundUI(active);
      this.sequencer.triggerGrandFinale();
      this.hooks.onLocalFirework({ kind: 'finale' });
      this.fadeHint();
      this.btnFinale.classList.add('is-bursting');
      if (this.finaleFlashTimer !== null) {
        window.clearTimeout(this.finaleFlashTimer);
      }
      this.finaleFlashTimer = window.setTimeout(() => {
        this.btnFinale.classList.remove('is-bursting');
      }, 1200);
      this.resetIdleTimer();
    });

    this.btnPace.addEventListener('click', (e) => {
      e.stopPropagation();
      const nextPace = this.sequencer.getPace() === 'normal' ? 'calm' : 'normal';
      this.sequencer.setPace(nextPace);
      const isCalm = nextPace === 'calm';
      this.paceLabel.textContent = isCalm ? 'Calm' : 'Normal';
      this.btnPace.setAttribute('aria-pressed', String(isCalm));
      this.btnPace.classList.toggle('is-active', isCalm);
      this.resetIdleTimer();
    });

    this.btnText.addEventListener('click', (e) => {
      e.stopPropagation();
      this.setQualityPopoverOpen(false);
      const opening = this.textPopover.classList.contains('is-hidden');
      this.setTextPopoverOpen(opening);
      this.fadeHint();
      this.resetIdleTimer();
    });

    this.btnQuality.addEventListener('click', (e) => {
      e.stopPropagation();
      this.setTextPopoverOpen(false);
      const opening = this.qualityPopover.classList.contains('is-hidden');
      this.setQualityPopoverOpen(opening);
      this.fadeHint();
      this.resetIdleTimer();
    });

    this.qualityPopover.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = (e.target as Element | null)?.closest('[data-quality-mode]');
      if (!(target instanceof HTMLElement)) return;
      const mode = target.dataset.qualityMode as RendererQualityMode | undefined;
      if (!mode) return;
      this.syncQualityUI(mode);
      this.setQualityPopoverOpen(false);
      this.hooks.onSelectQualityMode?.(mode);
      this.resetIdleTimer();
    });

    this.btnLaunchText.addEventListener('click', (e) => {
      e.stopPropagation();
      this.submitCustomText();
    });

    this.customTextInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.submitCustomText();
      } else if (e.key === 'Escape') {
        this.setTextPopoverOpen(false);
      }
    });

    this.btnHideUi.addEventListener('click', (e) => {
      e.stopPropagation();
      this.setTextPopoverOpen(false);
      this.setQualityPopoverOpen(false);
      this.setUiHidden(true);
    });

    this.btnRestoreUi.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.btnRestoreUi.addEventListener('click', (e) => {
      e.stopPropagation();
      this.setUiHidden(false);
    });

    window.addEventListener('keydown', this.handleKeyDown);
  }

  private setTextPopoverOpen(open: boolean): void {
    this.textPopover.classList.toggle('is-hidden', !open);
    this.btnText.setAttribute('aria-expanded', String(open));
    this.btnText.classList.toggle('is-active', open);
    if (open) {
      window.setTimeout(() => this.customTextInput.focus(), 40);
    } else {
      this.customTextInput.blur();
    }
  }

  private setQualityPopoverOpen(open: boolean): void {
    this.qualityPopover.classList.toggle('is-hidden', !open);
    this.btnQuality.setAttribute('aria-expanded', String(open));
    this.btnQuality.classList.toggle('is-active', open);
    if (open && this.hooks.getQualityMode) {
      this.syncQualityUI(this.hooks.getQualityMode());
    }
  }

  public syncQualityUI(mode: RendererQualityMode): void {
    const labels: Record<RendererQualityMode, string> = {
      ultra: '3D Ultra',
      balanced: '3D Bal',
      mobile: '3D Mob',
      '2d': '2D',
    };
    this.qualityLabel.textContent = labels[mode];
    const buttons = this.qualityPopover.querySelectorAll<HTMLElement>('[data-quality-mode]');
    for (const btn of buttons) {
      btn.classList.toggle('is-active', btn.dataset.qualityMode === mode);
    }
  }

  private submitCustomText(): void {
    const text = this.customTextInput.value.trim();
    if (!text) {
      this.customTextInput.focus();
      return;
    }

    const active = this.audio.unlockFromGesture();
    this.updateSoundUI(active);
    const { width, height } = this.engine.getViewportSize();
    const palette = getNextVariedPalette();
    const multiColor = Math.random() < 0.4;

    this.engine.launch({
      targetX: width * 0.5,
      targetY: height * 0.25,
      startX: width * 0.5,
      tier: 'large',
      shape: 'customText',
      palette,
      multiColor,
      customText: text,
    });
    this.hooks.onLocalFirework({
      kind: 'customText',
      paletteId: palette.id,
      multiColor,
      customText: text,
    });
    this.audio.playShimmerChime();
    this.customTextInput.value = '';
    this.setTextPopoverOpen(false);
    this.resetIdleTimer();
  }

  private handleStagePointerDown = (e: PointerEvent): void => {
    if (this.hooks.isModalOpen()) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    if (!this.textPopover.classList.contains('is-hidden')) {
      this.setTextPopoverOpen(false);
    }
    if (!this.qualityPopover.classList.contains('is-hidden')) {
      this.setQualityPopoverOpen(false);
    }

    this.wakeToolbar();
    this.fadeHint();

    const active = this.audio.unlockFromGesture();
    this.updateSoundUI(active);

    if (this.activePointerId !== null) return;
    this.activePointerId = e.pointerId;
    this.pointerDownTime = performance.now();
    this.pointerDownX = e.clientX;
    this.pointerDownY = e.clientY;
    this.pointerX = e.clientX;
    this.pointerY = e.clientY;
    this.swipePoints = [{ x: e.clientX, y: e.clientY }];
    this.isChargingHero = false;
    this.startedOnMeadow = this.hooks.isMeadowHit
      ? this.hooks.isMeadowHit(e.clientX, e.clientY)
      : e.clientY >= this.hooks.getGroundThresholdY();

    if (this.startedOnMeadow) {
      return; // Tapping the meadow walks the chibi avatar instead of charging a shell
    }

    this.clearChargeTimer();
    this.chargeTimer = window.setTimeout(() => {
      const moved = Math.hypot(this.pointerX - this.pointerDownX, this.pointerY - this.pointerDownY);
      if (moved > 32) return;
      this.isChargingHero = true;
      this.positionChargeRing(this.pointerX, this.pointerY);
      this.chargeRing.classList.remove('is-charging');
      void this.chargeRing.offsetWidth;
      this.chargeRing.classList.add('is-charging');
    }, HOLD_THRESHOLD_MS);
  };

  private handlePointerMove = (e: PointerEvent): void => {
    if (this.hooks.isModalOpen()) return;
    this.wakeToolbar();
    if (this.activePointerId === e.pointerId) {
      this.pointerX = e.clientX;
      this.pointerY = e.clientY;
      const last = this.swipePoints[this.swipePoints.length - 1];
      if (!last || Math.hypot(e.clientX - last.x, e.clientY - last.y) >= 24) {
        this.swipePoints.push({ x: e.clientX, y: e.clientY });
        if (this.swipePoints.length > 14) {
          this.swipePoints.shift();
        }
      }
      if (this.isChargingHero) {
        this.positionChargeRing(this.pointerX, this.pointerY);
      }
    }

    const target = e.target as Element | null;
    if (
      target &&
      (this.toolbar.contains(target) ||
        this.textPopover.contains(target) ||
        this.qualityPopover.contains(target))
    ) {
      this.hasMoveSample = false;
      return;
    }

    const nowMs = performance.now();
    const overMeadow = this.hooks.isMeadowHit
      ? this.hooks.isMeadowHit(e.clientX, e.clientY)
      : e.clientY >= this.hooks.getGroundThresholdY();
    if (nowMs - this.lastSparkleMs >= 28 && !overMeadow) {
      const vx = this.hasMoveSample ? (e.clientX - this.lastMoveX) * 14 : 0;
      const vy = this.hasMoveSample ? (e.clientY - this.lastMoveY) * 14 : 0;
      this.engine.spawnCursorSparkle(e.clientX, e.clientY, vx, vy);
      this.lastSparkleMs = nowMs;
      this.lastMoveX = e.clientX;
      this.lastMoveY = e.clientY;
      this.hasMoveSample = true;
    }
  };

  private handlePointerUp = (e: PointerEvent): void => {
    if (this.activePointerId !== e.pointerId) return;

    const heldMs = performance.now() - this.pointerDownTime;
    const dragDist = Math.hypot(e.clientX - this.pointerDownX, e.clientY - this.pointerDownY);
    const isSwipe = !this.isChargingHero && dragDist >= SWIPE_MIN_DIST && heldMs < SWIPE_MAX_MS;
    const isHero = this.isChargingHero || (!isSwipe && heldMs >= HOLD_THRESHOLD_MS);
    const swipePath = this.swipePoints.slice();
    const x = e.clientX;
    const y = e.clientY;
    const startedOnMeadow = this.startedOnMeadow;
    const { width, height } = this.engine.getViewportSize();

    this.resetPointerState();

    // Tapping the foreground meadow walks/hops your chibi next to a friend!
    if (startedOnMeadow && !isSwipe) {
      const walkX =
        this.hooks.resolveMeadowWalkX?.(x, y) ??
        Math.max(0.06, Math.min(0.94, x / Math.max(1, width)));
      this.hooks.onMeadowWalk(walkX);
      if (Math.random() < 0.4) {
        this.sky.releaseLantern(x);
      }
      return;
    }

    if (isSwipe) {
      this.engine.launchSwipeBarrage(swipePath);
      this.hooks.onLocalFirework({
        kind: 'swipe',
        points: swipePath.map((p) => ({
          xNorm: p.x / Math.max(1, width),
          yNorm: p.y / Math.max(1, height),
        })),
      });
      this.audio.playShimmerChime();
      this.engine.spawnTapRipple(x, y);
      return;
    }

    this.engine.spawnTapRipple(x, y);
    this.sky.pulseNearbyLanterns(x, y);
    const palette = getNextVariedPalette();

    if (isHero) {
      const shape = pickRandom(HERO_SHAPES);
      const multiColor = Math.random() < 0.7;
      this.engine.launch({
        targetX: x,
        targetY: y,
        tier: 'mega',
        shape,
        palette,
        multiColor,
      });
      this.hooks.onLocalFirework({
        kind: 'mega',
        xNorm: x / Math.max(1, width),
        yNorm: y / Math.max(1, height),
        tier: 'mega',
        shape,
        paletteId: palette.id,
        multiColor,
      });
    } else {
      const shape = pickRandom(TAP_SHAPES);
      const roll = Math.random();
      const tier: ShellTier = roll < 0.3 ? 'small' : roll < 0.75 ? 'medium' : 'large';
      const multiColor = Math.random() < 0.45;
      this.engine.launch({
        targetX: x,
        targetY: y,
        tier,
        shape,
        palette,
        multiColor,
      });
      this.hooks.onLocalFirework({
        kind: 'single',
        xNorm: x / Math.max(1, width),
        yNorm: y / Math.max(1, height),
        tier,
        shape,
        paletteId: palette.id,
        multiColor,
      });
    }
  };

  private handlePointerCancel = (e: PointerEvent): void => {
    if (this.activePointerId === e.pointerId) {
      this.resetPointerState();
    }
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (this.hooks.isModalOpen()) return;
    if (e.key === 'h' || e.key === 'H') {
      this.setTextPopoverOpen(false);
      this.setQualityPopoverOpen(false);
      this.setUiHidden(!document.body.classList.contains('ui-hidden'));
    } else if (e.key === 'Escape') {
      if (!this.qualityPopover.classList.contains('is-hidden')) {
        this.setQualityPopoverOpen(false);
      } else if (document.body.classList.contains('ui-hidden')) {
        this.setUiHidden(false);
      }
    }
  };

  private positionChargeRing(x: number, y: number): void {
    this.chargeRing.style.left = `${x}px`;
    this.chargeRing.style.top = `${y}px`;
  }

  private clearChargeTimer(): void {
    if (this.chargeTimer !== null) {
      window.clearTimeout(this.chargeTimer);
      this.chargeTimer = null;
    }
  }

  private resetPointerState(): void {
    this.activePointerId = null;
    this.isChargingHero = false;
    this.startedOnMeadow = false;
    this.swipePoints = [];
    this.clearChargeTimer();
    this.chargeRing.classList.remove('is-charging');
  }

  private updateSoundUI(active: boolean): void {
    this.btnSound.setAttribute('aria-pressed', String(active));
    this.btnSound.classList.toggle('is-active', active);
    this.soundLabel.textContent = active ? 'Sound' : 'Muted';
    this.iconSoundOn.classList.toggle('is-hidden', !active);
    this.iconSoundOff.classList.toggle('is-hidden', active);
  }

  private setUiHidden(hidden: boolean): void {
    document.body.classList.toggle('ui-hidden', hidden);
    if (!hidden) {
      this.wakeToolbar();
    }
  }

  private wakeToolbar(): void {
    this.toolbar.classList.remove('is-idle');
    this.resetIdleTimer();
  }

  private resetIdleTimer(): void {
    if (this.idleTimer !== null) {
      window.clearTimeout(this.idleTimer);
    }
    this.idleTimer = window.setTimeout(() => {
      if (this.textPopover.classList.contains('is-hidden')) {
        this.toolbar.classList.add('is-idle');
      }
    }, IDLE_DIM_MS);
  }

  private fadeHint(): void {
    this.launchHint.classList.add('is-faded');
    if (this.hintTimer !== null) {
      window.clearTimeout(this.hintTimer);
      this.hintTimer = null;
    }
  }
}
