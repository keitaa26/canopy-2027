# Canopy 2027 — Cinematic New Year Fireworks

A full-viewport, 60 FPS interactive New Year 2027 fireworks web experience framed from beneath silhouetted trees at night.

**Live Play:** https://keitaa26.github.io/canopy-2027/

## Features

- **Opening Firework Greeting:** Launches a crisp two-line **`HAPPY NEW YEAR / 2027`** particle formation once right at startup before transitioning into the continuous randomized show.
- **Atmospheric Canopy & Sky:** Procedural organic Bezier branches and clustered lanceolate leaves frame the bottom edge and upper corners with **mobile-responsive proportions**, wind gusts, backlit explosion rim-lighting, glowing **fireflies**, drifting **fluttering leaves**, **aurora ribbons**, **shooting stars**, a **crescent moon**, floating **sky lanterns**, and smooth **3D depth parallax** (mouse or phone tilt).
- **4 Shell Tiers & Rich Color Variety:** `small`, `medium`, `large`, and colossal **`mega`** festival shells (with contrasting inner pistil cores, shockwave rings, illuminated smoke puffs, and subtle micro-shake) across **12 vibrant palettes**, multi-color/rainbow bursts, mid-flight color shifts, and anti-repeat shuffled decks.
- **11 Firework Shapes & Choreography:** `peony`, `chrysanthemum`, `willow`, 3D-tilted single/double/triple `ring`, `palm`, crackling `crossette`, `heart`, `star`, `flower`, `waterfall`, **`fan salvo`** rainbow arcs, and **`customText`** sky messages.
- **Procedural Web Audio:** Zero external audio files — auto-starts sound when allowed by browser autoplay (with seamless one-touch unlock fallback), synthesizing launch whooshes, distance-delayed bass booms, crackles, shimmer chimes, subtle night breeze, and distant crickets through a master `DynamicsCompressorNode`.

## Controls

- **Tap / Click Sky:** Launch a random colorful firework (and make nearby lanterns glow; lower-sky taps release new lanterns).
- **Swipe Quickly:** Fire a staggered barrage of 4–6 fireworks along your swipe path.
- **Press & Hold (>300ms):** Charge and launch a colossal **`MEGA`** shell.
- **Text Button:** Type a custom message (up to 18 characters) and launch it as a firework in the sky.
- **Sound / Finale / Pace / Hide (`H` or `Esc`):** Toggle sound, trigger an immediate Grand Finale salvo, switch `Normal` ↔ `Calm`, or hide the UI completely.

## Running Locally

```bash
npm install
npm run dev
```

To typecheck and build for production:

```bash
npx tsc --noEmit
npm run build
```
