import * as THREE from 'three';
import { clamp, lerp } from '../utils/math';
import type { QualityManager } from './QualityManager';
import type { SharedLightUniforms } from './SceneManager';
import {
  SHOOTING_STAR_FRAGMENT_SHADER,
  SHOOTING_STAR_VERTEX_SHADER,
  SKY_DOME_FRAGMENT_SHADER,
  SKY_DOME_VERTEX_SHADER,
  STARFIELD_FRAGMENT_SHADER,
  STARFIELD_VERTEX_SHADER,
} from './shaders/skyDome.glsl';

interface ShootingStarState {
  active: boolean;
  age: number;
  life: number;
  cooldown: number;
  start: THREE.Vector3;
  dir: THREE.Vector3;
  speed: number;
  length: number;
  halfWidth: number;
}

const SHOOTING_STAR_COUNT = 3;
const SKY_RADIUS = 480;
const STAR_RADIUS = 450;
const METEOR_RADIUS = 420;

const SPECTRAL_COLORS: ReadonlyArray<[number, number, number]> = [
  [0.72, 0.82, 1.0], // O/B blue-white
  [0.88, 0.92, 1.0], // A white-blue
  [1.0, 0.98, 0.94], // F warm white
  [1.0, 0.94, 0.80], // G yellow-white
  [1.0, 0.84, 0.66], // K soft amber
  [1.0, 0.72, 0.56], // M pale peach
];

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class SkyDomePass {
  private readonly scene: THREE.Scene;
  private readonly group: THREE.Group;

  private readonly domeMaterial: THREE.ShaderMaterial;
  private readonly domeGeometry: THREE.SphereGeometry;

  private readonly starMaterial: THREE.ShaderMaterial;
  private readonly starGeometry: THREE.BufferGeometry;

  private readonly meteorMaterial: THREE.ShaderMaterial;
  private readonly meteorGeometry: THREE.BufferGeometry;
  private readonly meteorPositions: THREE.BufferAttribute;
  private readonly meteorOpacities: THREE.BufferAttribute;
  private readonly meteors: ShootingStarState[] = [];

  private readonly moonDir = new THREE.Vector3(-0.34, 0.4, -0.85).normalize();
  private readonly moonSunDir = new THREE.Vector3(0.76, 0.24, 0.6).normalize();
  private readonly rng = createSeededRng(20270101);

  private readonly tmpHead = new THREE.Vector3();
  private readonly tmpTail = new THREE.Vector3();
  private readonly tmpCenter = new THREE.Vector3();
  private readonly tmpRight = new THREE.Vector3();

  private disposed = false;

  constructor(
    scene: THREE.Scene,
    quality: QualityManager,
    sharedLights: SharedLightUniforms,
  ) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'sky-dome-pass';

    // 1. Atmospheric Scattering Sky Dome (Draw call 1)
    this.domeGeometry = new THREE.SphereGeometry(SKY_RADIUS, 48, 32);
    this.domeMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMoonDir: { value: this.moonDir },
        uMoonSunDir: { value: this.moonSunDir },
        uLightPos: { value: sharedLights.uLightPos },
        uLightColor: { value: sharedLights.uLightColor },
        uLightIntensity: { value: sharedLights.uLightIntensity },
        uLightRadius: { value: sharedLights.uLightRadius },
        uLightCount: { value: 0 },
      },
      vertexShader: SKY_DOME_VERTEX_SHADER,
      fragmentShader: SKY_DOME_FRAGMENT_SHADER,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: true,
    });
    const domeMesh = new THREE.Mesh(this.domeGeometry, this.domeMaterial);
    domeMesh.frustumCulled = false;
    domeMesh.renderOrder = -100;
    this.group.add(domeMesh);

    // 2. GPU Starfield with Hero Cross-Glints (Draw call 2)
    const starCount = quality.getSettings().starCount;
    this.starGeometry = this.createStarGeometry(starCount);
    this.starMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: quality.getEffectiveDpr() },
        uMoonDir: { value: this.moonDir },
      },
      vertexShader: STARFIELD_VERTEX_SHADER,
      fragmentShader: STARFIELD_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const starPoints = new THREE.Points(this.starGeometry, this.starMaterial);
    starPoints.frustumCulled = false;
    starPoints.renderOrder = -99;
    this.group.add(starPoints);

    // 3. Shooting Stars Pool (3 meteors in 1 indexed Mesh = Draw call 3)
    const meteorBuild = this.createShootingStarGeometry();
    this.meteorGeometry = meteorBuild.geometry;
    this.meteorPositions = meteorBuild.positions;
    this.meteorOpacities = meteorBuild.opacities;
    this.meteorMaterial = new THREE.ShaderMaterial({
      vertexShader: SHOOTING_STAR_VERTEX_SHADER,
      fragmentShader: SHOOTING_STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const meteorMesh = new THREE.Mesh(this.meteorGeometry, this.meteorMaterial);
    meteorMesh.frustumCulled = false;
    meteorMesh.renderOrder = -98;
    this.group.add(meteorMesh);

    for (let i = 0; i < SHOOTING_STAR_COUNT; i++) {
      this.meteors.push({
        active: false,
        age: 0,
        life: 1.0,
        cooldown: 2.5 + i * 4.2 + this.rng() * 5.0,
        start: new THREE.Vector3(),
        dir: new THREE.Vector3(1, -0.5, 0).normalize(),
        speed: 140,
        length: 48,
        halfWidth: 0.75,
      });
    }

    this.scene.add(this.group);
  }

  private createStarGeometry(count: number): THREE.BufferGeometry {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const heroes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Uniform upper hemisphere distribution with slight bias away from very bottom horizon
      const u = this.rng();
      const v = 0.015 + Math.pow(this.rng(), 0.85) * 0.985;
      const theta = u * Math.PI * 2;
      const sinPhi = Math.sqrt(Math.max(0, 1 - v * v));

      positions[i * 3] = Math.cos(theta) * sinPhi * STAR_RADIUS;
      positions[i * 3 + 1] = v * STAR_RADIUS;
      positions[i * 3 + 2] = Math.sin(theta) * sinPhi * STAR_RADIUS;

      const isHero = this.rng() < 0.025;
      heroes[i] = isHero ? 1.0 : 0.0;
      sizes[i] = isHero ? lerp(7.5, 13.0, this.rng()) : lerp(1.6, 4.4, Math.pow(this.rng(), 2.2));
      phases[i] = this.rng();

      const palette = SPECTRAL_COLORS[Math.floor(this.rng() * SPECTRAL_COLORS.length)];
      const brightness = isHero ? lerp(0.95, 1.35, this.rng()) : lerp(0.45, 0.95, this.rng());
      colors[i * 3] = palette[0] * brightness;
      colors[i * 3 + 1] = palette[1] * brightness;
      colors[i * 3 + 2] = palette[2] * brightness;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aHero', new THREE.BufferAttribute(heroes, 1));
    return geometry;
  }

  private createShootingStarGeometry(): {
    geometry: THREE.BufferGeometry;
    positions: THREE.BufferAttribute;
    opacities: THREE.BufferAttribute;
  } {
    const vertexCount = SHOOTING_STAR_COUNT * 4;
    const positions = new Float32Array(vertexCount * 3);
    const progress = new Float32Array(vertexCount);
    const sides = new Float32Array(vertexCount);
    const opacities = new Float32Array(vertexCount);
    const indices: number[] = [];

    for (let i = 0; i < SHOOTING_STAR_COUNT; i++) {
      const base = i * 4;
      // 0: tail-left, 1: tail-right, 2: head-left, 3: head-right
      progress[base] = 0;
      progress[base + 1] = 0;
      progress[base + 2] = 1;
      progress[base + 3] = 1;

      sides[base] = -1;
      sides[base + 1] = 1;
      sides[base + 2] = -1;
      sides[base + 3] = 1;

      indices.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
    }

    const geometry = new THREE.BufferGeometry();
    const positionAttr = new THREE.BufferAttribute(positions, 3);
    positionAttr.setUsage(THREE.DynamicDrawUsage);
    const opacityAttr = new THREE.BufferAttribute(opacities, 1);
    opacityAttr.setUsage(THREE.DynamicDrawUsage);

    geometry.setAttribute('position', positionAttr);
    geometry.setAttribute('aProgress', new THREE.BufferAttribute(progress, 1));
    geometry.setAttribute('aSide', new THREE.BufferAttribute(sides, 1));
    geometry.setAttribute('aOpacity', opacityAttr);
    geometry.setIndex(indices);

    return { geometry, positions: positionAttr, opacities: opacityAttr };
  }

  private spawnMeteor(meteor: ShootingStarState): void {
    const side = this.rng() < 0.5 ? -1 : 1;
    const az = lerp(-0.95, 0.95, this.rng());
    const el = lerp(0.32, 0.72, this.rng());
    const dirOnSphere = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    meteor.start.copy(dirOnSphere.multiplyScalar(METEOR_RADIUS));

    // Diagonal streak across the visible sky sphere
    const tangent = new THREE.Vector3(-side * lerp(0.75, 1.0, this.rng()), -lerp(0.36, 0.62, this.rng()), lerp(-0.2, 0.2, this.rng()));
    meteor.dir.copy(tangent).normalize();
    meteor.life = lerp(0.75, 1.35, this.rng());
    meteor.age = 0;
    meteor.speed = lerp(130, 195, this.rng());
    meteor.length = lerp(38, 68, this.rng());
    meteor.halfWidth = lerp(0.65, 1.15, this.rng());
    meteor.active = true;
  }

  private updateShootingStars(dt: number): void {
    const posArr = this.meteorPositions.array as Float32Array;
    const opArr = this.meteorOpacities.array as Float32Array;
    let dirty = false;

    for (let i = 0; i < this.meteors.length; i++) {
      const m = this.meteors[i];
      const vBase = i * 4;
      const pBase = vBase * 3;

      if (!m.active) {
        m.cooldown -= dt;
        if (m.cooldown <= 0) {
          this.spawnMeteor(m);
        } else {
          if (opArr[vBase] !== 0) {
            opArr[vBase] = 0;
            opArr[vBase + 1] = 0;
            opArr[vBase + 2] = 0;
            opArr[vBase + 3] = 0;
            for (let k = 0; k < 12; k++) posArr[pBase + k] = 0;
            dirty = true;
          }
          continue;
        }
      }

      m.age += dt;
      if (m.age >= m.life) {
        m.active = false;
        m.cooldown = lerp(4.5, 11.5, this.rng());
        opArr[vBase] = 0;
        opArr[vBase + 1] = 0;
        opArr[vBase + 2] = 0;
        opArr[vBase + 3] = 0;
        for (let k = 0; k < 12; k++) posArr[pBase + k] = 0;
        dirty = true;
        continue;
      }

      const progress = clamp(m.age / m.life, 0, 1);
      const fadeIn = Math.min(progress / 0.16, 1);
      const fadeOut = Math.min((1 - progress) / 0.28, 1);
      const opacity = fadeIn * fadeOut;

      this.tmpHead.copy(m.start).addScaledVector(m.dir, m.age * m.speed);
      this.tmpTail.copy(this.tmpHead).addScaledVector(m.dir, -m.length);

      this.tmpCenter.copy(this.tmpHead).normalize();
      this.tmpRight.crossVectors(this.tmpCenter, m.dir).normalize().multiplyScalar(m.halfWidth);

      // Tail left
      posArr[pBase] = this.tmpTail.x - this.tmpRight.x;
      posArr[pBase + 1] = this.tmpTail.y - this.tmpRight.y;
      posArr[pBase + 2] = this.tmpTail.z - this.tmpRight.z;
      // Tail right
      posArr[pBase + 3] = this.tmpTail.x + this.tmpRight.x;
      posArr[pBase + 4] = this.tmpTail.y + this.tmpRight.y;
      posArr[pBase + 5] = this.tmpTail.z + this.tmpRight.z;
      // Head left
      posArr[pBase + 6] = this.tmpHead.x - this.tmpRight.x;
      posArr[pBase + 7] = this.tmpHead.y - this.tmpRight.y;
      posArr[pBase + 8] = this.tmpHead.z - this.tmpRight.z;
      // Head right
      posArr[pBase + 9] = this.tmpHead.x + this.tmpRight.x;
      posArr[pBase + 10] = this.tmpHead.y + this.tmpRight.y;
      posArr[pBase + 11] = this.tmpHead.z + this.tmpRight.z;

      opArr[vBase] = opacity;
      opArr[vBase + 1] = opacity;
      opArr[vBase + 2] = opacity;
      opArr[vBase + 3] = opacity;
      dirty = true;
    }

    if (dirty) {
      this.meteorPositions.needsUpdate = true;
      this.meteorOpacities.needsUpdate = true;
    }
  }

  update(
    dt: number,
    elapsedSec: number,
    cameraPos: THREE.Vector3,
    sharedLights: SharedLightUniforms,
    dpr: number,
  ): void {
    if (this.disposed) return;

    this.group.position.copy(cameraPos);
    this.domeMaterial.uniforms.uTime.value = elapsedSec;
    this.domeMaterial.uniforms.uLightCount.value = sharedLights.uLightCount;

    this.starMaterial.uniforms.uTime.value = elapsedSec;
    this.starMaterial.uniforms.uPixelRatio.value = dpr;

    this.updateShootingStars(dt);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.scene.remove(this.group);
    this.domeGeometry.dispose();
    this.domeMaterial.dispose();
    this.starGeometry.dispose();
    this.starMaterial.dispose();
    this.meteorGeometry.dispose();
    this.meteorMaterial.dispose();
  }
}
