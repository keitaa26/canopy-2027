# Rencana Upgrade Realistis 3D — Canopy 2027 Virtual Nobar

Dokumen ini adalah panduan teknis bertahap (**10 fase berurutan**) untuk meningkatkan **Canopy 2027 — Virtual Nobar** dari Canvas 2D menjadi pengalaman **3D Hybrid Realistis (Three.js + Custom GLSL Shaders + Procedural PBR + Volumetric Clouds + GPU Particles + Spatial 3D Audio)** tanpa merusak fitur multiplayer, avatar Chibi, maupun alur deploy GitHub Pages.

> **Cara Pakai:** Jalankan **satu fase per giliran agent**. Jangan menggabungkan beberapa fase sekaligus. Setelah setiap fase lulus verifikasi (`npx tsc --noEmit && npm run build`), centang progres di Bagian 4 lalu lanjut ke fase berikutnya.

---

## 1. Konteks Proyek & Aturan Preservasi Wajib

### 1.1 Snapshot Repositori Saat Ini
- **Repo GitHub Publik:** `https://github.com/keitaa26/canopy-2027` (`main`)
- **Live GitHub Pages:** `https://keitaa26.github.io/canopy-2027/` (`gh-pages`, dibangun dari `dist/` dengan `base: './'`)
- **Stack Saat Ini:** TypeScript 5.7 (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`), Vite 6.2, Canvas 2D berlapis (`#sky-canvas`, `#fireworks-canvas`, `#canopy-canvas`, `#avatar-canvas`), Web Audio API prosedural, Cloudflare Workers + Durable Objects (`worker/`).
- **Build Command:** `npx tsc --noEmit && npm run build`

### 1.2 Modul yang WAJIB Dipertahankan (Jangan Dihapus / Rusak)
| Modul | Peran yang Wajib Tetap Utuh |
| --- | --- |
| `src/net/RoomTransport.ts` | WebSocket Cloudflare Workers + fallback otomatis `BroadcastChannel` per room (`public` vs `priv-XXXX`) |
| `worker/src/index.ts` | Durable Objects `NobarRoom` (SQLite 40 pesan history, Hibernatable WebSockets, `getByName(roomKey)`) |
| `src/avatar/AvatarCatalog.ts` | Warna kulit, mata, rambut, gaya rambut cowok/cewek, outfit bawaan (termasuk 3 set couple referensi foto), dan aksesori |
| `src/avatar/AvatarRenderer.ts` | Lineart espresso Chibi (`#261d22`), proporsi 2.2-head, dan **urutan Z-layer rambut belakang di paling belakang** (sebelum kaki, tas, tangan, baju, syal, leher) |
| `src/avatar/MaleHairRenderer.ts` | Renderer rambut cowok (`curly`, `comma`, `undercut`, `fringe`) |
| `src/avatar/FemaleHairRenderer.ts` | Renderer rambut cewek (`long`, `bob`, `ponytail`, `fluffy-wave`) |
| `src/engine/audio/AudioEngine.ts` | Auto-start audio (`muted = false`), kompresor dinamis, launch/burst/crackle/chime, ambience angin + jangkrik |
| `src/engine/fireworks/ShowSequencer.ts` | Dek pola anti-repeat, `ambientLobbyMode` saat modal kreator terbuka, opening **satu kali** `HAPPY NEW YEAR / 2027`, grand finale |
| `src/ui/NobarUI.ts` | Modal kreator Chibi + lobby room, HUD room, Chat All terisolasi per room, emote cepat, Salin Link `?room=...` |
| `src/ui/UIController.ts` | Tap langit, swipe salvo, tahan untuk `MEGA`, custom sky text, klik padang rumput untuk jalan avatar |
| `src/utils/palettes.ts` & `src/utils/math.ts` | 12 palet kurasi, `RAINBOW_HUES`, deck anti-repeat, helper matematika & PRNG deterministik |
| `src/types/nobar.ts` & `src/types/fireworks.ts` | Kontrak tipe multiplayer dan kembang api (koordinat ternormalisasi `xNorm`/`yNorm` tetap wajib kompatibel) |

### 1.3 Guardrails Wajib untuk Setiap Agent
1. **Satu fase per giliran:** Fokus hanya pada file & spesifikasi fase yang diminta.
2. **Kompilasi & build wajib hijau:** Setiap akhir fase harus lulus `npx tsc --noEmit` dan `npm run build` tanpa error maupun warning `noUnusedLocals`/`noUnusedParameters`.
3. **PowerShell 5.1:** Jangan memakai operator `&&` atau `||` di terminal Windows PowerShell; gunakan `;` lalu cek `$LASTEXITCODE`.
4. **Jangan jalankan dev server permanen** di background kecuali diminta user secara eksplisit.
5. **Kompatibilitas GitHub Pages (`base: './'`):** Semua aset harus prosedural (di-generate lewat kode/shader) atau relatif terhadap root Vite. Hindari path absolut `/assets/...`.
6. **JANGAN buat `.github/workflows/*.yml`:** Token `gh` saat ini tidak memiliki scope `workflow`. Deploy static `dist/` dilakukan melalui branch orphan `gh-pages`.
7. **Kompatibilitas Multiplayer 2D/3D:** Semua payload jaringan di `RoomTransport.ts` dan `worker/src/index.ts` tetap memakai koordinat ternormalisasi (`xNorm`, `yNorm`, `posX` di `[0..1]`). Konversi ke koordinat 3D dilakukan murni di sisi client (`src/engine3d/`).
8. **Fallback Performa Mobile 60 FPS:** Setiap fitur berat (volumetric clouds, instanced grass, bloom, jumlah partikel GPU) wajib mengikuti tier kualitas dari `QualityManager.ts` (`ultra`, `balanced`, `mobile`).
9. **Transisi Aman (Non-Destructive):** Pertahankan kode Canvas 2D lama (`src/engine/scenery/*` & `src/engine/fireworks/FireworkEngine.ts`) sebagai fallback WebGL-unavailable / mode darurat sampai Phase 10 selesai dan diverifikasi.
10. **Pola Gaya Rambut & Chibi:** Dilarang mengubah `MaleHairRenderer.ts`, `FemaleHairRenderer.ts`, atau Z-order `drawBackHair` di `AvatarRenderer.ts`. Di 3D (Phase 9), avatar tetap me-render dari pipeline Chibi HiDPI yang sudah disetujui user lalu ditempel sebagai `CanvasTexture` dengan pencahayaan rim-light 3D.

---

## 2. Arsitektur Target 3D Hybrid & Struktur Folder

### 2.1 Struktur Folder Baru (`src/engine3d/`)
```text
src/
└── engine3d/
    ├── SceneManager.ts            # WebGLRenderer, PerspectiveCamera, ACES Filmic, Raycasting, loop, resize
    ├── QualityManager.ts          # Deteksi GPU/mobile, preset ultra/balanced/mobile, adaptive DPR
    ├── PBRMaterialFactory.ts      # Generator procedural CanvasTexture (albedo, normal, roughness, ao)
    ├── SkyDomePass.ts             # Sky dome GLSL Rayleigh + Mie + firework sky bounce + moon + GPU stars
    ├── VolumetricCloudPass.ts     # Render target half-res volumetric clouds + Henyey-Greenstein + valley mist
    ├── TerrainBuilder.ts          # Procedural fBm hilltop meadow, distant valley ridge & instanced 3D grass
    ├── ProceduralCanopy3D.ts      # CatmullRomCurve3/TubeGeometry tree trunks + instanced leaf cards + SSS wind
    ├── GPUFireworkSystem.ts       # GPU particle fireworks (15k–40k), trails, shockwaves, smoke & 3D shapes
    ├── PostProcessingPipeline.ts  # EffectComposer, selective UnrealBloomPass, subtle mega shockwave & vignette
    ├── SkyLanterns3D.ts           # Instanced 3D lampion kertas + GPU fireflies + 3D tumbling leaves
    ├── Avatar3DStage.ts           # Chibi HiDPI CanvasTexture billboards di bukit 3D + firework rim shader
    └── shaders/
        ├── noise.glsl.ts          # Shared GLSL simplex/value/fBm/Worley helpers
        ├── skyDome.glsl.ts        # Atmospheric scattering + moon halo + star glint shaders
        ├── volumetricClouds.glsl.ts # Half-res raymarched clouds & valley mist shaders
        ├── grassAndLeaf.glsl.ts   # Wind vertex sway + backlit subsurface scattering shaders
        ├── fireworks.glsl.ts      # GPU particle spark, trail stretch, smoke & shockwave shaders
        └── avatarRim.glsl.ts      # Stylized Chibi sprite shader dengan dynamic 3D rim-lighting
```

### 2.2 Sistem Koordinat Dunia 3D (Mapping dari 2D Ternormalisasi)
Semua modul 3D memakai satuan **meter** (`1 unit = 1m`) dengan orientasi right-handed:
- **Kamera Nobar:** Posisi default `(0, 3.2, 18)` menghadap `(0, 14, -45)`, FOV `52°` desktop / `62°` portrait mobile agar pohon tidak menutupi layar di HP.
- **Hilltop Meadow (Pijakan Avatar):** Lengkungan bukit berada sekitar `z ∈ [4.5, 9.5]`, `x ∈ [-11, 11]`, elevasi permukaan `y = getTerrainHeight(x, z)` (~`0.0` di puncak tengah, turun halus ke samping dan jauh ke lembah).
- **Zona Pohon Canopy (Framing Kiri & Kanan):** Dua rumpun pohon utama di `x ≈ ±13.5..18`, `z ≈ 1..6` (di mobile digeser lebih melebar & lebih tipis agar area langit terbuka).
- **Zona Kembang Api:**
  - Titik luncur `z ∈ [-42, -26]`, `x ∈ [-28, 28]`, `y = getTerrainHeight(x, z)`.
  - Titik ledak hasil mapping `xNorm ∈ [0..1]` → `x = lerp(-34, 34, xNorm)`, `yNorm ∈ [0.09..0.66]` → `y = lerp(46, 10, yNorm)`, `z` acak/berkedalaman `[-62, -32]` (sehingga efek `distance delay` & `PannerNode` audio terasa nyata).
- **Uniform Cahaya Dinamis Bersama (`MAX_LIGHT_SOURCES = 8`):**
  - `uLightPos[8]` (`vec3` world space)
  - `uLightColor[8]` (`vec3` linear RGB)
  - `uLightIntensity[8]` (`float`)
  - `uLightRadius[8]` (`float`)
  - Dipakai serentak oleh: `SkyDomePass`, `VolumetricCloudPass`, `TerrainBuilder`, `ProceduralCanopy3D`, `SkyLanterns3D`, dan `Avatar3DStage`.

---

## 3. Rincian 10 Fase Eksekusi (Satu Fase per Giliran Agent)

---

### Phase 1 — Three.js Core, Camera Rig, ACES Filmic, Raycasting & Quality Tiers
- **Tujuan:** Memasang fondasi WebGL Three.js modern yang berdampingan rapi dengan arsitektur `src/main.ts`, lengkap dengan preset kualitas otomatis (`ultra` / `balanced` / `mobile`), parallax kamera halus, dan fallback aman jika WebGL tidak tersedia.
- **File yang Dibuat / Diubah:**
  - `package.json` — install `three` dan `@types/three` (gunakan versi stabil terbaru).
  - `index.html` & `src/styles.css` — siapkan `#webgl-canvas` (`position: fixed; inset: 0; pointer-events: none`) dan kelas transisi jika mode 3D aktif vs fallback 2D.
  - `src/engine3d/QualityManager.ts` — baru.
  - `src/engine3d/SceneManager.ts` — baru.
  - `src/main.ts` — integrasi flag runtime `?renderer=2d|3d` (default tetap `2d` sementara sampai Phase 6/9 atau aktifkan `3d` preview di `?renderer=3d` agar web publik tidak rusak selama masa pengembangan bertahap).
- **Spesifikasi Teknis Eksak:**
  - `WebGLRenderer({ canvas, antialias: tier !== 'mobile', powerPreference: 'high-performance', alpha: false })`.
  - `outputColorSpace = THREE.SRGBColorSpace`.
  - `toneMapping = THREE.ACESFilmicToneMapping`, `toneMappingExposure = 1.1`.
  - `PerspectiveCamera` responsif: `fov = isPortrait ? 62 : 52`, `near = 0.2`, `far = 650`.
  - `QualityManager` mendeteksi: viewport mobile/pointer coarse, `deviceMemory` (bila tersedia), `WEBGL_debug_renderer_info` (opsional aman tanpa throw), serta menyediakan getter parameter terpusat:
    - `ultra`: DPR cap `2.0`, 40k partikel GPU, cloud res `0.5`, grass `12000`, bloom `true`.
    - `balanced`: DPR cap `1.5`, 25k partikel GPU, cloud res `0.4`, grass `6000`, bloom `true`.
    - `mobile`: DPR cap `1.25`, 14k partikel GPU, cloud res `0.33`, grass `2400`, bloom `false` (atau half-res ringan).
  - `SceneManager` menyediakan helper:
    - `screenToSkyWorld(xNorm, yNorm, depthZ): THREE.Vector3`
    - `screenToRay(clientX, clientY): THREE.Raycaster`
    - `updateCameraParallax(px, py, shakeX, shakeY, dt)` dengan damping eksponensial.
    - `dispose()` lengkap untuk cleanup resource.
- **Integrasi (Seam) dengan Kode Lama:**
  - Jangan mematikan `#sky-canvas`–`#avatar-canvas` di mode default dulu; `?renderer=3d` membuka stage 3D dengan HUD/NobarUI/RoomTransport yang sama persis.
  - Tangkap event `webglcontextlost` dan jatuh kembali secara anggun ke mode Canvas 2D dengan toast informatif.
- **Budget Performa:** Draw calls < 5, frame time < 2ms (scene kosong + referensi horizon).
- **Verifikasi & Definition of Done:**
  - [x] `three` & `@types/three` terpasang di `package.json`.
  - [x] `QualityManager.ts` dan `SceneManager.ts` bersih tanpa error TS strict.
  - [x] `?renderer=3d` menampilkan canvas WebGL gelap ACES Filmic dengan grid referensi sementara (opsional debug) dan kamera parallax responsif mouse/gyro.
  - [x] `?renderer=2d` (default sementara) tidak mengalami regresi sama sekali.
  - [x] `npx tsc --noEmit` & `npm run build` exit code 0.

---

### Phase 2 — Physical Atmospheric Scattering Sky Dome, Dynamic Sky Bounce, GPU Starfield & Moon
- **Tujuan:** Mengganti gradien langit statis dengan sky dome fisik berbasis **Rayleigh + Mie scattering** (malam biru safir ke horizon hangat/kabut), pantulan cahaya ledakan kembang api ke atmosfer, ribuan bintang GPU berkedip (termasuk cross-glint hero stars), dan bulan sabit realistis dengan halo atmosfer.
- **File yang Dibuat / Diubah:**
  - `src/engine3d/shaders/noise.glsl.ts` — baru (shared deterministic GLSL noise helpers: hash, value noise, fBm).
  - `src/engine3d/shaders/skyDome.glsl.ts` — baru.
  - `src/engine3d/SkyDomePass.ts` — baru.
  - `src/engine3d/SceneManager.ts` — hubungkan `SkyDomePass` dan uniform `uLightPos/Color/Intensity/Radius`.
- **Spesifikasi Teknis Eksak:**
  - Geometri kubah: `SphereGeometry(480, 48, 32)` dengan `THREE.BackSide`, `depthWrite: false`.
  - **Rayleigh + Mie Scattering:** Hitung sudut zenith & arah bulan/horizon untuk menghasilkan gradasi malam alami (bukan biru datar), horizon glow tipis hangat/cyan, dan tipisnya pita aurora malam halus di lintang tinggi.
  - **Dynamic Firework Sky Illumination:** Loop `MAX_LIGHT_SOURCES = 8` pada arah pandang (`normalize(vWorldPos)`) menggunakan falloff Henyey-Greenstein lembut agar ledakan `mega` mewarnai langit sekitarnya secara fisik tanpa *wash-out*.
  - **GPU Starfield:** `BufferGeometry` + `Points` (`3200` bintang desktop / `1500` mobile) dengan atribut `aSize`, `aColor` (suhu warna O/B/A/F/G/K/M), `aPhase`, `aHero` (cross-glint diffraction spikes di fragment shader untuk bintang terang).
  - **Crescent Moon:** Quad billboard atau prosedur cakram bulan di fragment sky dome dengan fase sabit fisik, crater shading halus (fBm), earthshine redup di sisi gelap, dan halo Mie.
  - **Shooting Stars:** Pool ringan 3 meteor GPU diagonal acak dengan ekor gradasi fade-out.
- **Integrasi (Seam) dengan Kode Lama:**
  - Terima array `LightSource[]` (tipe dari `src/types/fireworks.ts`) melalui fungsi `syncLights(lights)` yang mengonversi koordinat 2D/3D ke array uniform 8 lampu terkuat.
- **Budget Performa:** 3 draw calls (dome, stars, shooting stars), GPU fragment < 1.2ms desktop / < 2.2ms mobile.
- **Verifikasi & Definition of Done:**
  - [x] Sky dome tampak realistis dengan gradasi zenith→horizon, aurora halus, bulan sabit ber-halo, dan bintang beragam suhu warna.
  - [x] Panggilan uji `syncLights()` memancarkan bias cahaya fisik di langit sekitar titik ledak.
  - [x] Tidak ada banding warna kasar (tambahkan dither 1/255 di akhir fragment shader).
  - [x] `npx tsc --noEmit` & `npm run build` exit code 0.

---

### Phase 3 — Procedural Geometry Terrain, Procedural PBR Textures & Instanced Wind Grass
- **Tujuan:** Membangun bukit rumput (*hilltop meadow*) tempat karakter nobar berdiri dan pegunungan lembah jauh menggunakan **procedural fBm geometry**, **procedural PBR texture maps** (albedo, normal, roughness, AO yang dibuat murni via Canvas/kode tanpa download gambar eksternal), serta ribuan helai **Instanced 3D Grass** yang bergoyang ditiup angin dan memantulkan warna kembang api.
- **File yang Dibuat / Diubah:**
  - `src/engine3d/PBRMaterialFactory.ts` — baru.
  - `src/engine3d/TerrainBuilder.ts` — baru.
  - `src/engine3d/shaders/grassAndLeaf.glsl.ts` — baru (bagian vertex/fragment rumput terlebih dahulu).
  - `src/engine3d/SceneManager.ts` — tambahkan terrain, exposed `getTerrainHeight(x, z)`, dan raycast mesh bukit untuk walk target.
- **Spesifikasi Teknis Eksak:**
  - **`PBRMaterialFactory.ts`** (tileable `512×512` desktop / `256×256` mobile, seeded):
    - `createGrassGroundPBR()`: Albedo (campuran lumut malam/rumput lembap/tanah halus), Normal map (Sobel filter dari heightfield fBm), Roughness map (bervariasi lembap/kering `0.62–0.94`), AO map (cekungan rumpun).
    - `createBarkPBR()`: Albedo kulit kayu gelap bertekstur vertikal, Normal map retakan kulit kayu, Roughness `0.85–0.98`, AO map.
    - `createRockCliffPBR()`: Untuk tebing/batu kecil aksen di pinggir bukit.
    - Semua texture menggunakan `RepeatWrapping` dan `anisotropy` hingga cap renderer (`4` mobile / `8` desktop).
  - **`TerrainBuilder.ts`**:
    - **Foreground Hilltop Meadow:** `PlaneGeometry(76, 48, 96, 64)` di-displace dengan fungsi deterministik `getTerrainHeight(x, z)` sehingga puncak landai aman untuk berdiri para avatar (`z ∈ [4.5, 9.5]`) dan melandai curam ke arah lembah depan (`z < 0`).
    - **Distant Valley Ridge:** 2 lapis siluet perbukitan jauh (`z ≈ -95` dan `z ≈ -170`) dengan fog eksponensial tipis agar kedalaman udara terasa dramatis.
    - **Procedural Meadow Props:** Beberapa batu halus low-poly ter-displace fBm di sisi kiri/kanan.
    - **Instanced 3D Grass Blades:** `InstancedMesh` dengan geometry bilah rumput 3-segmen melengkung (`ultra: 12000`, `balanced: 6000`, `mobile: 2400`). Shader menanamkan:
      - Goyang angin berlapis (global gust wave + per-instance phase).
      - Gradient warna pangkal gelap → ujung lebih terang.
      - Pantulan cahaya kembang api (`uLightPos/Color/Intensity`) pada permukaan ujung rumput & subsurface glow ringan.
      - **Interaksi Ringan:** Area tepat di bawah pijakan avatar melengkung lembut agar rumput tidak menutupi sepatu Chibi.
- **Integrasi (Seam) dengan Kode Lama:**
  - `getTerrainHeight(x, z)` diekspor sebagai *single source of truth* untuk Phase 4 (akar pohon), Phase 6 (lokasi peluncuran roket), Phase 8 (kunang-kunang rendah), dan Phase 9 (kaki Chibi menapak tanah tanpa melayang/tenggelam).
- **Budget Performa:** ≤ 6 draw calls (meadow, 2 ridge, rocks, grass), < 180k segitiga total di `ultra`.
- **Verifikasi & Definition of Done:**
  - [x] Tidak ada file tekstur eksternal (`.png`/`.jpg`) — semua PBR maps di-generate prosedural via `PBRMaterialFactory.ts`.
  - [x] Permukaan bukit halus dengan detail normal/roughness terlihat saat diterangi lampu kembang api uji.
  - [x] Instanced rumput bergoyang organik terkena embusan angin tanpa stutter.
  - [x] `npx tsc --noEmit` & `npm run build` exit code 0.

---

### Phase 4 — Procedural 3D Tree Canopy, PBR Bark & Backlit Subsurface Leaf Shader
- **Tujuan:** Mengubah kanopi pohon 2D di sisi kiri & kanan menjadi pohon 3D organik yang tumbuh dari permukaan bukit, dengan **batang & cabang `CatmullRomCurve3` + `TubeGeometry` meruncing bertekstur PBR kulit kayu** serta ribuan **Instanced Leaf Cards** dengan **shader angin + backlit subsurface scattering (SSS)** ketika kembang api meledak di belakang tajuk.
- **File yang Dibuat / Diubah:**
  - `src/engine3d/ProceduralCanopy3D.ts` — baru.
  - `src/engine3d/shaders/grassAndLeaf.glsl.ts` — perluas dengan shader `leafCardMaterial` (alpha-tested billboard/bent leaf, wind sway, SSS backlight).
  - `src/engine3d/SceneManager.ts` — pasang `ProceduralCanopy3D` & responsif posisi mobile vs desktop.
- **Spesifikasi Teknis Eksak:**
  - **Branching Rekursif Seeded:** 3–4 tingkat cabang (trunk → primary → secondary → twig) memakai `CatmullRomCurve3` dan custom radius taper sepanjang spline (`TubeGeometry` atau ring-extruded buffer geometry agar ujung cabang meruncing alami).
  - **Framing Responsif (Penting dari Feedback User):**
    - Desktop: 2–3 rumpun pohon di kiri/kanan membungkus tepi langit seperti bingkai alami tanpa menutup area tengah `x ∈ [-11, 11]`.
    - Portrait Mobile: Otomatis geser `x` lebih melebar dan kurangi kepadatan daun luar sebesar 35% agar layar HP tetap lapang untuk nobar & teks `HAPPY NEW YEAR / 2027`.
  - **Instanced 3D Leaf Cards:** Ribuan klaster daun berbentuk lanceolate/gugus ranting (di-generate prosedural ke `CanvasTexture` alpha sharp). Shader mendukung:
    - Sway cabang utama + flutter ujung daun (wind gusts sinkron dengan rumput Phase 3).
    - **Backlit Subsurface Scattering (SSS):** Saat cahaya kembang api berada di belakang daun (`dot(viewDir, -lightDir)` tinggi), daun menyala hangat tembus cahaya sesuai warna ledakan, bukan hitam pekat.
    - AlphaTest `0.45` (bukan `transparent: true` berat) agar depth buffer & performa mobile tetap tajam.
- **Integrasi (Seam) dengan Kode Lama:**
  - Berbagi uniform angin (`uWindTime`, `uWindStrength`) dan `uLight*` dari `SceneManager.ts`.
  - Posisi dasar batang menempel akurat di `getTerrainHeight(x, z) - 0.15`.
- **Budget Performa:** ≤ 4 draw calls (batang digabung per material, 1–2 `InstancedMesh` daun), total segitiga < 120k desktop / < 55k mobile.
- **Verifikasi & Definition of Done:**
  - [x] Pohon memiliki batang & cabang 3D meruncing bertekstur kulit kayu PBR (bukan silinder kaku).
  - [x] Daun bergoyang mengikuti embusan angin & tepi tajuk berpendar warna kembang api (SSS backlight).
  - [x] Di resolusi portrait HP (e.g. `390×844`), langit tengah tetap bersih dan tidak tertutup pohon.
  - [x] `npx tsc --noEmit` & `npm run build` exit code 0.

---

### Phase 5 — Real-Time Half-Res Volumetric Clouds & Valley Mist
- **Tujuan:** Menambahkan **awan volumetrik real-time** pada render target **resolusi setengah (half-res)** agar tetap kencang di GPU laptop/HP, lengkap dengan pencahayaan bulan **Henyey-Greenstein**, penyinaran bawah awan (*underside bounce*) dinamis oleh setiap ledakan kembang api, serta kabut lembah berlapis (*valley mist*).
- **File yang Dibuat / Diubah:**
  - `src/engine3d/shaders/volumetricClouds.glsl.ts` — baru.
  - `src/engine3d/VolumetricCloudPass.ts` — baru.
  - `src/engine3d/SceneManager.ts` — integrasi pass half-res cloud & valley mist.
- **Spesifikasi Teknis Eksak:**
  - **Half-Res Render Target:** `WebGLRenderTarget(w * cloudScale, h * cloudScale)` (`cloudScale`: `0.5` ultra, `0.4` balanced, `0.33` mobile), komposit bilinear/soft alpha di atas `SkyDomePass` dan di belakang kembang api (kecuali lapisan awan rendah tipis).
  - **Raymarching Layer Awan 3D:** Slab ketinggian awan `y ∈ [78, 125]` menggunakan kombinasi fBm + Worley billow di fragment shader:
    - Langkah raymarch hemat: `16–24` steps (`ultra`), `12` (`balanced`), `8` (`mobile`) + blue-noise/hash jitter untuk menghilangkan banding.
    - Drift angin konstan & perlahan berubah bentuk (evolusi 3D noise).
  - **Pencahayaan Awan Realistis:**
    - **Silver Lining Bulan:** Phase function Henyey-Greenstein (`g ≈ 0.65`).
    - **Dynamic Firework Underside Lighting:** Setiap dari `8` lampu kembang api menerangi bagian bawah awan sesuai jarak & sudut normal densitas, menciptakan momen dramatis saat ledakan `mega` menerangi seluruh langit malam.
  - **Valley Mist:** 2–3 lapisan sheet kabut rendah (`y ∈ [-4, 4]`, `z ∈ [-75, -18]`) dengan shader noise scroll halus yang ikut berpendar lembut saat ada ledakan besar.
- **Integrasi (Seam) dengan Kode Lama:**
  - Otomatis membaca `uLight*` yang sama dan ter-resize bersama `SceneManager.resize()`.
  - Beri opsi `enabled` di `QualityManager` jika pengguna memilih mode hemat baterai ekstrem.
- **Budget Performa:** Fragment GPU < 2.5ms desktop / < 3.5ms mobile (dijamin oleh half-res + step budget).
- **Verifikasi & Definition of Done:**
  - [x] Awan tampak bervolume 3D, melayang lembut, dengan tepi perak (silver lining) di sekitar bulan.
  - [x] Saat lampu kembang api uji menyala, bagian bawah awan di dekat titik ledak menyala sesuai warna palet.
  - [x] Kabut lembah halus memisahkan bukit foreground dari pegunungan jauh.
  - [x] `npx tsc --noEmit` & `npm run build` exit code 0.

---

### Phase 6 — GPU Particle Fireworks System (15k–40k Particles, 3D Shapes & Smoke)
- **Tujuan:** Membangun jantung utama **Canopy 2027** di 3D: sistem kembang api berkapasitas besar di GPU (**15k–40k partikel**) dengan trail terentang mengikuti kecepatan (*velocity-stretched trails*), seluruh **12 bentuk ledakan** dalam ruang 3D sejati (termasuk **opening satu kali `HAPPY NEW YEAR / 2027`** & **`customText`**), compound inner pistil pada tier `mega`, roket corkscrew, shockwave ring, serta **asap volumetrik** yang menyala oleh ledakan.
- **File yang Dibuat / Diubah:**
  - `src/engine3d/shaders/fireworks.glsl.ts` — baru.
  - `src/engine3d/GPUFireworkSystem.ts` — baru.
  - `src/engine3d/SceneManager.ts` & `src/main.ts` — hubungkan event callback (`onLaunch`, `onBurst`, `onCrackle`), `ShowSequencer`, dan `UIController`.
- **Spesifikasi Teknis Eksak:**
  - **Arsitektur GPU Hybrid Hemat CPU:**
    - Gunakan `InstancedBufferGeometry` (quad bilboard tipis per partikel) dengan atribut awal yang di-upload per burst (CPU **tidak** meng-update 40.000 partikel per frame!). Semua integrasi fisika dijalankan di **vertex shader** memakai `(uTime - aSpawnTime)`:
      - `pos(t) = aOrigin + aVel * dragIntegral(t) + 0.5 * vec3(0, -aGravity, 0) * t^2` (plus curl/wobble ringan untuk `willow`/`waterfall`).
      - **Velocity-Stretched Trails:** Hitung kecepatan sesaat `v(t)` di vertex shader, proyeksikan ke screen-space, lalu regangkan quad sepanjang vektor arah gerak dengan ekor transparan & inti putih panas (*incandescent core*).
      - **Color Shift & Twinkle:** Transisi warna `aColorStart → aColorShift → aEmber` (memakai palet dari `src/utils/palettes.ts`) + strobing twinkle acak.
  - **Kapasitas Pool GPU Ring-Buffer:**
    - `ultra`: `40.000` partikel aktif.
    - `balanced`: `25.000` partikel aktif.
    - `mobile`: `14.000` partikel aktif.
  - **Dukungan Penuh 12 Bentuk Ledakan 3D:**
    1. `peony` (bola 3D isotropik + variasi kecepatan)
    2. `chrysanthemum` (ekor panjang melengkung rapat)
    3. `willow` (juntaian emas/ember jatuh lambat)
    4. `ring` (cincin miring 3D acak pitch/yaw)
    5. `palm` (tangkai tebal melengkung keluar + percikan ujung)
    6. `crossette` (sub-split terhitung deterministik di GPU / staged second burst)
    7. `text2027` (**opening satu kali** dua baris `HAPPY NEW YEAR / 2027` di-sample dari offscreen canvas ke titik 3D dengan ketebalan depth kecil)
    8. `heart` (kurva parametrik hati 3D dirotasi ringan)
    9. `star` (bintang 5-titik 3D tajam)
    10. `flower` (kelopak multi-layer 3D + inti kontras)
    11. `waterfall` (tirai turun lebar dengan kilau panjang)
    12. `customText` (teks kustom dari pengguna di-sample ke titik 3D menghadap kamera)
  - **Tier `mega`:** Ukuran radius besar, compound inner pistil core warna kontras, shockwave sphere/ring tipis ber-distorsi, serta memicu `triggerAllCheer()` untuk seluruh avatar di room.
  - **Corkscrew Rockets:** Pool terpisah roket meluncur dari `getTerrainHeight(startX, startZ)` dengan lintasan spiral halus dan semburan spark ekor.
  - **Luminous Smoke Puffs:** Pool `InstancedMesh` billboard asap lembut (`~160` puff) yang mengembang & menyala transparan sesuai warna ledakan berikutnya.
  - **Ekspor `getLightSources()`:** Kembalikan maksimal 8 lampu terkuat untuk menyinari langit, awan, rumput, pohon, lampion, dan Chibi.
- **Integrasi (Seam) dengan Kode Lama:**
  - Buat adapter kompatibel dengan interface minimal yang dibutuhkan `ShowSequencer.ts` dan `UIController.ts` (atau bungkus di kontrak interface `IFireworkEmitter`) sehingga `ShowSequencer` tetap memakai logika anti-repeat, `ambientLobbyMode`, dan **satu kali opening `HAPPY NEW YEAR / 2027`**.
  - Semua klik/swipe/mega/customText tetap mengirim payload `SyncedFireworkPayload` (`xNorm`, `yNorm`) yang sama ke `RoomTransport.ts`.
- **Budget Performa:** ≤ 5 draw calls (particles, rockets, shockwaves, smoke, flash glow), CPU update < 1.5ms bahkan saat Grand Finale 20+ shell.
- **Verifikasi & Definition of Done:**
  - [x] Semua 12 bentuk ledakan + `mega` compound pistil + `HAPPY NEW YEAR / 2027` (sekali di awal masuk room) + `customText` tampil tajam di 3D.
  - [x] Trail partikel meregang mulus mengikuti arah kecepatan (bukan titik bulat statis).
  - [x] Asap tipis menyala saat kembang api baru meledak di dekatnya.
  - [x] Sinkronisasi antar tab (`BroadcastChannel`) maupun WebSocket tetap akurat tanpa mengubah protokol worker.
  - [x] `npx tsc --noEmit` & `npm run build` exit code 0.

---

### Phase 7 — Cinematic HDR Post-Processing (Selective Bloom, Shockwave & Vignette)
- **Tujuan:** Memberi sentuhan akhir sinematik layar lebar melalui pipeline **HDR Post-Processing**: selective bloom hanya untuk partikel terang/inti ledakan/lampion (tanpa membuat langit atau Chibi berkabut), efek shockwave kromatik mikro saat `mega` meledak, vignette halus, dan kontrol adaptive DPR.
- **File yang Dibuat / Diubah:**
  - `src/engine3d/PostProcessingPipeline.ts` — baru.
  - `src/engine3d/SceneManager.ts` — route render melalui `EffectComposer` saat kualitas memungkinkan (`ultra`/`balanced`, atau lightweight pass di `mobile`).
  - `src/engine3d/QualityManager.ts` — tambahkan auto-throttle DPR lembut jika rata-rata FPS turun di bawah `42` selama 3 detik.
- **Spesifikasi Teknis Eksak:**
  - Import dari `three/examples/jsm/postprocessing/*` (`EffectComposer`, `RenderPass`, `UnrealBloomPass`, `ShaderPass`, `OutputPass`).
  - Gunakan HDR `HalfFloatType` render target jika ekstensi `EXT_color_buffer_float` / WebGL2 didukung (fallback `UnsignedByteType` aman di perangkat lawas).
  - **Selective Bloom Tuning:**
    - `threshold = 0.88` (hanya inti kembang api, bintang hero, bulan, dan nyala lampion yang melewati threshold; langit/awan/wajah Chibi tetap bersih).
    - `strength = 0.58` (naik sementara hingga `0.85` saat burst `mega`).
    - `radius = 0.42`.
  - **Custom Final Composite ShaderPass:**
    - Subtle radial chromatic aberration & lens shockwave pulse (aktif singkat `0.28s` hanya pada tier `mega`).
    - Vignette sinematik lembut di sudut layar.
    - Film grain ultra-halus (`~0.012`) untuk mencegah banding gradien langit malam.
  - **Adaptive DPR:** Hysteresis sederhana agar resolusi tidak naik-turun cepat (`cooldown 4s`).
- **Integrasi (Seam) dengan Kode Lama:**
  - Tidak mengubah rendering `NobarUI.ts` (HTML overlay tetap super tajam di luar `EffectComposer`).
- **Budget Performa:** Post-processing overhead < 2.2ms desktop / < 1.2ms atau nonaktif otomatis di mobile low-end.
- **Verifikasi & Definition of Done:**
  - [x] Inti kembang api & teks `2027` berpendar HDR sinematik tanpa membuat teks HUD/avatar buram.
  - [x] Ledakan `mega` menghasilkan denyut shockwave mikro yang terasa hidup tapi tidak mengganggu mata.
  - [x] Tidak ada error WebGL di perangkat yang tidak mendukung `HalfFloatType`.
  - [x] `npx tsc --noEmit` & `npm run build` exit code 0.

---

### Phase 8 — 3D Instanced Sky Lanterns (*Lampion*), GPU Fireflies & 3D Tumbling Leaves
- **Tujuan:** Menghidupkan ruang udara antara bukit, kanopi pohon, dan kembang api dengan **lampion langit 3D instanced** (kertas tembus cahaya hangat yang bergoyang & terdorong gelombang kejut kembang api), **kunang-kunang GPU** di sekitar padang rumput, serta **daun gugur 3D** yang berputar tertiup angin.
- **File yang Dibuat / Diubah:**
  - `src/engine3d/SkyLanterns3D.ts` — baru.
  - `src/engine3d/SceneManager.ts` — update & render `SkyLanterns3D`, hubungkan fungsi `releaseLantern()` dan `pulseNearbyLanterns()` dari interaksi user / burst kembang api.
- **Spesifikasi Teknis Eksak:**
  - **3D Sky Lanterns (`InstancedMesh`, 28–55 lampion):**
    - Geometri silinder-lampion berprofil cembung (`LatheGeometry`, 8 segmen rendah tapi halus) dengan shader kertas hangat translucent + kerlip api lilin internal + drift arus udara naik perlahan.
    - Saat kembang api meledak dekat lampion (`pulseNearbyLanterns(worldPos, radius)`), lampion sedikit terdorong keluar & bergoyang oleh gelombang kejut.
    - Tombol/aksi lepas lampion dari UI (`sky.releaseLantern()`) ikut menerbangkan lampion 3D dari atas bukit.
  - **GPU Fireflies (*Kunang-kunang*):** `Points` (`180` desktop / `80` mobile) melayang rendah di atas permukaan `getTerrainHeight(x, z) + [0.3..3.2]` dengan kurva Lissajous organik dan denyut kuning-hijau lembut.
  - **3D Tumbling Leaves:** `InstancedMesh` (`90` desktop / `40` mobile) jatuh spiral melintasi ruang kiri/kanan dekat pohon saat wind gust menguat, bereaksi terhadap backlight kembang api.
- **Integrasi (Seam) dengan Kode Lama:**
  - Memenuhi aksi pelepasan lampion yang sebelumnya ditangani `SkyRenderer.ts`.
- **Budget Performa:** 3 draw calls total (lampion, kunang-kunang, daun jatuh), CPU < 0.4ms.
- **Verifikasi & Definition of Done:**
  - [x] Lampion tampak berdimensi 3D dengan kerlip hangat (dan tidak berkedip kasar).
  - [x] Ledakan kembang api di dekat lampion membuat lampion berayun ringan.
  - [x] Kunang-kunang mengikuti kontur bukit rumput dan tidak tenggelam ke tanah.
  - [x] `npx tsc --noEmit` & `npm run build` exit code 0.

---

### Phase 9 — Stylized Chibi Avatars on 3D Hilltop Meadow (Rim-Light Shader & Walk Raycast)
- **Tujuan:** Membawa semua **avatar Chibi kesayangan user** (dengan rambut cowok/cewek, outfit referensi foto, dan **urutan layer rambut belakang paling belakang** yang sudah sempurna!) berdiri nyata di atas **bukit rumput 3D**, lengkap dengan **rim-lighting dinamis dari kembang api 3D**, klik tanah untuk berjalan menggunakan **raycasting terrain**, bayangan kontak lembut (*contact shadow*), nickname pill, speech bubble, dan emote melayang.
- **File yang Dibuat / Diubah:**
  - `src/engine3d/shaders/avatarRim.glsl.ts` — baru.
  - `src/engine3d/Avatar3DStage.ts` — baru.
  - `src/avatar/AvatarRenderer.ts` — pastikan fungsi helper render 1 avatar ke canvas eksternal (`drawChibiAvatar`) bersih & bisa dipakai ulang oleh `Avatar3DStage` **tanpa mengubah visual/Z-order**.
  - `src/engine3d/SceneManager.ts` & `src/main.ts` — arahkan raycast klik padang rumput ke `TerrainBuilder`, sinkronkan `posX` ternormalisasi.
- **Spesifikasi Teknis Eksak:**
  - **HiDPI Sprite Caching (`CanvasTexture` per Participant):**
    - Setiap `Participant` memiliki offscreen canvas (`256×320` atau `320×400` di `ultra`) yang me-render Chibi lewat `drawChibiAvatar()` dari `src/avatar/AvatarRenderer.ts`.
    - Texture hanya di-redraw saat state berubah (profil berganti, animasi walk/cheer/wave/blink/breathe berjalan di ~15–20 FPS terkontrol untuk hemat bandwidth GPU di room ramai).
  - **Penempatan di Kurva Bukit 3D:**
    - Konversi `posX ∈ [0.06..0.94]` → `worldX = lerp(-9.5, 9.5, (posX - 0.06) / 0.88)`.
    - Tambahkan offset kedalaman kecil deterministik `worldZ = 6.2 + sin(hash(id)) * 0.9` agar saat berkumpul tidak saling tumpang tindih kaku (tetap terlihat rapi bersebelahan nobar!).
    - `worldY = getTerrainHeight(worldX, worldZ)` sehingga sepatu Chibi menapak rumput tepat dengan **contact shadow decal** bulat lembut di tanah.
  - **Custom 3D Rim-Light Shader (`avatarRim.glsl.ts`):**
    - Tetap mempertahankan warna kulit, mata, dan lineart espresso Chibi agar tidak terlihat gelap/suram di malam hari (ambient floor cukup tinggi).
    - Hitung deteksi tepi alpha dari `CanvasTexture` + arah relatif ke `8` lampu kembang api `uLightPos`, sehingga tepi rambut/bahu Chibi **berpendar rim-light** mengikuti posisi & warna kembang api yang meledak di atas mereka!
  - **Click-to-Walk Terrain Raycasting:**
    - Klik area bukit (`TerrainBuilder` mesh) mengembalikan `hit.point.x` → konversi balik ke `posX` ternormalisasi `[0.06..0.94]` lalu kirim via `transport.sendMove(posX)`.
  - **Nickname Pills, Speech Bubbles & Emotes:**
    - Gunakan proyeksi `worldPos.project(camera)` ke layer overlay ringan HTML/CSS (atau CSS 2D transform) agar teks nickname (`★` untuk diri sendiri), speech bubble, dan emoji reaksi tetap **tajam di semua DPR**, mudah dibaca di HP, dan tidak buram oleh bloom HDR!
- **Integrasi (Seam) dengan Kode Lama:**
  - `AvatarCatalog.ts`, `MaleHairRenderer.ts`, `FemaleHairRenderer.ts`, dan Z-order `drawBackHair` di `AvatarRenderer.ts` **100% utuh tanpa modifikasi style**.
  - `NobarUI.ts` preview modal kreator tetap memakai Canvas HiDPI `210×210` yang sudah tajam.
- **Budget Performa:** 1 billboard mesh + 1 shadow decal per participant; lancar hingga `25+` avatar di satu room.
- **Verifikasi & Definition of Done:**
  - [x] Avatar cewek (`Long Wave` dll.) tetap memiliki rambut belakang di belakang leher & badan.
  - [x] Kaki avatar menapak mulus mengikuti elevasi bukit rumput 3D dengan bayangan kontak.
  - [x] Tepi karakter berpendar rim-light sinkron dengan warna ledakan kembang api.
  - [x] Klik bukit memindahkan karakter dan tersinkronisasi ke tab/user lain di room yang sama.
  - [x] Nickname & speech bubble tetap tajam (tidak terkena blur bloom).
  - [x] `npx tsc --noEmit` & `npm run build` exit code 0.

---

### Phase 10 — Spatial 3D Audio (HRTF), Quality Toggle UI, Worker Verification & GitHub Pages Deploy
- **Tujuan:** Menyempurnakan imersi dengan **audio spasial 3D sejati (`PannerNode` HRTF + speed-of-sound delay & air absorption low-pass)**, menambahkan tombol **pengaturan kualitas/renderer (`Auto / Ultra / Balanced / Mobile / 2D Klasik`)** di UI, menjadikan mode 3D sebagai pengalaman utama, memverifikasi `worker/`, serta melakukan build & deploy ke GitHub Pages.
- **File yang Dibuat / Diubah:**
  - `src/engine/audio/AudioEngine.ts` — perluas `playLaunch`/`playBurst`/`playCrackle` dengan overload opsional koordinat 3D `(x, y, z)` relatif terhadap posisi listener kamera (`PannerNode` HRTF + `BiquadFilterNode` air absorption berdasarkan jarak + delay kecepatan suara `distance / 343` ter-clamp agar tetap punchy).
  - `src/ui/UIController.ts` / `src/ui/NobarUI.ts` / `src/styles.css` — tambahkan toggle ringkas kualitas grafis (`Ultra`, `Balanced`, `Mobile`, `2D`) tersimpan di `localStorage`.
  - `src/main.ts` — jadikan mode **3D Realistis sebagai default** dengan fallback otomatis ke 2D jika WebGL tidak tersedia atau user memilih `2D Klasik`.
  - `README.md` — perbarui dokumentasi fitur 3D, preset kualitas, dan query parameter debug.
- **Spesifikasi Teknis Eksak:**
  - **Spatial 3D Audio (`AudioEngine.ts`):**
    - `ctx.listener` disinkronkan dengan arah kamera parallax.
    - `PannerNode`: `panningModel = 'HRTF'`, `distanceModel = 'inverse'`, `refDistance = 24`, `maxDistance = 180`, `rolloffFactor = 0.8`.
    - **Air Absorption:** Low-pass cutoff halus dari `~14000 Hz` (dekat) turun ke `~2400 Hz` (jauh) + jeda rambat bunyi realistis yang di-clamp `0.04s–0.42s`.
    - Kompresor master tetap menjaga suara grand finale tidak clipping.
  - **Quality & Renderer Selector:**
    - Ditempatkan rapi di toolbar/menu agar tidak memenuhi layar HP.
    - Berubah langsung tanpa refresh jika hanya mengubah kualitas (`Ultra`/`Balanced`/`Mobile`), dan reload aman jika pindah `2D ↔ 3D`.
  - **Verifikasi Cloudflare Worker:**
    - Jalankan `npx tsc --noEmit` di dalam `c:\fireworks\worker` untuk memastikan tidak ada regresi backend Durable Objects.
  - **Build & Deploy Publik:**
    - Jalankan `npx tsc --noEmit` dan `npm run build` di root.
    - Commit & push ke `main`, lalu deploy isi `dist/` ke branch orphan `gh-pages` (tanpa `.github/workflows/*.yml`).
- **Budget Performa Akhir:**
  - Desktop menengah: stabil `60 FPS` pada preset `Balanced`/`Ultra`.
  - Smartphone kelas menengah: stabil `45–60 FPS` pada preset `Mobile` (dengan adaptive DPR).
- **Verifikasi & Definition of Done:**
  - [x] Suara ledakan dari kiri/kanan/jauh terasa memiliki posisi spasial 3D & pantulan frekuensi atmosfer.
  - [x] Preset kualitas dapat diganti & tersimpan di `localStorage`.
  - [x] `worker/` lulus `npx tsc --noEmit`.
  - [x] Root project lulus `npx tsc --noEmit && npm run build`.
  - [x] Fallback `?renderer=2d` tetap berfungsi utuh.
  - [x] Deploy `gh-pages` berhasil dan situs publik `https://keitaa26.github.io/canopy-2027/` menyajikan versi terbaru.

---

## 4. Progress Tracker & Cara Menjalankan Satu per Satu

### 4.1 Tabel Status Fase
| Fase | Nama | Status | Catatan / Verifikasi |
| --- | --- | --- | --- |
| Phase 1 | Three.js Core, Camera Rig, ACES Filmic & Quality Tiers | `[x]` Selesai | `three@^0.188.0`, `QualityManager.ts`, `SceneManager.ts`, preview `?renderer=3d` & fallback 2D; build exit 0 |
| Phase 2 | Atmospheric Scattering Sky Dome, Stars & Moon | `[x]` Selesai | `noise.glsl.ts`, `skyDome.glsl.ts`, `SkyDomePass.ts` (3 draw calls); Rayleigh+Mie, aurora, moon halo, dynamic bounce, shooting stars; build exit 0 |
| Phase 3 | Procedural Terrain, PBR Textures & Instanced Grass | `[x]` Selesai | `PBRMaterialFactory.ts` (seamless albedo/normal/roughness/AO), `grassAndLeaf.glsl.ts`, `TerrainBuilder.ts` (5 draw calls, `getTerrainHeight`, 2 ridges, rocks, instanced grass); build exit 0 |
| Phase 4 | Procedural 3D Tree Canopy, PBR Bark & Leaf SSS | `[x]` Selesai | `ProceduralCanopy3D.ts` (`CatmullRomCurve3`, PBR bark, instanced leaf cards SSS), framing mobile `-35%`; build exit 0 |
| Phase 5 | Half-Res Volumetric Clouds & Valley Mist | `[x]` Selesai | `volumetricClouds.glsl.ts`, `VolumetricCloudPass.ts` (half-res fBm+Worley raymarch, HG moonlight, firework underside bounce, 3 mist sheets); build exit 0 |
| Phase 6 | GPU Particle Fireworks System (15k–40k & 12 Shapes) | `[x]` Selesai | `fireworks.glsl.ts`, `GPUFireworkSystem.ts` (4 draw calls, ring-buffer `addUpdateRange`, 12 shapes 3D, rockets, shockwaves, lit smoke), `IFireworkEmitter` router; build exit 0 |
| Phase 7 | HDR Post-Processing (Selective Bloom & Shockwave) | `[x]` Selesai | `PostProcessingPipeline.ts` (`EffectComposer`, `UnrealBloomPass` threshold `0.88`, `OutputPass`, `mega` shockwave/chroma, vignette, film grain) + adaptive DPR di `QualityManager.ts`; build exit 0 |
| Phase 8 | 3D Sky Lanterns, GPU Fireflies & Tumbling Leaves | `[x]` Selesai | `ISkyInteractor`, `SkyLanterns3D.ts` (3 draw calls: `LatheGeometry` lampion HDR, GPU fireflies, tumbling leaves SSS) terhubung ke burst impulse; build exit 0 |
| Phase 9 | Stylized Chibi Avatars di Bukit 3D + Rim-Light | `[x]` Selesai | `avatarRim.glsl.ts`, `Avatar3DStage.ts` (reuse `drawChibiAvatar` 100% utuh, contact shadow, grass parting, HTML projected pills/bubbles/emotes, terrain click-to-walk raycast); build exit 0 |
| Phase 10 | Spatial 3D Audio, Quality UI, Worker & Deploy | `[x]` Selesai | `AudioEngine` HRTF + air absorption + speed-of-sound delay, popover kualitas (`Ultra`/`Balanced`/`Mobile`/`2D`), default 3D, `worker` & root build exit 0, pushed `main` & `gh-pages` |

### 4.2 Template Prompt Copy-Paste untuk Menjalankan Setiap Fase
Salin dan kirim pesan berikut ke agent (ganti angka `X` dengan nomor fase yang ingin dijalankan):

```text
Kerjakan Phase X dari c:\fireworks\REALISTIC_UPGRADE_PLAN.md.
Ikuti semua Aturan Preservasi Wajib (Bagian 1), spesifikasi teknis Phase X, dan jangan ubah modul di luar cakupan fase ini.
Setelah selesai:
1. Jalankan npx tsc --noEmit dan npm run build (gunakan `;` di PowerShell 5.1, jangan `&&`).
2. Perbarui status checklist dan Tabel Status Fase untuk Phase X di REALISTIC_UPGRADE_PLAN.md.
3. Jangan start dev server di background, dan laporkan ringkas file apa saja yang dibuat/diubah serta cara mencobanya.
```

> **Tips:** Setelah Phase 6 (kembang api GPU) dan Phase 9 (avatar Chibi 3D) selesai, luangkan waktu 1 menit untuk mengetes tampilannya di browser (`?renderer=3d`) dan memberi feedback visual (misalnya ukuran `mega`, kepadatan awan, atau terang rim-light) sebelum melanjutkan ke fase berikutnya.
