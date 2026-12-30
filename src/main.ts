import './styles.css';
import { AudioEngine } from './engine/audio/AudioEngine';
import { FireworkEngine } from './engine/fireworks/FireworkEngine';
import { ShowSequencer } from './engine/fireworks/ShowSequencer';
import { CanopyRenderer } from './engine/scenery/CanopyRenderer';
import { SkyRenderer } from './engine/scenery/SkyRenderer';
import { UIController } from './ui/UIController';
import { clamp, lerp } from './utils/math';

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

  const audio = new AudioEngine();
  const sky = new SkyRenderer(skyCanvas);
  const canopy = new CanopyRenderer(canopyCanvas);
  const fireworks = new FireworkEngine(fireworksCanvas, {
    onLaunch: (tier, xNorm) => audio.playLaunch(tier, xNorm),
    onBurst: (event, xNorm) => audio.playBurst(event.tier, event.shape, xNorm),
    onCrackle: (tier, xNorm) => audio.playCrackle(tier, xNorm),
  });
  const sequencer = new ShowSequencer(fireworks);

  new UIController(fireworks, sequencer, audio, sky);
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
    }

    window.requestAnimationFrame(frame);
  };

  window.requestAnimationFrame(frame);
}

bootstrap();
