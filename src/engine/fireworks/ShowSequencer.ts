import type { BurstShape, ShellTier, ShowPace, ShowPhase } from '../../types/fireworks';
import { pickRandom, randomRange } from '../../utils/math';
import {
  getContrastingPalette,
  getNextVariedPalette,
  GOLD_PALETTE,
} from '../../utils/palettes';
import type { FireworkEngine } from './FireworkEngine';

const ALL_SHAPES: readonly BurstShape[] = [
  'peony',
  'chrysanthemum',
  'willow',
  'ring',
  'palm',
  'crossette',
  'heart',
  'star',
  'flower',
  'waterfall',
];

const FINALE_SHAPES: readonly BurstShape[] = [
  'chrysanthemum',
  'crossette',
  'palm',
  'willow',
  'ring',
  'peony',
  'heart',
  'star',
  'flower',
  'waterfall',
];

interface QueuedLaunch {
  delay: number;
  targetX?: number;
  targetY?: number;
  tier: ShellTier;
  shape: BurstShape;
  multiColor: boolean;
  paletteIndexMode?: 'varied' | 'gold';
}

export class ShowSequencer {
  private readonly engine: FireworkEngine;
  private pace: ShowPace = 'normal';
  private phase: ShowPhase = 'prelude';

  private phaseElapsed = 0;
  private phaseDuration = 12;
  private nextSpawnTimer = 0.25;
  private signatureStep = 0;
  private finaleCrescendoFired = false;
  private finaleFanFired = false;
  private manualFinale = false;
  private openerMegaFired = false;
  private ambientLobbyMode = true;

  private shapeDeck: BurstShape[] = [];
  private lastShape: BurstShape | null = null;
  private queuedLaunches: QueuedLaunch[] = [];

  constructor(engine: FireworkEngine) {
    this.engine = engine;
    // Gentle atmospheric background while user creates their chibi avatar
    this.enterPhase('prelude', 12);
    this.nextSpawnTimer = 0.6;
  }

  public setAmbientLobbyMode(enabled: boolean): void {
    this.ambientLobbyMode = enabled;
  }

  public startOpeningShow(): void {
    this.ambientLobbyMode = false;
    this.openerMegaFired = false;
    this.queuedLaunches = [];
    // Fire the one-time "HAPPY NEW YEAR / 2027" opening greeting once user enters their room
    this.enterPhase('signature2027', 5.6);
  }

  public setPace(pace: ShowPace): void {
    this.pace = pace;
  }

  public getPace(): ShowPace {
    return this.pace;
  }

  public getPhase(): ShowPhase {
    return this.phase;
  }

  public triggerGrandFinale(): void {
    this.manualFinale = true;
    this.queuedLaunches = [];
    this.enterPhase('finale', 8.4);
  }

  private paceScale(): number {
    return this.pace === 'calm' ? 1.75 : 1.0;
  }

  private nextShape(): BurstShape {
    if (this.shapeDeck.length === 0) {
      this.shapeDeck = [...ALL_SHAPES];
      for (let i = this.shapeDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = this.shapeDeck[i];
        this.shapeDeck[i] = this.shapeDeck[j];
        this.shapeDeck[j] = tmp;
      }
      if (this.shapeDeck.length > 1 && this.shapeDeck[this.shapeDeck.length - 1] === this.lastShape) {
        const tmp = this.shapeDeck[0];
        this.shapeDeck[0] = this.shapeDeck[this.shapeDeck.length - 1];
        this.shapeDeck[this.shapeDeck.length - 1] = tmp;
      }
    }
    const shape = this.shapeDeck.pop() ?? 'peony';
    this.lastShape = shape;
    return shape;
  }

  private pickMixedTier(megaChance: number): ShellTier {
    const r = Math.random();
    if (r < megaChance) return 'mega';
    if (r < megaChance + 0.28) return 'large';
    if (r < megaChance + 0.68) return 'medium';
    return 'small';
  }

