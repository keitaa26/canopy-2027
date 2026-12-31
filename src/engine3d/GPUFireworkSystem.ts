import * as THREE from 'three';
import type {
  BurstShape,
  CameraShake,
  FireworkCallbacks,
  FireworkLight3D,
  FireworkPalette,
  IFireworkEmitter,
  LaunchOptions,
  RGB,
  ShellTier,
} from '../types/fireworks';
import { clamp, lerp, pickRandom, randomRange } from '../utils/math';
import {
  getContrastingPalette,
  getNextVariedPalette,
  RAINBOW_HUES,
} from '../utils/palettes';
import type { QualityManager } from './QualityManager';
import type { SharedLightUniforms } from './SceneManager';
import { getTerrainHeight } from './TerrainBuilder';
import {
  FIREWORK_PARTICLE_FRAGMENT_SHADER,
  FIREWORK_PARTICLE_VERTEX_SHADER,
  ROCKET_FRAGMENT_SHADER,
  ROCKET_VERTEX_SHADER,
  SHOCKWAVE_FRAGMENT_SHADER,
  SHOCKWAVE_VERTEX_SHADER,
  SMOKE_FRAGMENT_SHADER,
  SMOKE_VERTEX_SHADER,
} from './shaders/fireworks.glsl';

interface TierSpec {
  particleScale: number;
  speedScale: number;
  lifeScale: number;
  sizeScale: number;
  flightTime: [number, number];
  shakeMag: number;
  lightIntensity: number;
  lightRadius: number;
  smokeCount: number;
}

const TIER_SPEC: Record<ShellTier, TierSpec> = {
  small: {
    particleScale: 0.62,
    speedScale: 0.72,
    lifeScale: 0.85,
    sizeScale: 0.88,
    flightTime: [0.85, 1.15],
    shakeMag: 0.4,
    lightIntensity: 0.9,
    lightRadius: 24,
    smokeCount: 3,
  },
  medium: {
    particleScale: 0.95,
    speedScale: 0.96,
    lifeScale: 1.0,
    sizeScale: 1.0,
    flightTime: [1.0, 1.32],
    shakeMag: 0.9,
    lightIntensity: 1.35,
    lightRadius: 34,
    smokeCount: 5,
  },
  large: {
    particleScale: 1.32,
    speedScale: 1.24,
    lifeScale: 1.18,
    sizeScale: 1.15,
    flightTime: [1.15, 1.48],
    shakeMag: 1.8,
    lightIntensity: 2.0,
    lightRadius: 46,
    smokeCount: 8,
  },
  mega: {
    particleScale: 1.9,
    speedScale: 1.62,
    lifeScale: 1.38,
    sizeScale: 1.32,
    flightTime: [1.28, 1.65],
    shakeMag: 3.6,
    lightIntensity: 3.2,
    lightRadius: 68,
    smokeCount: 12,
  },
};

