import type { BurstShape, ShellTier, SpatialPos3D } from '../../types/fireworks';
import { clamp, lerp, randomInt, randomRange } from '../../utils/math';

interface WebkitWindow extends Window {
  webkitAudioContext?: typeof AudioContext;
}

/**
 * Pure procedural Web Audio API synthesizer for fireworks:
 * - Sweeping bandpass launch whooshes
 * - Distance-delayed low-frequency bass booms + lowpass noise thump
 * - Staggered highpass crackle/crossette pops
 * - Master DynamicsCompressorNode limiter to prevent clipping during salvos
 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private muted = false;
  private userExplicitlyMuted = false;
  private unlocked = false;
  private unlockListenersAttached = false;
  private onStateChange: ((active: boolean) => void) | null = null;

  private lastLaunchMs = 0;
  private lastBurstMs = 0;
  private lastCrackleMs = 0;
  private ambienceStarted = false;
  private cricketTimer = 2.8;
  private listenerPos: SpatialPos3D = { x: 0, y: 3.2, z: 18 };

  public setOnStateChange(cb: (active: boolean) => void): void {
    this.onStateChange = cb;
  }

  private notifyState(): void {
    this.onStateChange?.(this.isActive());
  }

  private handleAutoUnlockGesture = (): void => {
    if (!this.ctx || this.muted || this.ctx.state === 'running') {
      if (this.ctx?.state === 'running') {
        this.detachUnlockListeners();
      }
      return;
    }
    void this.ctx
      .resume()
      .then(() => {
        if (this.ctx?.state === 'running') {
          this.detachUnlockListeners();
        }
        this.notifyState();
      })
      .catch(() => {
        this.notifyState();
      });
  };

  private attachUnlockListeners(): void {
    if (this.unlockListenersAttached) return;
    this.unlockListenersAttached = true;
    const opts: AddEventListenerOptions = { capture: true, passive: true };
    window.addEventListener('pointerdown', this.handleAutoUnlockGesture, opts);
    window.addEventListener('touchstart', this.handleAutoUnlockGesture, opts);
    window.addEventListener('keydown', this.handleAutoUnlockGesture, opts);
    window.addEventListener('click', this.handleAutoUnlockGesture, opts);
  }

  private detachUnlockListeners(): void {
    if (!this.unlockListenersAttached) return;
    this.unlockListenersAttached = false;
    window.removeEventListener('pointerdown', this.handleAutoUnlockGesture, true);
    window.removeEventListener('touchstart', this.handleAutoUnlockGesture, true);
    window.removeEventListener('keydown', this.handleAutoUnlockGesture, true);
    window.removeEventListener('click', this.handleAutoUnlockGesture, true);
  }

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;

    const win = window as WebkitWindow;
    const AudioCtx = window.AudioContext || win.webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      const ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      compressor.knee.setValueAtTime(22, ctx.currentTime);
      compressor.ratio.setValueAtTime(8, ctx.currentTime);
      compressor.attack.setValueAtTime(0.004, ctx.currentTime);
      compressor.release.setValueAtTime(0.18, ctx.currentTime);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(this.muted ? 0 : 0.72, ctx.currentTime);

      compressor.connect(masterGain);
      masterGain.connect(ctx.destination);

      ctx.addEventListener('statechange', () => {
        if (ctx.state === 'running') {
          this.detachUnlockListeners();
          this.startAmbience();
        }
        this.notifyState();
      });

      this.ctx = ctx;
      this.compressor = compressor;
      this.masterGain = masterGain;
      this.noiseBuffer = this.createNoiseBuffer(ctx, 2.0);
      return ctx;
    } catch {
      return null;
    }
  }

  private createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public updateListener(pos: SpatialPos3D, forward: SpatialPos3D, up: SpatialPos3D): void {
    this.listenerPos.x = pos.x;
    this.listenerPos.y = pos.y;
    this.listenerPos.z = pos.z;

    const ctx = this.ctx;
    if (!ctx) return;
    const listener = ctx.listener;
    const now = ctx.currentTime;

    try {
      if (listener.positionX && listener.forwardX && listener.upX) {
        listener.positionX.setValueAtTime(pos.x, now);
        listener.positionY.setValueAtTime(pos.y, now);
        listener.positionZ.setValueAtTime(pos.z, now);
        listener.forwardX.setValueAtTime(forward.x, now);
        listener.forwardY.setValueAtTime(forward.y, now);
        listener.forwardZ.setValueAtTime(forward.z, now);
        listener.upX.setValueAtTime(up.x, now);
        listener.upY.setValueAtTime(up.y, now);
        listener.upZ.setValueAtTime(up.z, now);
      } else {
        const legacy = listener as AudioListener & {
          setPosition?: (x: number, y: number, z: number) => void;
          setOrientation?: (
            fx: number,
            fy: number,
            fz: number,
            ux: number,
            uy: number,
            uz: number,
          ) => void;
        };
        legacy.setPosition?.(pos.x, pos.y, pos.z);
        legacy.setOrientation?.(forward.x, forward.y, forward.z, up.x, up.y, up.z);
      }
    } catch {
      // Ignore AudioListener automation errors on restricted browsers.
    }
  }

  /**
   * Routes a sound through HRTF 3D spatialization + distance air-absorption lowpass
   * when world coordinates are provided; falls back to stereo panning for 2D mode.
   * Returns speed-of-sound propagation delay (seconds) in 3D mode, or 0 in 2D.
   */
  private connectSpatial(node: AudioNode, xNorm: number, worldPos?: SpatialPos3D): number {
    const ctx = this.ctx;
    const dest = this.compressor;
    if (!ctx || !dest) return 0;

    if (!worldPos || typeof ctx.createPanner !== 'function') {
      this.connectWithPan(node, xNorm);
      return 0;
    }

    const dx = worldPos.x - this.listenerPos.x;
    const dy = worldPos.y - this.listenerPos.y;
    const dz = worldPos.z - this.listenerPos.z;
    const dist = Math.hypot(dx, dy, dz);

    // Atmospheric air absorption: crisp high frequencies up close, softer rumble far away
    const airT = clamp((dist - 22) / (120 - 22), 0, 1);
    const cutoffHz = lerp(14000, 2400, airT);
    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'lowpass';
    airFilter.frequency.setValueAtTime(cutoffHz, ctx.currentTime);

    const panner = ctx.createPanner();
    panner.panningModel = 'HRTF';
    panner.distanceModel = 'inverse';
    panner.refDistance = 24;
    panner.maxDistance = 180;
    panner.rolloffFactor = 0.8;

    try {
      if (panner.positionX) {
        panner.positionX.setValueAtTime(worldPos.x, ctx.currentTime);
        panner.positionY.setValueAtTime(worldPos.y, ctx.currentTime);
        panner.positionZ.setValueAtTime(worldPos.z, ctx.currentTime);
      } else {
        const legacy = panner as PannerNode & {
          setPosition?: (x: number, y: number, z: number) => void;
        };
        legacy.setPosition?.(worldPos.x, worldPos.y, worldPos.z);
      }
    } catch {
      this.connectWithPan(node, xNorm);
      return 0;
    }

    node.connect(airFilter);
    airFilter.connect(panner);
    panner.connect(dest);

    return clamp(dist / 343, 0.04, 0.42);
  }

  private connectWithPan(node: AudioNode, xNorm: number): void {
    const ctx = this.ctx;
    const dest = this.compressor;
    if (!ctx || !dest) return;

    const panValue = clamp((xNorm - 0.5) * 1.35, -0.75, 0.75);
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(panValue, ctx.currentTime);
      node.connect(panner);
      panner.connect(dest);
    } else {
      node.connect(dest);
    }
  }

  /**
   * Attempts to start Web Audio immediately on page load without waiting for a Play click.
   * If a browser's autoplay policy keeps the AudioContext suspended, attaches one-time
   * capture listeners so sound activates seamlessly on the very first interaction.
   */
  public tryAutoStart(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.unlocked = true;
    this.applyMasterGain();

    if (ctx.state === 'running') {
      this.notifyState();
      return this.isActive();
    }

    void ctx
      .resume()
      .then(() => {
        if (ctx.state === 'running') {
          this.detachUnlockListeners();
        }
        this.notifyState();
      })
      .catch(() => {
        this.notifyState();
      });

    this.attachUnlockListeners();
    this.notifyState();
    return this.isActive();
  }

  public unlockFromGesture(): boolean {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended' && !this.muted) {
        void this.ctx.resume().then(() => this.notifyState());
      }
      return this.isActive();
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.unlocked = true;
    if (ctx.state === 'suspended') {
      void ctx.resume().then(() => this.notifyState());
    }

    if (!this.userExplicitlyMuted) {
      this.muted = false;
      this.applyMasterGain();
    }
    this.notifyState();
    return this.isActive();
  }

  public toggleMute(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.unlocked = true;
    if (!this.muted && ctx.state === 'suspended') {
      void ctx.resume().then(() => this.notifyState());
      this.applyMasterGain();
      this.notifyState();
      return this.isActive();
    }

    if (ctx.state === 'suspended') {
      void ctx.resume().then(() => this.notifyState());
    }

    this.muted = !this.muted;
    this.userExplicitlyMuted = this.muted;
    this.applyMasterGain();
    this.notifyState();
    return this.isActive();
  }

  public isActive(): boolean {
    return !this.muted && this.ctx !== null && this.ctx.state === 'running';
  }

  private applyMasterGain(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, now, 0.035);
  }

  public playLaunch(tier: ShellTier, xNorm: number, worldPos?: SpatialPos3D): void {
    if (!this.isActive() || !this.ctx || !this.noiseBuffer) return;

    const nowMs = performance.now();
    if (nowMs - this.lastLaunchMs < 90) return;
    this.lastLaunchMs = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const duration =
      tier === 'mega' ? 0.8 : tier === 'large' ? 0.62 : tier === 'medium' ? 0.48 : 0.36;

    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(tier === 'mega' ? 1.5 : 1.8, now);
    filter.frequency.setValueAtTime(tier === 'mega' ? 260 : 340, now);
    filter.frequency.exponentialRampToValueAtTime(
      tier === 'mega' ? 960 : tier === 'large' ? 1150 : 1420,
      now + duration,
    );

    const gain = ctx.createGain();
    const peak =
      tier === 'mega' ? 0.19 : tier === 'large' ? 0.14 : tier === 'medium' ? 0.1 : 0.065;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    this.connectSpatial(gain, xNorm, worldPos);

    const offset = randomRange(0, Math.max(0.1, this.noiseBuffer.duration - duration - 0.05));
    source.start(now, offset, duration + 0.02);
  }

  public playBurst(
    tier: ShellTier,
    shape: BurstShape,
    xNorm: number,
    worldPos?: SpatialPos3D,
  ): void {
    if (!this.isActive() || !this.ctx || !this.noiseBuffer) return;

    const nowMs = performance.now();
    if (nowMs - this.lastBurstMs < 65) return;
    this.lastBurstMs = nowMs;

    const ctx = this.ctx;
    // Acoustic distance delay: true speed-of-sound lag in 3D or subtle tier delay in 2D
    const fallbackDelay =
      tier === 'mega' ? 0.21 : tier === 'large' ? 0.18 : tier === 'medium' ? 0.125 : 0.085;
    const dist3D = worldPos
      ? Math.hypot(
          worldPos.x - this.listenerPos.x,
          worldPos.y - this.listenerPos.y,
          worldPos.z - this.listenerPos.z,
        )
      : 0;
    const delaySec = worldPos ? clamp(dist3D / 343, 0.04, 0.42) : fallbackDelay;
    const start = ctx.currentTime + delaySec;

    // 1. Sub/bass sine punch
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const startFreq =
      tier === 'mega' ? 94 : tier === 'large' ? 116 : tier === 'medium' ? 142 : 178;
    const endFreq = tier === 'mega' ? 24 : tier === 'large' ? 30 : tier === 'medium' ? 40 : 54;
    const boomDur =
      tier === 'mega' ? 0.95 : tier === 'large' ? 0.62 : tier === 'medium' ? 0.44 : 0.28;

    osc.frequency.setValueAtTime(startFreq, start);
    osc.frequency.exponentialRampToValueAtTime(endFreq, start + boomDur);

    const oscGain = ctx.createGain();
    const bassPeak =
      tier === 'mega' ? 0.56 : tier === 'large' ? 0.42 : tier === 'medium' ? 0.28 : 0.16;
    oscGain.gain.setValueAtTime(0.0001, start);
    oscGain.gain.exponentialRampToValueAtTime(bassPeak, start + 0.014);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, start + boomDur);

    osc.connect(oscGain);
    this.connectSpatial(oscGain, xNorm, worldPos);
    osc.start(start);
    osc.stop(start + boomDur + 0.03);

    // 2. Airy lowpass noise burst
    const noiseDur =
      tier === 'mega' ? 1.25 : tier === 'large' ? 0.85 : tier === 'medium' ? 0.56 : 0.34;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(
      tier === 'mega' ? 840 : tier === 'large' ? 920 : 1080,
      start,
    );
    lp.frequency.exponentialRampToValueAtTime(tier === 'mega' ? 140 : 175, start + noiseDur);

    const noiseGain = ctx.createGain();
    const noisePeak =
      tier === 'mega' ? 0.38 : tier === 'large' ? 0.3 : tier === 'medium' ? 0.22 : 0.14;
    noiseGain.gain.setValueAtTime(0.0001, start);
    noiseGain.gain.exponentialRampToValueAtTime(noisePeak, start + 0.012);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, start + noiseDur);

    noise.connect(lp);
    lp.connect(noiseGain);
    this.connectSpatial(noiseGain, xNorm, worldPos);

    const offset = randomRange(0, Math.max(0.1, this.noiseBuffer.duration - noiseDur - 0.05));
    noise.start(start, offset, noiseDur + 0.03);

    // Add shimmering crackle tail for mega detonations, willows, waterfalls, palms, and text shells
    if (tier === 'mega') {
      this.scheduleCrackleCluster(start + 0.24, tier, xNorm, 0.85, worldPos);
    } else if (
      shape === 'willow' ||
      shape === 'waterfall' ||
      shape === 'text2027' ||
      shape === 'customText' ||
      shape === 'palm'
    ) {
      this.scheduleCrackleCluster(start + 0.22, tier, xNorm, 0.55, worldPos);
    }
  }

  private startAmbience(): void {
    if (this.ambienceStarted || !this.ctx || !this.noiseBuffer || !this.compressor) return;
    this.ambienceStarted = true;

    try {
      const ctx = this.ctx;
      const breeze = ctx.createBufferSource();
      breeze.buffer = this.noiseBuffer;
      breeze.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(280, ctx.currentTime);
      bp.Q.setValueAtTime(0.9, ctx.currentTime);

      const breezeGain = ctx.createGain();
      breezeGain.gain.setValueAtTime(0.011, ctx.currentTime);

      // Slow organic wind swell
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.09, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(0.007, ctx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(breezeGain.gain);
      breeze.connect(bp);
      bp.connect(breezeGain);
      breezeGain.connect(this.compressor);

      breeze.start();
      lfo.start();
    } catch {
      this.ambienceStarted = false;
    }
  }

  public updateAmbience(dt: number): void {
    if (!this.isActive() || !this.ctx) return;
    if (!this.ambienceStarted) {
      this.startAmbience();
    }

    this.cricketTimer -= dt;
    if (this.cricketTimer <= 0) {
      this.cricketTimer = randomRange(2.4, 5.8);
      this.playDistantCricket();
    }
  }

  private playDistantCricket(): void {
    const ctx = this.ctx;
    if (!ctx || !this.isActive()) return;
    const base = ctx.currentTime + 0.02;
    const pulses = randomInt(3, 5);
    const freq = randomRange(3950, 4450);
    const panX = Math.random() > 0.5 ? randomRange(0.05, 0.25) : randomRange(0.75, 0.95);

    for (let i = 0; i < pulses; i++) {
      const t = base + i * 0.058;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.007, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.044);

      osc.connect(gain);
      this.connectWithPan(gain, panX);
      osc.start(t);
      osc.stop(t + 0.05);
    }
  }

  /** Soft celestial harmonic chime for custom sky text & swipe salvos. */
  public playShimmerChime(): void {
    const ctx = this.ctx;
    if (!ctx || !this.isActive()) return;
    const now = ctx.currentTime;
    const notes = [587.33, 880, 1174.66]; // D5, A5, D6 airy sparkle chord

    for (let i = 0; i < notes.length; i++) {
      const t = now + i * 0.06;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[i], t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.045, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);

      osc.connect(gain);
      this.connectWithPan(gain, 0.35 + i * 0.15);
      osc.start(t);
      osc.stop(t + 0.7);
    }
  }

  public playCrackle(tier: ShellTier, xNorm: number, worldPos?: SpatialPos3D): void {
    if (!this.isActive() || !this.ctx || !this.noiseBuffer) return;

    const nowMs = performance.now();
    if (nowMs - this.lastCrackleMs < 110) return;
    this.lastCrackleMs = nowMs;

    this.scheduleCrackleCluster(this.ctx.currentTime + 0.04, tier, xNorm, 1.0, worldPos);
  }

  private scheduleCrackleCluster(
    baseTime: number,
    tier: ShellTier,
    xNorm: number,
    gainScale: number,
    worldPos?: SpatialPos3D,
  ): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const ctx = this.ctx;

    const count =
      tier === 'mega'
        ? randomInt(14, 20)
        : tier === 'large'
          ? randomInt(10, 14)
          : randomInt(6, 9);
    for (let i = 0; i < count; i++) {
      const t = baseTime + randomRange(0, 0.42);
      const dur = randomRange(0.018, 0.048);

      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(randomRange(2400, 4400), t);

      const gain = ctx.createGain();
      const peak = randomRange(0.045, 0.095) * gainScale;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      src.connect(hp);
      hp.connect(gain);
      if (worldPos) {
        this.connectSpatial(gain, xNorm, {
          x: worldPos.x + randomRange(-3.5, 3.5),
          y: worldPos.y + randomRange(-2.2, 2.2),
          z: worldPos.z + randomRange(-2.5, 2.5),
        });
      } else {
        this.connectWithPan(gain, clamp(xNorm + randomRange(-0.12, 0.12), 0, 1));
      }

      const offset = randomRange(0, Math.max(0.1, this.noiseBuffer.duration - dur - 0.05));
      src.start(t, offset, dur + 0.01);
    }
  }
}