  private launchMixedWave(megaChance: number, width: number, height: number): number {
    const scale = this.paceScale();
    const patternRoll = Math.random();

    if (patternRoll < 0.16) {
      // Sweeping festival fan salvo arc across the canopy sky
      this.engine.launchFanSalvo(Math.random() > 0.45 ? 6 : 5, Math.random() > 0.5);
      return randomRange(2.4, 3.3) * scale;
    }

    if (patternRoll < 0.42) {
      // Single randomized shell (often colossal mega or vivid multi-color)
      const tier = this.pickMixedTier(megaChance);
      this.engine.launch({
        tier,
        shape: this.nextShape(),
        palette: getNextVariedPalette(),
        multiColor: tier === 'mega' ? Math.random() < 0.68 : Math.random() < 0.42,
      });
      return (tier === 'mega' ? randomRange(1.5, 2.2) : randomRange(0.72, 1.35)) * scale;
    }

    if (patternRoll < 0.62) {
      // Staggered mixed-size cluster with contrasting colors
      const count = Math.random() > 0.45 ? 3 : 2;
      const tiers: ShellTier[] = ['small', 'medium', this.pickMixedTier(megaChance + 0.08)];
      for (let i = 0; i < count; i++) {
        this.queuedLaunches.push({
          delay: i * randomRange(0.18, 0.34),
          tier: tiers[i % tiers.length],
          shape: this.nextShape(),
          multiColor: Math.random() < 0.45,
        });
      }
      return randomRange(1.6, 2.45) * scale;
    }

    if (patternRoll < 0.84) {
      // Contrasting left/right pair (different colors & often mixed shapes)
      const basePalette = getNextVariedPalette();
      const rightPalette = getContrastingPalette(basePalette);
      const offsetX = width * randomRange(0.19, 0.31);
      const altY = height * randomRange(0.22, 0.44);
      const tier = Math.random() > 0.62 ? 'large' : Math.random() > 0.3 ? 'medium' : 'small';

      this.engine.launch({
        targetX: width * 0.5 - offsetX,
        targetY: altY + randomRange(-24, 24),
        tier,
        shape: this.nextShape(),
        palette: basePalette,
        multiColor: Math.random() < 0.35,
      });
      this.engine.launch({
        targetX: width * 0.5 + offsetX,
        targetY: altY + randomRange(-24, 24),
        tier: Math.random() > 0.72 ? 'large' : tier,
        shape: Math.random() > 0.45 ? this.nextShape() : this.lastShape ?? 'ring',
        palette: rightPalette,
        multiColor: Math.random() < 0.35,
      });
      return randomRange(1.45, 2.25) * scale;
    }

    // Diagonal sweep of small/medium bursts crowned by a large/mega hero shell
    const fromLeft = Math.random() > 0.5;
    const sweepCount = Math.random() > 0.5 ? 4 : 3;
    const startX = fromLeft ? width * 0.18 : width * 0.82;
    const endX = fromLeft ? width * 0.74 : width * 0.26;
    for (let i = 0; i < sweepCount; i++) {
      const t = i / Math.max(1, sweepCount - 1);
      const isCrown = i === sweepCount - 1;
      this.queuedLaunches.push({
        delay: i * 0.22,
        targetX: startX + (endX - startX) * t,
        targetY: height * (isCrown ? randomRange(0.2, 0.29) : randomRange(0.32, 0.52)),
        tier: isCrown ? (Math.random() < 0.55 ? 'mega' : 'large') : i % 2 === 0 ? 'small' : 'medium',
        shape: this.nextShape(),
        multiColor: isCrown ? Math.random() < 0.7 : Math.random() < 0.4,
      });
    }
    return randomRange(2.1, 2.95) * scale;
  }

  private enterPhase(phase: ShowPhase, durationOverride?: number): void {
    this.phase = phase;
    this.phaseElapsed = 0;
    this.signatureStep = 0;
    this.finaleCrescendoFired = false;
    this.finaleFanFired = false;

    switch (phase) {
      case 'prelude':
        this.phaseDuration = durationOverride ?? randomRange(11, 14);
        this.nextSpawnTimer = 0.2;
        break;
      case 'rhythm':
        this.phaseDuration = durationOverride ?? randomRange(20, 26);
        this.nextSpawnTimer = 0.45;
        break;
      case 'signature2027':
        this.phaseDuration = durationOverride ?? 9.2;
        this.nextSpawnTimer = 1.4;
        break;
      case 'finale':
        this.phaseDuration = durationOverride ?? randomRange(10.5, 13.5);
        this.nextSpawnTimer = 0.1;
        break;
      case 'intermission':
        this.phaseDuration = durationOverride ?? 2.6;
        this.nextSpawnTimer = 99;
        break;
    }
  }

