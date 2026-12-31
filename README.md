# Canopy 2027 — Virtual Nobar Kembang Api

A full-viewport, 60 FPS **Virtual New Year 2027 Watch Party (*Nobar*)** experience framed from a hilltop meadow beneath silhouetted trees at night. Create your cute **chibi avatar**, join a **Public Room** or **Private Room (by Room ID)**, sit side-by-side with friends under synced fireworks, and chat together in room-isolated **Chat All**.

**Live Play:** https://keitaa26.github.io/canopy-2027/

## Virtual Nobar Features

- **First-Visit Chibi Character Creator:** Choose nickname, gender (`Cowok` / `Cewek`), skin tone, hair style & color, modular default outfits (ready for custom photo outfits later in `src/avatar/AvatarCatalog.ts`), and accessories (`Beanie`, `Headset`, `Syal`, `Cat Ears`, `Star Clip`).
- **Public & Private Rooms:** Join the open **Room Publik**, create a new **Room Privat** (e.g. `NY27-4K8M`), or share a direct invite link (`?room=NY27-4K8M`). Chat history and live viewers are strictly isolated per room.
- **Cute Animated Chibi Stage & Elevated POV:** Chibi avatars stand along the hilltop meadow with breathing idle animations, happy cheering reactions on bursts, dynamic explosion rim-lighting, nickname pills (`★` highlights you), floating **speech bubbles**, and rising **quick emotes** (`🎆 ✨ ❤️ 🥳 👏`). Rockets rise from behind the distant treeline and burst cleanly above viewers' heads.
- **Room-Isolated Chat All:** Frosted glass chat panel on the bottom-left (collapsible drawer with unread badge on mobile).
- **Synced Fireworks & Rich Atmosphere:** Shared sky launches (`tap`, `swipe salvo`, hold **`MEGA`**, `Finale`, `customText`), one-time opening **`HAPPY NEW YEAR / 2027`** firework on room entry, 11 burst shapes across 12 vibrant palettes, sky lanterns, crescent moon, aurora, shooting stars, fireflies, fluttering leaves, 3D parallax (mouse or phone tilt), and procedural Web Audio with subtle night ambience.

## Controls

- **Tap / Click Sky:** Launch a random colorful firework (synced with your room).
- **Tap / Click Meadow Grass:** Walk/hop your chibi character next to a friend.
- **Swipe Quickly:** Fire a staggered barrage of 4–6 fireworks along your swipe path.
- **Press & Hold (>300ms):** Charge and launch a colossal **`MEGA`** shell.
- **Text Button:** Type a custom message (up to 18 characters) and fire it into the sky.
- **Sound / Finale / Pace / Hide (`H` or `Esc`):** Toggle sound, trigger a Grand Finale, switch `Normal` ↔ `Calm`, or hide UI overlays.

## Local Development

```bash
npm install
npm run dev
```

Frontend typecheck & production build:

```bash
npx tsc --noEmit
npm run build
```

## Deploying the Cloudflare Workers Realtime Backend

The online multiplayer room server lives in [`worker/`](./worker) using **Cloudflare Workers + Durable Objects (SQLite + Hibernatable WebSockets)**. Without `VITE_WORKER_URL`, the frontend automatically falls back to room-isolated `BroadcastChannel` so multi-tab testing works right away.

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
