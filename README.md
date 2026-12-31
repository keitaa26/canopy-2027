# Canopy 2027 — Virtual Nobar Kembang Api (3D Realistis)

A full-viewport **Virtual New Year 2027 Watch Party (*Nobar*)** experience set on a procedural 3D hilltop meadow beneath silhouetted trees at night. Create your cute **chibi avatar**, join a **Public Room** or **Private Room (by Room ID)**, stand side-by-side with friends under synced GPU fireworks, and chat together in room-isolated **Chat All**.

**Live Play:** https://keitaa26.github.io/canopy-2027/

## Realistic 3D Engine Upgrades

- **Atmospheric Scattering Sky Dome:** Physical Rayleigh + Mie night sky gradient, subtle aurora ribbons, procedural crescent moon with lunar maria/earthshine & Mie halo, GPU starfield with diffraction cross-glints, shooting stars, and dynamic firework sky bounce.
- **Half-Res Volumetric Clouds & Valley Mist:** Real-time 3D fBm + Worley billow raymarched clouds with Henyey-Greenstein moonlight silver lining, dynamic firework underside illumination, and layered valley mist sheets.
- **Procedural Geometry Terrain & PBR Textures:** Code-generated seamless tileable `albedo`, `normal`, `roughness`, and `ao` maps (zero external image assets), displaced hilltop meadow, distant mountain valley ridges, framing rocks, and 2,400–12,000 instanced wind-swaying 3D grass blades that part around avatars.
- **Procedural 3D Tree Canopy:** Tapered `CatmullRomCurve3` branches with PBR bark and instanced V-bent lanceolate leaf cards featuring synchronized wind gusts and backlit subsurface scattering (SSS). Automatically frames wider and trims outer density on portrait mobile.
- **GPU Particle Fireworks (14k–40k Particles):** Ring-buffer GPU particle engine with analytical vertex physics, velocity-stretched trails, all 12 3D burst shapes (including one-time opening **`HAPPY NEW YEAR / 2027`**, **`customText`**, `mega` compound pistils, crossette splits, willow, waterfall, heart, star, flower, palm, ring), corkscrew rockets, shockwaves, and lit volumetric smoke.
- **HDR Post-Processing & Adaptive DPR:** `EffectComposer` with selective `UnrealBloomPass`, `ACESFilmicToneMapping`, subtle `mega` chromatic shockwave pulse, vignette, film grain, and automatic FPS-based adaptive DPR scaling.
- **3D Sky Lanterns, Fireflies & Tumbling Leaves:** `LatheGeometry` rice-paper lanterns with HDR flame cores that sway from nearby burst shockwaves, GPU Lissajous fireflies above the ridge, and 3D tumbling leaves.
- **Stylized Chibi Avatars on the 3D Ridge:** HiDPI `CanvasTexture` rendering reusing the Korean/anime sticker Chibi pipeline (preserving back-hair Z-order, hairstyles & photo-referenced outfits), custom 3D firework rim-light shader, ground contact shadows, razor-sharp projected nickname/speech/emote overlays, and terrain click-to-walk raycasting.
- **Spatial 3D Audio (HRTF):** Procedural Web Audio API synthesizer with `PannerNode` HRTF spatialization, distance-based speed-of-sound propagation delay, and atmospheric air-absorption low-pass filtering.

## Virtual Nobar Features

- **First-Visit Chibi Character Creator:** Choose nickname, gender (`Cowok` / `Cewek`), skin tone, eye color, hair style & color, outfits, and accessories.
- **Public & Private Rooms:** Join **Room Publik**, create a **Room Privat** (e.g. `NY27-4K8M`), or share a direct invite link (`?room=NY27-4K8M`). Chat history and live viewers are strictly isolated per room.
- **Room-Isolated Chat All & Quick Emotes:** Frosted glass chat panel on the bottom-left (collapsible drawer with unread badge on mobile) + rising emotes (`🎆 ✨ ❤️ 🥳 👏`).

## Quality Presets & Controls

Click the **Layers (`3D`)** button in the bottom-right toolbar to switch between:
- **`Ultra 3D`** / **`Balanced 3D`** / **`Mobile 3D`** (live switch, saved in `localStorage`)
- **`2D Klasik`** (original Canvas 2D fallback)

You can also override via query parameters: `?renderer=2d|3d` and `?quality=ultra|balanced|mobile`.

- **Tap / Click Sky:** Launch a random colorful firework (synced with your room).
- **Tap / Click Meadow Grass:** Walk/hop your chibi character next to a friend (raycast onto the 3D hilltop).
- **Swipe Quickly:** Fire a staggered barrage along your swipe path.
- **Press & Hold (>300ms):** Charge and launch a colossal **`MEGA`** shell.
- **Text / Finale / Pace / Sound / Hide (`H` or `Esc`):** Launch custom sky text, trigger Grand Finale, switch pace, toggle audio, or hide UI.

## Local Development

```bash
npm install
npm run dev
```

Typecheck & production build:

```bash
npx tsc --noEmit
npm run build
```

## Deploying the Cloudflare Workers Realtime Backend

The online multiplayer room server lives in [`worker/`](./worker) using **Cloudflare Workers + Durable Objects (SQLite + Hibernatable WebSockets)**. Without `VITE_WORKER_URL`, the frontend automatically falls back to room-isolated `BroadcastChannel` for multi-tab testing.

```bash
cd worker
npm install
npx wrangler login
npx wrangler deploy
```

Then copy your deployed Worker URL (e.g. `wss://canopy-2027-rooms.<your-subdomain>.workers.dev`), create `.env` in the repo root (see `.env.example`):

```env
VITE_WORKER_URL=wss://canopy-2027-rooms.<your-subdomain>.workers.dev
```

And rebuild/redeploy the frontend so every device across the internet connects to the same live rooms!