const DEFAULT_SHAPES: readonly BurstShape[] = [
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

const MAX_ROCKETS = 64;
const MAX_SHOCKWAVES = 40;
const MAX_SMOKE = 160;
const MAX_LIGHTS = 12;

interface Rocket3D {
  active: boolean;
  origin: THREE.Vector3;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  target: THREE.Vector3;
  age: number;
  flightTime: number;
  gravity: number;
  wobbleAmp: number;
  wobbleFreq: number;
  wobblePhase: number;
  corkscrew: boolean;
  trailTimer: number;
  tier: ShellTier;
  shape: BurstShape;
  palette: FireworkPalette;
  multiColor: boolean;
  customText?: string;
  xNorm: number;
  yNorm: number;
}

interface PendingCrossette {
  origin: THREE.Vector3;
  vel: THREE.Vector3;
  delay: number;
  drag: number;
  gravity: number;
  elapsed: number;
  color: RGB;
  ember: RGB;
  tier: ShellTier;
  xNorm: number;
}

interface Shockwave3D {
  active: boolean;
  center: THREE.Vector3;
  color: THREE.Color;
  radius: number;
  maxRadius: number;
  age: number;
  life: number;
  baseAlpha: number;
  mode: 0 | 1; // 0 = ring, 1 = central flash
  thickness: number;
}

interface SmokePuff3D {
  active: boolean;
  center: THREE.Vector3;
  vel: THREE.Vector3;
  baseColor: THREE.Color;
  radius: number;
  growRate: number;
  age: number;
  life: number;
  baseAlpha: number;
  rotation: number;
  rotSpeed: number;
  seed: number;
}

interface ActiveLight3D extends FireworkLight3D {
  age: number;
  life: number;
  maxIntensity: number;
}

interface StaggeredShot {
  delay: number;
  options: LaunchOptions;
}

export class GPUFireworkSystem implements IFireworkEmitter {
  private readonly scene: THREE.Scene;
  private readonly group: THREE.Group;
  private readonly callbacks: FireworkCallbacks;
  private readonly maxParticles: number;

  // Draw call 1: GPU particle ring buffer
  private readonly particleGeometry: THREE.InstancedBufferGeometry;
  private readonly particleMaterial: THREE.ShaderMaterial;
  private readonly attrOrigin: THREE.InstancedBufferAttribute;
  private readonly attrVel: THREE.InstancedBufferAttribute;
  private readonly attrTiming: THREE.InstancedBufferAttribute;
  private readonly attrColorStart: THREE.InstancedBufferAttribute;
  private readonly attrColorShift: THREE.InstancedBufferAttribute;
  private readonly attrEmber: THREE.InstancedBufferAttribute;
  private readonly attrStyle: THREE.InstancedBufferAttribute;
  private readonly attrExtra: THREE.InstancedBufferAttribute;
  private writeCursor = 0;
  private dirtyStart = -1;
  private dirtyCount = 0;
  private dirtyWrapped = false;

  // Draw call 2: Corkscrew rockets
  private readonly rocketGeometry: THREE.InstancedBufferGeometry;
  private readonly rocketMaterial: THREE.ShaderMaterial;
  private readonly rAttrPos: THREE.InstancedBufferAttribute;
  private readonly rAttrVel: THREE.InstancedBufferAttribute;
  private readonly rAttrColor: THREE.InstancedBufferAttribute;
  private readonly rAttrParams: THREE.InstancedBufferAttribute;
  private readonly rockets: Rocket3D[] = [];

  // Draw call 3: Shockwave rings & central flashes
  private readonly shockGeometry: THREE.InstancedBufferGeometry;
  private readonly shockMaterial: THREE.ShaderMaterial;
  private readonly swAttrCenter: THREE.InstancedBufferAttribute;
  private readonly swAttrColor: THREE.InstancedBufferAttribute;
  private readonly swAttrParams: THREE.InstancedBufferAttribute;
  private readonly shockwaves: Shockwave3D[] = [];

  // Draw call 4: Dynamically-lit volumetric smoke puffs
  private readonly smokeGeometry: THREE.InstancedBufferGeometry;
  private readonly smokeMaterial: THREE.ShaderMaterial;
  private readonly smAttrCenter: THREE.InstancedBufferAttribute;
  private readonly smAttrColor: THREE.InstancedBufferAttribute;
  private readonly smAttrParams: THREE.InstancedBufferAttribute;
  private readonly smokePuffs: SmokePuff3D[] = [];

  private readonly lights: ActiveLight3D[] = [];
  private readonly staggeredShots: StaggeredShot[] = [];
  private readonly pendingCrossettes: PendingCrossette[] = [];

  private readonly scratchColor = new THREE.Color();
  private readonly scratchShift = new THREE.Color();
  private readonly scratchEmber = new THREE.Color();
  private readonly shake: CameraShake = { x: 0, y: 0 };

  private readonly textCanvas: HTMLCanvasElement;
  private readonly textCtx: CanvasRenderingContext2D | null;

  private width = 1280;
  private height = 720;
  private currentTime = 0;
  private crackleCooldown = 0;
  private shakeMag = 0;
  private disposed = false;

  constructor(
    scene: THREE.Scene,
    quality: QualityManager,
    sharedLights: SharedLightUniforms,
    fogColor: THREE.Color,
    fogDensity: number,
    callbacks: FireworkCallbacks = {},
  ) {
    this.scene = scene;
    this.callbacks = callbacks;
    this.maxParticles = quality.getSettings().maxParticles;

    this.group = new THREE.Group();
    this.group.name = 'gpu-fireworks-group';

    this.textCanvas = document.createElement('canvas');
    this.textCanvas.width = 512;
    this.textCanvas.height = 192;
    this.textCtx = this.textCanvas.getContext('2d');

    const quadGeo = new THREE.PlaneGeometry(1, 1);

    // 1. GPU Particle Ring Buffer (Draw call 1)
    this.particleGeometry = new THREE.InstancedBufferGeometry();
    this.particleGeometry.setAttribute('position', quadGeo.attributes.position.clone());
    this.particleGeometry.setAttribute('uv', quadGeo.attributes.uv.clone());
    this.particleGeometry.setIndex(quadGeo.index ? quadGeo.index.clone() : null);
    this.particleGeometry.instanceCount = this.maxParticles;

    this.attrOrigin = new THREE.InstancedBufferAttribute(new Float32Array(this.maxParticles * 3), 3);
    this.attrVel = new THREE.InstancedBufferAttribute(new Float32Array(this.maxParticles * 3), 3);
    this.attrTiming = new THREE.InstancedBufferAttribute(new Float32Array(this.maxParticles * 4), 4);
    this.attrColorStart = new THREE.InstancedBufferAttribute(new Float32Array(this.maxParticles * 3), 3);
    this.attrColorShift = new THREE.InstancedBufferAttribute(new Float32Array(this.maxParticles * 3), 3);
    this.attrEmber = new THREE.InstancedBufferAttribute(new Float32Array(this.maxParticles * 3), 3);
    this.attrStyle = new THREE.InstancedBufferAttribute(new Float32Array(this.maxParticles * 4), 4);
    this.attrExtra = new THREE.InstancedBufferAttribute(new Float32Array(this.maxParticles * 2), 2);

    const pAttrs = [
      this.attrOrigin,
      this.attrVel,
      this.attrTiming,
      this.attrColorStart,
      this.attrColorShift,
      this.attrEmber,
      this.attrStyle,
      this.attrExtra,
    ];
    for (const attr of pAttrs) {
      attr.setUsage(THREE.DynamicDrawUsage);
    }

    this.particleGeometry.setAttribute('aOrigin', this.attrOrigin);
    this.particleGeometry.setAttribute('aVel', this.attrVel);
    this.particleGeometry.setAttribute('aTiming', this.attrTiming);
    this.particleGeometry.setAttribute('aColorStart', this.attrColorStart);
    this.particleGeometry.setAttribute('aColorShift', this.attrColorShift);
    this.particleGeometry.setAttribute('aEmber', this.attrEmber);
    this.particleGeometry.setAttribute('aStyle', this.attrStyle);
    this.particleGeometry.setAttribute('aExtra', this.attrExtra);

    this.particleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAspect: { value: 16 / 9 },
        uPixelRatio: { value: quality.getEffectiveDpr() },
      },
      vertexShader: FIREWORK_PARTICLE_VERTEX_SHADER,
      fragmentShader: FIREWORK_PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particleMesh = new THREE.Mesh(this.particleGeometry, this.particleMaterial);
    particleMesh.name = 'gpu-firework-particles';
    particleMesh.frustumCulled = false;
    particleMesh.renderOrder = 20;
    this.group.add(particleMesh);

    // 2. Corkscrew Rockets (Draw call 2)
    this.rocketGeometry = new THREE.InstancedBufferGeometry();
    this.rocketGeometry.setAttribute('position', quadGeo.attributes.position.clone());
    this.rocketGeometry.setAttribute('uv', quadGeo.attributes.uv.clone());
    this.rocketGeometry.setIndex(quadGeo.index ? quadGeo.index.clone() : null);
    this.rocketGeometry.instanceCount = MAX_ROCKETS;

    this.rAttrPos = new THREE.InstancedBufferAttribute(new Float32Array(MAX_ROCKETS * 3), 3);
    this.rAttrVel = new THREE.InstancedBufferAttribute(new Float32Array(MAX_ROCKETS * 3), 3);
    this.rAttrColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX_ROCKETS * 3), 3);
    this.rAttrParams = new THREE.InstancedBufferAttribute(new Float32Array(MAX_ROCKETS * 2), 2);
    for (const a of [this.rAttrPos, this.rAttrVel, this.rAttrColor, this.rAttrParams]) {
      a.setUsage(THREE.DynamicDrawUsage);
    }
    this.rocketGeometry.setAttribute('aPos', this.rAttrPos);
    this.rocketGeometry.setAttribute('aVel', this.rAttrVel);
    this.rocketGeometry.setAttribute('aColor', this.rAttrColor);
    this.rocketGeometry.setAttribute('aParams', this.rAttrParams);

    this.rocketMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uAspect: { value: 16 / 9 },
      },
      vertexShader: ROCKET_VERTEX_SHADER,
      fragmentShader: ROCKET_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const rocketMesh = new THREE.Mesh(this.rocketGeometry, this.rocketMaterial);
    rocketMesh.name = 'gpu-firework-rockets';
    rocketMesh.frustumCulled = false;
    rocketMesh.renderOrder = 19;
    this.group.add(rocketMesh);

    // 3. Shockwaves & Detonation Flashes (Draw call 3)
    this.shockGeometry = new THREE.InstancedBufferGeometry();
    this.shockGeometry.setAttribute('position', quadGeo.attributes.position.clone());
    this.shockGeometry.setAttribute('uv', quadGeo.attributes.uv.clone());
    this.shockGeometry.setIndex(quadGeo.index ? quadGeo.index.clone() : null);
    this.shockGeometry.instanceCount = MAX_SHOCKWAVES;

    this.swAttrCenter = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SHOCKWAVES * 3), 3);
    this.swAttrColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SHOCKWAVES * 3), 3);
    this.swAttrParams = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SHOCKWAVES * 4), 4);
    for (const a of [this.swAttrCenter, this.swAttrColor, this.swAttrParams]) {
      a.setUsage(THREE.DynamicDrawUsage);
    }
    this.shockGeometry.setAttribute('aCenter', this.swAttrCenter);
    this.shockGeometry.setAttribute('aColor', this.swAttrColor);
    this.shockGeometry.setAttribute('aParams', this.swAttrParams);

    this.shockMaterial = new THREE.ShaderMaterial({
      vertexShader: SHOCKWAVE_VERTEX_SHADER,
      fragmentShader: SHOCKWAVE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const shockMesh = new THREE.Mesh(this.shockGeometry, this.shockMaterial);
    shockMesh.name = 'gpu-firework-shockwaves';
    shockMesh.frustumCulled = false;
    shockMesh.renderOrder = 18;
    this.group.add(shockMesh);

    // 4. Dynamically-Lit Volumetric Smoke Puffs (Draw call 4)
    this.smokeGeometry = new THREE.InstancedBufferGeometry();
    this.smokeGeometry.setAttribute('position', quadGeo.attributes.position.clone());
    this.smokeGeometry.setAttribute('uv', quadGeo.attributes.uv.clone());
    this.smokeGeometry.setIndex(quadGeo.index ? quadGeo.index.clone() : null);
    this.smokeGeometry.instanceCount = MAX_SMOKE;

    this.smAttrCenter = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SMOKE * 3), 3);
    this.smAttrColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SMOKE * 3), 3);
    this.smAttrParams = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SMOKE * 4), 4);
    for (const a of [this.smAttrCenter, this.smAttrColor, this.smAttrParams]) {
      a.setUsage(THREE.DynamicDrawUsage);
    }
    this.smokeGeometry.setAttribute('aCenter', this.smAttrCenter);
    this.smokeGeometry.setAttribute('aBaseColor', this.smAttrColor);
    this.smokeGeometry.setAttribute('aParams', this.smAttrParams);

    this.smokeMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uFogColor: { value: fogColor.clone() },
        uFogDensity: { value: fogDensity },
        uLightPos: { value: sharedLights.uLightPos },
        uLightColor: { value: sharedLights.uLightColor },
        uLightIntensity: { value: sharedLights.uLightIntensity },
        uLightRadius: { value: sharedLights.uLightRadius },
        uLightCount: { value: 0 },
      },
      vertexShader: SMOKE_VERTEX_SHADER,
      fragmentShader: SMOKE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const smokeMesh = new THREE.Mesh(this.smokeGeometry, this.smokeMaterial);
    smokeMesh.name = 'gpu-firework-smoke';
    smokeMesh.frustumCulled = false;
    smokeMesh.renderOrder = 12;
    this.group.add(smokeMesh);

    quadGeo.dispose();

    for (let i = 0; i < MAX_ROCKETS; i++) {
      this.rockets.push({
        active: false,
        origin: new THREE.Vector3(),
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        target: new THREE.Vector3(),
        age: 0,
        flightTime: 1,
        gravity: 9.8,
        wobbleAmp: 0,
        wobbleFreq: 8,
        wobblePhase: 0,
        corkscrew: false,
        trailTimer: 0,
        tier: 'medium',
        shape: 'peony',
        palette: getNextVariedPalette(),
        multiColor: false,
        xNorm: 0.5,
        yNorm: 0.3,
      });
    }

    for (let i = 0; i < MAX_SHOCKWAVES; i++) {
      this.shockwaves.push({
        active: false,
        center: new THREE.Vector3(),
        color: new THREE.Color(1, 1, 1),
        radius: 0,
        maxRadius: 1,
        age: 0,
        life: 0.5,
        baseAlpha: 1,
        mode: 0,
        thickness: 0.08,
      });
    }

    for (let i = 0; i < MAX_SMOKE; i++) {
      this.smokePuffs.push({
        active: false,
        center: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        baseColor: new THREE.Color(0.2, 0.2, 0.25),
        radius: 1,
        growRate: 1.5,
        age: 0,
        life: 4,
        baseAlpha: 0.2,
        rotation: 0,
        rotSpeed: 0.1,
        seed: i * 0.37,
      });
    }

    this.scene.add(this.group);
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    const aspect = this.width / this.height;
    this.particleMaterial.uniforms.uAspect.value = aspect;
    this.rocketMaterial.uniforms.uAspect.value = aspect;
  }

  setPixelRatio(dpr: number): void {
    this.particleMaterial.uniforms.uPixelRatio.value = dpr;
  }

  getViewportSize(): { width: number; height: number } {
    return { width: this.width, height: this.height };
  }

  getLights3D(): readonly FireworkLight3D[] {
    return this.lights;
  }

  getCameraShake(): CameraShake {
    return this.shake;
  }

  private screenToWorldSky(xNorm: number, yNorm: number, depthZ: number): THREE.Vector3 {
    const isPortrait = this.height > this.width;
    const halfX = isPortrait ? 18 : 34;
    const tY = clamp((yNorm - 0.09) / (0.66 - 0.09), 0, 1);
    return new THREE.Vector3(
      lerp(-halfX, halfX, clamp(xNorm, 0, 1)),
      lerp(45, 11.5, tY),
      depthZ,
    );
  }

  private markParticleDirty(idx: number): void {
    if (this.dirtyStart === -1) {
      this.dirtyStart = idx;
      this.dirtyCount = 1;
      return;
    }
    const end = (this.dirtyStart + this.dirtyCount) % this.maxParticles;
    if (idx === end && this.dirtyCount < this.maxParticles) {
      this.dirtyCount++;
    } else {
      this.dirtyWrapped = true;
    }
  }

  private flushParticleBuffers(): void {
    if (this.dirtyStart === -1) return;

    const attrs: Array<[THREE.InstancedBufferAttribute, number]> = [
      [this.attrOrigin, 3],
      [this.attrVel, 3],
      [this.attrTiming, 4],
      [this.attrColorStart, 3],
      [this.attrColorShift, 3],
      [this.attrEmber, 3],
      [this.attrStyle, 4],
      [this.attrExtra, 2],
    ];

    if (this.dirtyWrapped || this.dirtyCount >= this.maxParticles) {
      for (const [attr] of attrs) {
        attr.clearUpdateRanges();
        attr.needsUpdate = true;
      }
    } else {
      const start = this.dirtyStart;
      const count = this.dirtyCount;
      const wrapped = start + count > this.maxParticles;
      const firstCount = wrapped ? this.maxParticles - start : count;
      const secondCount = wrapped ? count - firstCount : 0;

      for (const [attr, itemSize] of attrs) {
        attr.clearUpdateRanges();
        attr.addUpdateRange(start * itemSize, firstCount * itemSize);
        if (secondCount > 0) {
          attr.addUpdateRange(0, secondCount * itemSize);
        }
        attr.needsUpdate = true;
      }
    }

    this.dirtyStart = -1;
    this.dirtyCount = 0;
    this.dirtyWrapped = false;
  }

  private emitParticle(
    ox: number,
    oy: number,
    oz: number,
    vx: number,
    vy: number,
    vz: number,
    life: number,
    drag: number,
    gravity: number,
    cStart: RGB,
    cShift: RGB,
    cEmber: RGB,
    size: number,
    trailScale: number,
    twinkleAmp: number,
    holdColorFactor: number,
    flutterAmp = 0,
    spawnDelay = 0,
  ): void {
    const idx = this.writeCursor;
    this.writeCursor = (this.writeCursor + 1) % this.maxParticles;

    const i3 = idx * 3;
    const i4 = idx * 4;
    const i2 = idx * 2;

    const oArr = this.attrOrigin.array as Float32Array;
    oArr[i3] = ox;
    oArr[i3 + 1] = oy;
    oArr[i3 + 2] = oz;

    const vArr = this.attrVel.array as Float32Array;
    vArr[i3] = vx;
    vArr[i3 + 1] = vy;
    vArr[i3 + 2] = vz;

    const tArr = this.attrTiming.array as Float32Array;
    tArr[i4] = this.currentTime + spawnDelay;
    tArr[i4 + 1] = life;
    tArr[i4 + 2] = drag;
    tArr[i4 + 3] = gravity;

    this.scratchColor.setRGB(cStart.r / 255, cStart.g / 255, cStart.b / 255, THREE.SRGBColorSpace);
    this.scratchShift.setRGB(cShift.r / 255, cShift.g / 255, cShift.b / 255, THREE.SRGBColorSpace);
    this.scratchEmber.setRGB(cEmber.r / 255, cEmber.g / 255, cEmber.b / 255, THREE.SRGBColorSpace);

    const csArr = this.attrColorStart.array as Float32Array;
    csArr[i3] = this.scratchColor.r;
    csArr[i3 + 1] = this.scratchColor.g;
    csArr[i3 + 2] = this.scratchColor.b;

    const cshArr = this.attrColorShift.array as Float32Array;
    cshArr[i3] = this.scratchShift.r;
    cshArr[i3 + 1] = this.scratchShift.g;
    cshArr[i3 + 2] = this.scratchShift.b;

    const ceArr = this.attrEmber.array as Float32Array;
    ceArr[i3] = this.scratchEmber.r;
    ceArr[i3 + 1] = this.scratchEmber.g;
    ceArr[i3 + 2] = this.scratchEmber.b;

    const sArr = this.attrStyle.array as Float32Array;
    sArr[i4] = size;
    sArr[i4 + 1] = trailScale;
    sArr[i4 + 2] = twinkleAmp;
    sArr[i4 + 3] = Math.random();

    const eArr = this.attrExtra.array as Float32Array;
    eArr[i2] = holdColorFactor;
    eArr[i2 + 1] = flutterAmp;

    this.markParticleDirty(idx);
  }

  private spawnShockwave(
    center: THREE.Vector3,
    rgb: RGB,
    maxRadius: number,
    life: number,
    alpha: number,
    mode: 0 | 1,
    thickness: number,
  ): void {
    const slot = this.shockwaves.find((s) => !s.active) ?? this.shockwaves[0];
    slot.active = true;
    slot.center.copy(center);
    slot.color.setRGB(rgb.r / 255, rgb.g / 255, rgb.b / 255, THREE.SRGBColorSpace);
    slot.radius = mode === 1 ? maxRadius * 0.45 : maxRadius * 0.08;
    slot.maxRadius = maxRadius;
    slot.age = 0;
    slot.life = life;
    slot.baseAlpha = alpha;
    slot.mode = mode;
    slot.thickness = thickness;
  }

  private spawnSmoke(center: THREE.Vector3, rgb: RGB, count: number, spread: number): void {
    for (let i = 0; i < count; i++) {
      const slot = this.smokePuffs.find((s) => !s.active);
      if (!slot) break;
      slot.active = true;
      slot.center.set(
        center.x + randomRange(-spread, spread),
        center.y + randomRange(-spread * 0.65, spread * 0.65),
        center.z + randomRange(-spread * 0.5, spread * 0.5),
      );
      slot.vel.set(randomRange(-0.9, 0.9), randomRange(0.45, 1.55), randomRange(-0.5, 0.5));
      slot.baseColor.setRGB(rgb.r / 255, rgb.g / 255, rgb.b / 255, THREE.SRGBColorSpace);
      slot.radius = randomRange(2.4, 5.2);
      slot.growRate = randomRange(1.3, 2.8);
      slot.age = 0;
      slot.life = randomRange(3.6, 6.2);
      slot.baseAlpha = randomRange(0.14, 0.28);
      slot.rotation = Math.random() * Math.PI * 2;
      slot.rotSpeed = randomRange(-0.22, 0.22);
      slot.seed = Math.random() * 50;
    }
  }

  private addLight(center: THREE.Vector3, rgb: RGB, intensity: number, radius: number, life: number): void {
    if (this.lights.length >= MAX_LIGHTS) {
      this.lights.sort((a, b) => a.intensity - b.intensity);
      this.lights.shift();
    }
    this.lights.push({
      x: center.x,
      y: center.y,
      z: center.z,
      color: { ...rgb },
      intensity,
      maxIntensity: intensity,
      radius,
      age: 0,
      life,
    });
  }

  launch(options: LaunchOptions = {}): void {
    if (this.disposed) return;

    const tier: ShellTier =
      options.tier ?? pickRandom(['small', 'medium', 'medium', 'large', 'large', 'mega'] as const);
    const shape: BurstShape = options.shape ?? pickRandom(DEFAULT_SHAPES);
    const palette: FireworkPalette = options.palette ?? getNextVariedPalette();
    const multiColor =
      options.multiColor ?? (tier === 'mega' ? Math.random() < 0.65 : Math.random() < 0.38);

    const isText = shape === 'text2027' || shape === 'customText';
    const xNorm =
      options.targetX !== undefined
        ? clamp(options.targetX / Math.max(1, this.width), 0.05, 0.95)
        : isText
          ? 0.5
          : randomRange(this.width < 768 ? 0.16 : 0.18, this.width < 768 ? 0.84 : 0.82);

    const yNorm =
      options.targetY !== undefined
        ? clamp(options.targetY / Math.max(1, this.height), 0.09, 0.66)
        : isText
          ? 0.26
          : randomRange(0.16, tier === 'mega' ? 0.32 : 0.48);

    const depthZ = isText ? -44 : randomRange(-54, -32);
    const target = this.screenToWorldSky(xNorm, yNorm, depthZ);

    if (options.instant) {
      this.spawnBurst3D(target, tier, shape, palette, multiColor, xNorm, options.customText);
      return;
    }

    const startXNorm =
      options.startX !== undefined
        ? clamp(options.startX / Math.max(1, this.width), 0.08, 0.92)
        : clamp(xNorm + randomRange(-0.08, 0.08), 0.08, 0.92);
    const startX = lerp(-24, 24, startXNorm);
    const startZ = depthZ + randomRange(4, 12);
    const startY = Math.max(-7.5, getTerrainHeight(startX, clamp(startZ, -25, 18)));

    const spec = TIER_SPEC[tier];
    const flightTime = randomRange(spec.flightTime[0], spec.flightTime[1]);
    const gravity = 11.5;

    const slot = this.rockets.find((r) => !r.active);
    if (!slot) {
      this.spawnBurst3D(target, tier, shape, palette, multiColor, xNorm, options.customText);
      return;
    }

    slot.active = true;
    slot.origin.set(startX, startY, startZ);
    slot.pos.copy(slot.origin);
    slot.target.copy(target);
    slot.flightTime = flightTime;
    slot.age = 0;
    slot.gravity = gravity;
    slot.vel.set(
      (target.x - startX) / flightTime,
      (target.y - startY + 0.5 * gravity * flightTime * flightTime) / flightTime,
      (target.z - startZ) / flightTime,
    );
    slot.corkscrew = tier === 'large' || tier === 'mega' || Math.random() < 0.3;
    slot.wobbleAmp = slot.corkscrew ? randomRange(0.7, 1.45) : randomRange(0.15, 0.4);
    slot.wobbleFreq = slot.corkscrew ? randomRange(9, 13) : randomRange(4, 7);
    slot.wobblePhase = Math.random() * Math.PI * 2;
    slot.trailTimer = 0;
    slot.tier = tier;
    slot.shape = shape;
    slot.palette = palette;
    slot.multiColor = multiColor;
    slot.customText = options.customText;
    slot.xNorm = xNorm;
    slot.yNorm = yNorm;

    this.callbacks.onLaunch?.(tier, xNorm, { x: startX, y: startY, z: startZ });
  }

  launchFanSalvo(count = 6, reverse = false): void {
    const safeCount = clamp(Math.round(count), 3, 9);
    const sweepPalette = Math.random() < 0.45;
    for (let i = 0; i < safeCount; i++) {
      const idx = reverse ? safeCount - 1 - i : i;
      const t = safeCount > 1 ? idx / (safeCount - 1) : 0.5;
      const targetX = this.width * lerp(0.16, 0.84, t);
      const arch = Math.sin(t * Math.PI);
      const targetY = this.height * (0.44 - arch * 0.22);
      const isHero = Math.abs(t - 0.5) < 0.14;
      this.staggeredShots.push({
        delay: i * 0.11,
        options: {
          targetX,
          targetY,
          tier: isHero ? 'large' : 'medium',
          shape: isHero ? 'chrysanthemum' : pickRandom(['peony', 'ring', 'willow'] as const),
          palette: sweepPalette ? getNextVariedPalette() : undefined,
          multiColor: Math.random() < 0.4,
        },
      });
    }
  }

  launchSwipeBarrage(points: Array<{ x: number; y: number }>): void {
    if (points.length === 0) return;
    const step = Math.max(1, Math.floor(points.length / 6));
    let count = 0;
    for (let i = 0; i < points.length && count < 6; i += step) {
      const pt = points[i];
      this.staggeredShots.push({
        delay: count * 0.08,
        options: {
          targetX: pt.x,
          targetY: pt.y,
          tier: count === 0 ? 'large' : Math.random() < 0.4 ? 'medium' : 'small',
          shape: pickRandom(['peony', 'chrysanthemum', 'ring', 'star', 'flower'] as const),
          palette: getNextVariedPalette(),
          multiColor: Math.random() < 0.5,
        },
      });
      count++;
    }
  }

  spawnCursorSparkle(x: number, y: number, vx: number, vy: number): void {
    const xNorm = clamp(x / Math.max(1, this.width), 0, 1);
    const yNorm = clamp(y / Math.max(1, this.height), 0, 1);
    const p = this.screenToWorldSky(xNorm, yNorm, -26);
    const col: RGB = { r: 255, g: 226, b: 168 };
    const shift: RGB = { r: 190, g: 220, b: 255 };
    const ember: RGB = { r: 255, g: 162, b: 92 };
    for (let i = 0; i < 3; i++) {
      this.emitParticle(
        p.x + randomRange(-0.5, 0.5),
        p.y + randomRange(-0.5, 0.5),
        p.z + randomRange(-0.5, 0.5),
        clamp(vx * 0.025, -4, 4) + randomRange(-1.8, 1.8),
        clamp(-vy * 0.025, -4, 4) + randomRange(-1.2, 2.2),
        randomRange(-1.2, 1.2),
        randomRange(0.32, 0.65),
        2.2,
        4.2,
        col,
        shift,
        ember,
        randomRange(0.32, 0.58),
        0.55,
        0.65,
        0,
      );
    }
  }

  spawnTapRipple(x: number, y: number): void {
    const xNorm = clamp(x / Math.max(1, this.width), 0, 1);
    const yNorm = clamp(y / Math.max(1, this.height), 0, 1);
    const center = this.screenToWorldSky(xNorm, yNorm, -30);
    this.spawnShockwave(center, { r: 255, g: 230, b: 175 }, 4.5, 0.42, 0.65, 0, 0.09);
  }

  private sampleColor(palette: FireworkPalette, multiColor: boolean, index: number, total: number): [RGB, RGB] {
    if (multiColor) {
      const hueIdx = Math.floor((index / Math.max(1, total)) * RAINBOW_HUES.length) % RAINBOW_HUES.length;
      const start = RAINBOW_HUES[hueIdx];
      const next = RAINBOW_HUES[(hueIdx + 2) % RAINBOW_HUES.length];
      return [start, next];
    }
    const roll = (index % 5) / 5;
    if (roll < 0.55) return [palette.primary, palette.secondary];
    if (roll < 0.85) return [palette.secondary, palette.accent];
    return [palette.accent, palette.primary];
  }

  private sampleTextPoints3D(lines: readonly string[], worldWidth: number): Array<{ x: number; y: number }> {
    const ctx = this.textCtx;
    if (!ctx) return [];

    const cw = this.textCanvas.width;
    const ch = this.textCanvas.height;
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (lines.length === 2) {
      ctx.font = '800 44px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      ctx.fillText(lines[0], cw * 0.5, ch * 0.34);
      ctx.font = '900 76px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      ctx.fillText(lines[1], cw * 0.5, ch * 0.72);
    } else {
      const len = lines[0].length;
      const fontSize = clamp(Math.round(92 - len * 3.1), 36, 78);
      ctx.font = `900 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`;
      ctx.fillText(lines[0], cw * 0.5, ch * 0.5);
    }

    const img = ctx.getImageData(0, 0, cw, ch).data;
    const points: Array<{ x: number; y: number }> = [];
    const step = lines.length === 2 ? 4 : 4;
    const aspect = ch / cw;
    const worldHeight = worldWidth * aspect;

    for (let y = 0; y < ch; y += step) {
      for (let x = 0; x < cw; x += step) {
        if (img[(y * cw + x) * 4 + 3] > 140) {
          const px = (x / cw - 0.5) * worldWidth;
          const py = (0.5 - y / ch) * worldHeight;
          points.push({ x: px, y: py });
        }
      }
    }

    // Cap particle budget per text formation cleanly
    const maxPts = this.maxParticles >= 25000 ? 1150 : 680;
    if (points.length > maxPts) {
      const thinned: Array<{ x: number; y: number }> = [];
      const stride = points.length / maxPts;
      for (let i = 0; i < maxPts; i++) {
        thinned.push(points[Math.floor(i * stride)]);
      }
      return thinned;
    }
    return points;
  }

  private spawnBurst3D(
    center: THREE.Vector3,
    tier: ShellTier,
    shape: BurstShape,
    palette: FireworkPalette,
    multiColor: boolean,
    xNorm: number,
    customText?: string,
  ): void {
    const spec = TIER_SPEC[tier];
    const isMega = tier === 'mega';
    const isMobileBudget = this.maxParticles <= 16000;
    const countMult = isMobileBudget ? 0.62 : 1.0;

    // Fire burst audio + avatar cheer hook
    this.callbacks.onBurst?.(
      { x: xNorm * this.width, y: this.height * 0.3, tier, shape, palette },
      xNorm,
      { x: center.x, y: center.y, z: center.z },
    );

    // Dynamic lighting, detonation flash, shockwave, smoke, and micro-shake
    this.addLight(center, palette.primary, spec.lightIntensity, spec.lightRadius, isMega ? 1.85 : 1.15);
    this.spawnShockwave(
      center,
      palette.accent,
      spec.lightRadius * 0.32,
      isMega ? 0.34 : 0.24,
      isMega ? 1.0 : 0.85,
      1,
      0.5,
    );
    this.spawnShockwave(
      center,
      palette.primary,
      spec.lightRadius * (isMega ? 0.44 : 0.28),
      isMega ? 0.82 : 0.56,
      isMega ? 0.92 : 0.58,
      0,
      isMega ? 0.065 : 0.085,
    );
    this.spawnSmoke(center, palette.secondary, spec.smokeCount, spec.speedScale * 3.8);
    this.shakeMag = Math.max(this.shakeMag, spec.shakeMag);

    const baseSpeed = 14.5 * spec.speedScale;
    const baseSize = 1.05 * spec.sizeScale;
    const baseLife = 2.0 * spec.lifeScale;

    if (shape === 'text2027' || shape === 'customText') {
      const lines =
        shape === 'text2027'
          ? (['HAPPY NEW YEAR', '2027'] as const)
          : [(customText?.trim() || '2027').toUpperCase()];
      const isPortrait = this.height > this.width;
      const worldWidth = isPortrait ? 26 : 38;
      const pts = this.sampleTextPoints3D(lines, worldWidth);

      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        const [cs, csh] = this.sampleColor(palette, multiColor, i, pts.length);
        // Expand rapidly to form crisp readable letters in 3D then hover & twinkle
        const vx = pt.x * 1.48 + randomRange(-0.22, 0.22);
        const vy = pt.y * 1.48 + randomRange(-0.22, 0.22);
        const vz = randomRange(-0.9, 0.9);
        this.emitParticle(
          center.x,
          center.y,
          center.z,
          vx,
          vy,
          vz,
          randomRange(3.2, 4.1),
          1.62,
          0.95,
          cs,
          csh,
          palette.ember,
          baseSize * (isPortrait ? 1.05 : 1.18),
          0.25,
          0.62,
          0.92,
          0.12,
        );
      }
      return;
    }

    if (shape === 'ring') {
      const rings = isMega ? 2 : 1;
      const perRing = Math.round(145 * spec.particleScale * countMult);
      const quat = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(randomRange(-0.8, 0.8), randomRange(-0.6, 0.6), randomRange(0, Math.PI)),
      );
      const dir = new THREE.Vector3();
      for (let r = 0; r < rings; r++) {
        const radSpeed = baseSpeed * (r === 0 ? 1.05 : 0.64);
        const colPal = r === 0 ? palette : getContrastingPalette(palette);
        for (let i = 0; i < perRing; i++) {
          const theta = (i / perRing) * Math.PI * 2;
          dir.set(Math.cos(theta), Math.sin(theta), 0).applyQuaternion(quat);
          const [cs, csh] = this.sampleColor(colPal, multiColor, i, perRing);
          const spd = radSpeed * randomRange(0.95, 1.05);
          this.emitParticle(
            center.x,
            center.y,
            center.z,
            dir.x * spd,
            dir.y * spd,
            dir.z * spd,
            baseLife * randomRange(0.88, 1.12),
            1.15,
            4.6,
            cs,
            csh,
            colPal.ember,
            baseSize * 1.1,
            1.15,
            0.35,
            0.12,
          );
        }
      }
      return;
    }

    if (shape === 'heart') {
      const count = Math.round(180 * spec.particleScale * countMult);
      const yaw = randomRange(-0.35, 0.35);
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy =
          13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        const normScale = baseSpeed * 0.068 * randomRange(0.94, 1.06);
        const vx = hx * normScale * cy;
        const vz = hx * normScale * sy + randomRange(-0.8, 0.8);
        const vy = hy * normScale;
        const [cs, csh] = this.sampleColor(palette, multiColor, i, count);
        this.emitParticle(
          center.x,
          center.y,
          center.z,
          vx,
          vy,
          vz,
          baseLife * randomRange(0.95, 1.2),
          1.28,
          3.4,
          cs,
          csh,
          palette.ember,
          baseSize * 1.15,
          0.95,
          0.42,
          0.25,
        );
      }
      return;
    }

    if (shape === 'star') {
      const count = Math.round(170 * spec.particleScale * countMult);
      const points = 5;
      const rot = randomRange(-0.2, 0.2);
      for (let i = 0; i < count; i++) {
        const frac = i / count;
        const seg = Math.floor(frac * points * 2);
        const local = frac * points * 2 - seg;
        const a0 = (seg / (points * 2)) * Math.PI * 2 + rot;
        const a1 = ((seg + 1) / (points * 2)) * Math.PI * 2 + rot;
        const r0 = seg % 2 === 0 ? 1.12 : 0.48;
        const r1 = seg % 2 === 0 ? 0.48 : 1.12;
        const x0 = Math.cos(a0) * r0;
        const y0 = Math.sin(a0) * r0;
        const x1 = Math.cos(a1) * r1;
        const y1 = Math.sin(a1) * r1;
        const spd = baseSpeed * randomRange(0.94, 1.06);
        const [cs, csh] = this.sampleColor(palette, multiColor, i, count);
        this.emitParticle(
          center.x,
          center.y,
          center.z,
          lerp(x0, x1, local) * spd,
          lerp(y0, y1, local) * spd,
          randomRange(-0.9, 0.9),
          baseLife * randomRange(0.92, 1.18),
          1.24,
          3.8,
          cs,
          csh,
          palette.ember,
          baseSize * 1.14,
          1.05,
          0.48,
          0.2,
        );
      }
      return;
    }

    if (shape === 'flower') {
      const petals = 6;
      const count = Math.round(210 * spec.particleScale * countMult);
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2;
        const petal = 0.42 + 0.68 * Math.abs(Math.cos((theta * petals) / 2));
        const spd = baseSpeed * petal * randomRange(0.9, 1.08);
        const [cs, csh] = this.sampleColor(palette, multiColor, i, count);
        this.emitParticle(
          center.x,
          center.y,
          center.z,
          Math.cos(theta) * spd,
          Math.sin(theta) * spd,
          randomRange(-2.5, 2.5),
          baseLife * randomRange(0.95, 1.25),
          1.22,
          4.1,
          cs,
          csh,
          palette.ember,
          baseSize * 1.1,
          1.15,
          0.35,
          0.16,
        );
      }
      // Bright flower pistil center
      const coreCount = Math.round(48 * spec.particleScale * countMult);
      for (let i = 0; i < coreCount; i++) {
        const dir = this.randomSphereDir();
        const spd = baseSpeed * randomRange(0.2, 0.42);
        this.emitParticle(
          center.x,
          center.y,
          center.z,
          dir.x * spd,
          dir.y * spd,
          dir.z * spd,
          baseLife * 0.72,
          1.35,
          3.8,
          palette.accent,
          palette.primary,
          palette.ember,
          baseSize * 1.25,
          0.7,
          0.5,
          0.2,
        );
      }
      return;
    }

    if (shape === 'waterfall') {
      const count = Math.round(240 * spec.particleScale * countMult);
      const spanX = (isMega ? 24 : 16) * spec.speedScale * 0.65;
      for (let i = 0; i < count; i++) {
        const fx = (i / Math.max(1, count - 1) - 0.5) * 2;
        const ox = center.x + fx * spanX + randomRange(-0.8, 0.8);
        const oy = center.y + randomRange(-1.2, 1.6);
        const oz = center.z + randomRange(-2.5, 2.5);
        const [cs, csh] = this.sampleColor(palette, multiColor, i, count);
        this.emitParticle(
          ox,
          oy,
          oz,
          randomRange(-1.8, 1.8),
          randomRange(1.2, 5.5),
          randomRange(-1.5, 1.5),
          baseLife * randomRange(1.3, 1.85),
          0.95,
          7.6,
          cs,
          csh,
          palette.ember,
          baseSize * 1.05,
          1.85,
          0.65,
          0.08,
          randomRange(0.35, 0.85),
        );
      }
      return;
    }

    if (shape === 'palm') {
      const fronds = isMega ? 11 : 8;
      const sparksPerFrond = Math.round(24 * spec.particleScale * countMult);
      for (let f = 0; f < fronds; f++) {
        const az = (f / fronds) * Math.PI * 2 + randomRange(-0.18, 0.18);
        const el = randomRange(0.25, 0.95);
        const fx = Math.cos(az) * Math.cos(el);
        const fy = Math.sin(el);
        const fz = Math.sin(az) * Math.cos(el);
        const fSpeed = baseSpeed * randomRange(0.88, 1.18);
        for (let s = 0; s < sparksPerFrond; s++) {
          const frac = s / sparksPerFrond;
          const spd = fSpeed * lerp(0.32, 1.08, frac);
          this.emitParticle(
            center.x,
            center.y,
            center.z,
            fx * spd + randomRange(-0.7, 0.7),
            fy * spd + randomRange(-0.6, 0.8),
            fz * spd + randomRange(-0.7, 0.7),
            baseLife * randomRange(1.1, 1.45),
            0.96,
            6.8,
            palette.accent,
            palette.primary,
            palette.ember,
            baseSize * lerp(0.9, 1.38, frac),
            1.75,
            0.35,
            0.05,
            0.32,
          );
        }
      }
      return;
    }

    if (shape === 'crossette') {
      const comets = Math.round((isMega ? 24 : 16) * countMult);
      for (let i = 0; i < comets; i++) {
        const dir = this.randomSphereDir();
        const spd = baseSpeed * randomRange(0.88, 1.08);
        const vx = dir.x * spd;
        const vy = dir.y * spd;
        const vz = dir.z * spd;
        const [cs, csh] = this.sampleColor(palette, multiColor, i, comets);
        const splitDelay = randomRange(0.58, 0.82);

        this.emitParticle(
          center.x,
          center.y,
          center.z,
          vx,
          vy,
          vz,
          splitDelay + 0.08,
          1.05,
          5.2,
          cs,
          csh,
          palette.ember,
          baseSize * 1.45,
          1.55,
          0.25,
          0.18,
        );

        this.pendingCrossettes.push({
          origin: center.clone(),
          vel: new THREE.Vector3(vx, vy, vz),
          delay: splitDelay,
          drag: 1.05,
          gravity: 5.2,
          elapsed: 0,
          color: cs,
          ember: palette.ember,
          tier,
          xNorm,
        });
      }
      return;
    }

    // Spherical bursts: peony, chrysanthemum, willow
    const isWillow = shape === 'willow';
    const isChrys = shape === 'chrysanthemum';
    const count = Math.round((isChrys ? 290 : isWillow ? 250 : 220) * spec.particleScale * countMult);
    const drag = isWillow ? 0.92 : isChrys ? 1.05 : 1.24;
    const gravity = isWillow ? 7.8 : isChrys ? 5.2 : 4.6;
    const trailScale = isWillow ? 1.95 : isChrys ? 1.7 : 0.85;
    const flutter = isWillow ? randomRange(0.45, 0.95) : 0;

    for (let i = 0; i < count; i++) {
      const dir = this.randomSphereDir();
      const shellSpread = isChrys ? randomRange(0.76, 1.08) : randomRange(0.55, 1.12);
      const spd = baseSpeed * shellSpread;
      const [cs, csh] = this.sampleColor(palette, multiColor, i, count);
      this.emitParticle(
        center.x,
        center.y,
        center.z,
        dir.x * spd,
        dir.y * spd,
        dir.z * spd,
        baseLife * (isWillow ? randomRange(1.25, 1.65) : randomRange(0.85, 1.2)),
        drag,
        gravity,
        cs,
        csh,
        palette.ember,
        baseSize * (isWillow ? 0.96 : randomRange(0.9, 1.2)),
        trailScale,
        isWillow ? 0.55 : 0.35,
        0.1,
        flutter,
      );
    }

    // Mega tier compound inner pistil core in a contrasting palette
    if (isMega) {
      const innerPal = getContrastingPalette(palette);
      const coreCount = Math.round(130 * countMult);
      for (let i = 0; i < coreCount; i++) {
        const dir = this.randomSphereDir();
        const spd = baseSpeed * randomRange(0.32, 0.54);
        this.emitParticle(
          center.x,
          center.y,
          center.z,
          dir.x * spd,
          dir.y * spd,
          dir.z * spd,
          baseLife * randomRange(0.75, 1.05),
          1.32,
          4.4,
          innerPal.primary,
          innerPal.accent,
          innerPal.ember,
          baseSize * 1.12,
          1.15,
          0.48,
          0.16,
        );
      }
    }
  }

  private randomSphereDir(): { x: number; y: number; z: number } {
    const u = Math.random();
    const v = Math.random();
    const theta = u * Math.PI * 2;
    const cosPhi = 2 * v - 1;
    const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
    return {
      x: sinPhi * Math.cos(theta),
      y: cosPhi,
      z: sinPhi * Math.sin(theta),
    };
  }

  update(dt: number, elapsedSec: number, windStrength: number, _cameraPos: THREE.Vector3): void {
    if (this.disposed) return;

    this.currentTime = elapsedSec;
    this.particleMaterial.uniforms.uTime.value = elapsedSec;
    this.crackleCooldown = Math.max(0, this.crackleCooldown - dt);

    // 1. Drain staggered launches (fan salvos & swipe barrages)
    for (let i = this.staggeredShots.length - 1; i >= 0; i--) {
      const s = this.staggeredShots[i];
      s.delay -= dt;
      if (s.delay <= 0) {
        this.staggeredShots.splice(i, 1);
        this.launch(s.options);
      }
    }

    // 2. Advance corkscrew rockets
    const rPos = this.rAttrPos.array as Float32Array;
    const rVel = this.rAttrVel.array as Float32Array;
    const rCol = this.rAttrColor.array as Float32Array;
    const rPar = this.rAttrParams.array as Float32Array;

    for (let i = 0; i < MAX_ROCKETS; i++) {
      const r = this.rockets[i];
      const i3 = i * 3;
      const i2 = i * 2;

      if (!r.active) {
        rPar[i2 + 1] = 0;
        continue;
      }

      r.age += dt;
      if (r.age >= r.flightTime) {
        r.active = false;
        rPar[i2 + 1] = 0;
        this.spawnBurst3D(r.target, r.tier, r.shape, r.palette, r.multiColor, r.xNorm, r.customText);
        continue;
      }

      const t = r.age;
      const wobble = Math.sin(t * r.wobbleFreq + r.wobblePhase) * r.wobbleAmp;
      const wobbleZ = r.corkscrew ? Math.cos(t * r.wobbleFreq + r.wobblePhase) * r.wobbleAmp : 0;

      r.pos.set(
        r.origin.x + r.vel.x * t + wobble * (1 - t / r.flightTime),
        r.origin.y + r.vel.y * t - 0.5 * r.gravity * t * t,
        r.origin.z + r.vel.z * t + wobbleZ * (1 - t / r.flightTime),
      );

      const curVy = r.vel.y - r.gravity * t;
      rPos[i3] = r.pos.x;
      rPos[i3 + 1] = r.pos.y;
      rPos[i3 + 2] = r.pos.z;

      rVel[i3] = r.vel.x;
      rVel[i3 + 1] = curVy;
      rVel[i3 + 2] = r.vel.z;

      rCol[i3] = 1.0;
      rCol[i3 + 1] = 0.86;
      rCol[i3 + 2] = 0.58;

      rPar[i2] = r.tier === 'mega' ? 1.45 : r.tier === 'large' ? 1.2 : 0.95;
      rPar[i2 + 1] = 1.0;

      // Emit ascending tail sparks directly into GPU ring buffer
      r.trailTimer -= dt;
      if (r.trailTimer <= 0) {
        r.trailTimer = r.tier === 'mega' ? 0.018 : 0.026;
        this.emitParticle(
          r.pos.x,
          r.pos.y,
          r.pos.z,
          randomRange(-1.4, 1.4),
          randomRange(-3.2, -0.6),
          randomRange(-1.4, 1.4),
          randomRange(0.28, 0.55),
          2.0,
          4.2,
          { r: 255, g: 224, b: 146 },
          { r: 255, g: 162, b: 78 },
          { r: 168, g: 72, b: 36 },
          r.tier === 'mega' ? 0.72 : 0.52,
          0.95,
          0.5,
          0,
        );
      }
    }
    this.rAttrPos.needsUpdate = true;
    this.rAttrVel.needsUpdate = true;
    this.rAttrColor.needsUpdate = true;
    this.rAttrParams.needsUpdate = true;

    // 3. Process secondary crossette 4-way splits
    for (let i = this.pendingCrossettes.length - 1; i >= 0; i--) {
      const c = this.pendingCrossettes[i];
      c.elapsed += dt;
      if (c.elapsed >= c.delay) {
        this.pendingCrossettes.splice(i, 1);
        const t = c.delay;
        const dragInt = (1 - Math.exp(-c.drag * t)) / c.drag;
        const px = c.origin.x + c.vel.x * dragInt;
        const py = c.origin.y + c.vel.y * dragInt - 0.5 * c.gravity * t * t;
        const pz = c.origin.z + c.vel.z * dragInt;

        const splitSpeed = c.tier === 'mega' ? 11.5 : 8.5;
        const dirs = [
          [1, 0.3, 0],
          [-1, 0.3, 0],
          [0, 0.4, 1],
          [0, -0.6, -1],
        ];
        for (const [dx, dy, dz] of dirs) {
          this.emitParticle(
            px,
            py,
            pz,
            dx * splitSpeed + randomRange(-1.2, 1.2),
            dy * splitSpeed + randomRange(-1.0, 1.4),
            dz * splitSpeed + randomRange(-1.2, 1.2),
            randomRange(0.85, 1.3),
            1.35,
            5.2,
            c.color,
            { r: 255, g: 245, b: 215 },
            c.ember,
            0.92,
            1.15,
            0.55,
            0.14,
          );
        }
        if (this.crackleCooldown <= 0) {
          this.crackleCooldown = 0.085;
          this.callbacks.onCrackle?.(c.tier, c.xNorm, { x: px, y: py, z: pz });
        }
      }
    }

    // 4. Advance shockwave rings & detonation flashes
    const swCen = this.swAttrCenter.array as Float32Array;
    const swCol = this.swAttrColor.array as Float32Array;
    const swPar = this.swAttrParams.array as Float32Array;
    for (let i = 0; i < MAX_SHOCKWAVES; i++) {
      const s = this.shockwaves[i];
      const i3 = i * 3;
      const i4 = i * 4;
      if (!s.active) {
        swPar[i4 + 1] = 0;
        continue;
      }
      s.age += dt;
      if (s.age >= s.life) {
        s.active = false;
        swPar[i4 + 1] = 0;
        continue;
      }
      const p = clamp(s.age / s.life, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      s.radius = lerp(s.mode === 1 ? s.maxRadius * 0.45 : s.maxRadius * 0.08, s.maxRadius, eased);
      const alpha = s.baseAlpha * (1 - p) * (1 - p);

      swCen[i3] = s.center.x;
      swCen[i3 + 1] = s.center.y;
      swCen[i3 + 2] = s.center.z;
      swCol[i3] = s.color.r;
      swCol[i3 + 1] = s.color.g;
      swCol[i3 + 2] = s.color.b;
      swPar[i4] = s.radius;
      swPar[i4 + 1] = alpha;
      swPar[i4 + 2] = s.mode;
      swPar[i4 + 3] = s.thickness;
    }
    this.swAttrCenter.needsUpdate = true;
    this.swAttrColor.needsUpdate = true;
    this.swAttrParams.needsUpdate = true;

    // 5. Advance volumetric smoke puffs
    const smCen = this.smAttrCenter.array as Float32Array;
    const smCol = this.smAttrColor.array as Float32Array;
    const smPar = this.smAttrParams.array as Float32Array;
    for (let i = 0; i < MAX_SMOKE; i++) {
      const p = this.smokePuffs[i];
      const i3 = i * 3;
      const i4 = i * 4;
      if (!p.active) {
        smPar[i4 + 1] = 0;
        continue;
      }
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        smPar[i4 + 1] = 0;
        continue;
      }
      p.center.x += (p.vel.x + windStrength * 0.95) * dt;
      p.center.y += p.vel.y * dt;
      p.center.z += p.vel.z * dt;
      p.radius += p.growRate * dt;
      p.rotation += p.rotSpeed * dt;

      const norm = clamp(p.age / p.life, 0, 1);
      const fadeIn = Math.min(norm / 0.14, 1);
      const fadeOut = 1 - Math.pow(norm, 1.45);
      const alpha = p.baseAlpha * fadeIn * fadeOut;

      smCen[i3] = p.center.x;
      smCen[i3 + 1] = p.center.y;
      smCen[i3 + 2] = p.center.z;
      smCol[i3] = p.baseColor.r;
      smCol[i3 + 1] = p.baseColor.g;
      smCol[i3 + 2] = p.baseColor.b;
      smPar[i4] = p.radius;
      smPar[i4 + 1] = alpha;
      smPar[i4 + 2] = p.rotation;
      smPar[i4 + 3] = p.seed;
    }
    this.smAttrCenter.needsUpdate = true;
    this.smAttrColor.needsUpdate = true;
    this.smAttrParams.needsUpdate = true;

    // 6. Decay dynamic 3D lights
    for (let i = this.lights.length - 1; i >= 0; i--) {
      const l = this.lights[i];
      l.age += dt;
      if (l.age >= l.life) {
        this.lights.splice(i, 1);
      } else {
        const norm = clamp(l.age / l.life, 0, 1);
        l.intensity = l.maxIntensity * Math.pow(1 - norm, 2.15);
      }
    }
    this.smokeMaterial.uniforms.uLightCount.value = Math.min(this.lights.length, 8);

    // 7. Decay camera micro-shake
    if (this.shakeMag > 0.02) {
      this.shake.x = randomRange(-this.shakeMag, this.shakeMag);
      this.shake.y = randomRange(-this.shakeMag, this.shakeMag);
      this.shakeMag *= Math.exp(-8.5 * dt);
    } else {
      this.shakeMag = 0;
      this.shake.x = 0;
      this.shake.y = 0;
    }

    // 8. Upload only newly modified ring-buffer slice(s) to GPU
    this.flushParticleBuffers();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.scene.remove(this.group);
    this.particleGeometry.dispose();
    this.particleMaterial.dispose();
    this.rocketGeometry.dispose();
    this.rocketMaterial.dispose();
    this.shockGeometry.dispose();
    this.shockMaterial.dispose();
    this.smokeGeometry.dispose();
    this.smokeMaterial.dispose();
  }
}