  public update(dt: number): void {
    this.phaseElapsed += dt;
    this.nextSpawnTimer -= dt;

    // Drain any staggered launches scheduled for clusters / sweeps
    for (let i = this.queuedLaunches.length - 1; i >= 0; i--) {
      const q = this.queuedLaunches[i];
      q.delay -= dt;
      if (q.delay <= 0) {
        this.queuedLaunches.splice(i, 1);
        this.engine.launch({
          targetX: q.targetX,
          targetY: q.targetY,
          tier: q.tier,
          shape: q.shape,
          palette: q.paletteIndexMode === 'gold' ? GOLD_PALETTE : getNextVariedPalette(),
          multiColor: q.multiColor,
        });
      }
    }

    const { width, height } = this.engine.getViewportSize();

    // Soft atmospheric background bursts while user is still inside the character creator
    if (this.ambientLobbyMode) {
      if (this.nextSpawnTimer <= 0) {
        this.engine.launch({
          tier: Math.random() > 0.4 ? 'medium' : 'small',
          shape: pickRandom(['peony', 'chrysanthemum', 'willow', 'ring']),
          palette: getNextVariedPalette(),
          multiColor: Math.random() < 0.35,
        });
        this.nextSpawnTimer = randomRange(1.8, 3.0);
      }
      return;
    }

    // Guarantee a memorable colossal mega burst shortly after the opening greeting fades
    if (!this.openerMegaFired && this.phase === 'prelude' && this.phaseElapsed >= 1.4) {
      this.openerMegaFired = true;
      this.engine.launch({
        targetX: width * randomRange(0.38, 0.62),
        targetY: height * randomRange(0.22, 0.31),
        tier: 'mega',
        shape: pickRandom(['chrysanthemum', 'peony', 'crossette', 'ring']),
        palette: getNextVariedPalette(),
        multiColor: true,
      });
    }

    if (this.phase === 'prelude') {
      if (this.nextSpawnTimer <= 0) {
        this.nextSpawnTimer = this.launchMixedWave(0.16, width, height);
      }

      if (this.phaseElapsed >= this.phaseDuration) {
        this.enterPhase('rhythm');
      }
      return;
    }

    if (this.phase === 'rhythm') {
      if (this.nextSpawnTimer <= 0) {
        this.nextSpawnTimer = this.launchMixedWave(0.22, width, height);
      }

      if (this.phaseElapsed >= this.phaseDuration) {
        // Opening text plays only once; go straight to finale on every cycle
        this.enterPhase('finale');
      }
      return;
    }

    if (this.phase === 'signature2027') {
      if (this.signatureStep === 0 && this.phaseElapsed >= 0.2) {
        // Centered "HAPPY NEW YEAR / 2027" opening firework formation above chibi viewers
        this.engine.launch({
          targetX: width * 0.5,
          targetY: height * 0.25,
          startX: width * 0.5,
          tier: 'large',
          shape: 'text2027',
          palette: GOLD_PALETTE,
          multiColor: false,
        });
        this.signatureStep = 1;
      } else if (this.signatureStep === 1 && this.phaseElapsed >= 0.55) {
        // Low flanking accent shells framing the opening cleanly above nicknames
        const accentPalette = getNextVariedPalette();
        const accentShape: BurstShape = Math.random() > 0.5 ? 'peony' : 'ring';
        this.engine.launch({
          targetX: width * 0.17,
          targetY: height * 0.42,
          tier: 'small',
          shape: accentShape,
          palette: accentPalette,
          multiColor: false,
        });
        this.engine.launch({
          targetX: width * 0.83,
          targetY: height * 0.42,
          tier: 'small',
          shape: accentShape,
          palette: getContrastingPalette(accentPalette),
          multiColor: false,
        });
        this.signatureStep = 2;
      }

      if (this.phaseElapsed >= this.phaseDuration) {
        this.enterPhase('prelude');
      }
      return;
    }

    if (this.phase === 'finale') {
      const remaining = this.phaseDuration - this.phaseElapsed;

      // Sweeping rainbow fan salvo halfway through the Grand Finale
      if (!this.finaleFanFired && this.phaseElapsed >= this.phaseDuration * 0.42) {
        this.finaleFanFired = true;
        this.engine.launchFanSalvo(7, Math.random() > 0.5);
      }

      // Closing massive 3-shell hero crescendo
      if (!this.finaleCrescendoFired && remaining <= 1.25) {
        this.finaleCrescendoFired = true;
        this.engine.launch({
          targetX: width * 0.25,
          targetY: height * 0.28,
          tier: 'mega',
          shape: 'willow',
          palette: getNextVariedPalette(),
          multiColor: true,
        });
        this.engine.launch({
          targetX: width * 0.5,
          targetY: height * 0.2,
          tier: 'mega',
          shape: 'chrysanthemum',
          palette: getNextVariedPalette(),
          multiColor: true,
        });
        this.engine.launch({
          targetX: width * 0.75,
          targetY: height * 0.28,
          tier: 'mega',
          shape: 'crossette',
          palette: getNextVariedPalette(),
          multiColor: true,
        });
      } else if (remaining > 1.3 && this.nextSpawnTimer <= 0) {
        const salvoCount = Math.random() > 0.52 ? 2 : 1;
        for (let i = 0; i < salvoCount; i++) {
          const shape = pickRandom(FINALE_SHAPES);
          const tierRoll = Math.random();
          const tier: ShellTier =
            tierRoll < 0.28 ? 'mega' : tierRoll < 0.72 ? 'large' : 'medium';
          this.engine.launch({
            tier,
            shape,
            palette: getNextVariedPalette(),
            multiColor: tier === 'mega' ? Math.random() < 0.75 : Math.random() < 0.55,
          });
        }
        const finalePace = this.manualFinale ? 1.0 : this.pace === 'calm' ? 1.4 : 1.0;
        this.nextSpawnTimer = randomRange(0.28, 0.54) * finalePace;
      }

      if (this.phaseElapsed >= this.phaseDuration) {
        this.manualFinale = false;
        this.enterPhase('intermission', 2.6);
      }
      return;
    }

    if (this.phaseElapsed >= this.phaseDuration) {
      this.enterPhase('prelude');
    }
  }
}
