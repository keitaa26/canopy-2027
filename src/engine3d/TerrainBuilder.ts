import * as THREE from 'three';
import { clamp, lerp } from '../utils/math';
import type { PBRMaterialFactory } from './PBRMaterialFactory';
import type { QualityManager } from './QualityManager';
import type { SharedLightUniforms } from './SceneManager';
import {
  GRASS_FRAGMENT_SHADER,
  GRASS_VERTEX_SHADER,
  MAX_AVATAR_FEET,
} from './shaders/grassAndLeaf.glsl';

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  return lerp(
    lerp(hash2(ix, iy), hash2(ix + 1, iy), ux),
    lerp(hash2(ix, iy + 1), hash2(ix + 1, iy + 1), ux),
    uy,
  );
}

function fbm(x: number, y: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise(x * freq, y * freq) * amp;
    freq *= 2.02;
    amp *= 0.5;
  }
  return sum;
}

/**
 * Deterministic single source of truth for foreground hilltop meadow elevation.
 * Keeps the avatar watch-party ridge (z in [4.0, 10.5], x in [-11, 11]) gently crowned
 * while sloping forward into the deep valley (z < 4.0) so fireworks tower overhead.
 */
export function getTerrainHeight(x: number, z: number): number {
  // Forward valley descent from the hilltop crest at z ~ 6.2
  const forwardSlope = (Math.tanh((z - 2.6) * 0.145) * 0.5 + 0.5) * 7.6 - 7.35;

  // Soft lateral crown curving down at outer flanks
  const flankDrop = -Math.pow(clamp(Math.abs(x) / 36, 0, 1.3), 2.1) * 1.45;

  // Gentle roll under camera so (0, 3.2, 18) never clips the ground
  const backDip = z > 11.5 ? -Math.min((z - 11.5) * 0.14, 1.3) : 0;

  // Subtle multi-frequency natural undulation, damped on central avatar strip for clean footing
  const stripX = clamp(1 - Math.abs(x) / 11.5, 0, 1);
  const stripZ = clamp(1 - Math.abs(z - 7.0) / 3.8, 0, 1);
  const flatMask = 1 - stripX * stripZ * 0.78;
  const micro = (fbm(x * 0.085 + 3.1, z * 0.085 + 7.4, 3) - 0.5) * 1.15 * flatMask;

  return forwardSlope + flankDrop + backDip + micro;
}

export class TerrainBuilder {
  private readonly scene: THREE.Scene;
  private readonly group: THREE.Group;
  private readonly meadowMesh: THREE.Mesh;
  private readonly grassMaterial: THREE.ShaderMaterial;
  private readonly grassMesh: THREE.Mesh;
  private readonly ownedGeometries: THREE.BufferGeometry[] = [];
  private readonly ownedMaterials: THREE.Material[] = [];

  private readonly avatarFeetUniforms: THREE.Vector4[] = Array.from(
    { length: MAX_AVATAR_FEET },
    () => new THREE.Vector4(0, 0, 0.85, 0),
  );

  private disposed = false;

  constructor(
    scene: THREE.Scene,
    quality: QualityManager,
    pbrFactory: PBRMaterialFactory,
    sharedLights: SharedLightUniforms,
    fogColor: THREE.Color,
    fogDensity: number,
  ) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'terrain-group';

    // 1. Foreground Hilltop Meadow (Draw call 1)
    const meadowGeo = new THREE.PlaneGeometry(76, 48, 96, 64);
    meadowGeo.rotateX(-Math.PI / 2);
    const meadowCenterZ = -2;
    const pos = meadowGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i) + meadowCenterZ;
      pos.setY(i, getTerrainHeight(vx, vz));
    }
    meadowGeo.computeVertexNormals();
    this.ownedGeometries.push(meadowGeo);

    const meadowMat = pbrFactory.createGrassGroundPBR(14, 9);
    this.meadowMesh = new THREE.Mesh(meadowGeo, meadowMat);
    this.meadowMesh.position.set(0, 0, meadowCenterZ);
    this.meadowMesh.name = 'hilltop-meadow';
    this.group.add(this.meadowMesh);

    // 2. Two Distant Valley Ridge Silhouettes (Draw calls 2 & 3)
    this.group.add(this.createValleyRidge(240, 44, -98, -11.5, 19.5, 0x091124, 17));
    this.group.add(this.createValleyRidge(360, 62, -175, -14.0, 32.0, 0x0b152c, 43));

    // 3. Framing Procedural Meadow Rocks (Draw call 4)
    this.group.add(this.createMeadowRocks(pbrFactory));

    // 4. Instanced 3D Wind-Swaying Grass (Draw call 5)
    const grassCount = quality.getSettings().grassCount;
    const grassGeo = this.createGrassBladeGeometry(grassCount);
    this.ownedGeometries.push(grassGeo);

    const moonDir = new THREE.Vector3(-0.34, 0.4, -0.85).normalize();
    this.grassMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uWindTime: { value: 0 },
        uWindStrength: { value: 0.72 },
        uMoonDir: { value: moonDir },
        uFogColor: { value: fogColor.clone() },
        uFogDensity: { value: fogDensity },
        uAvatarFeet: { value: this.avatarFeetUniforms },
        uAvatarCount: { value: 0 },
        uLightPos: { value: sharedLights.uLightPos },
        uLightColor: { value: sharedLights.uLightColor },
        uLightIntensity: { value: sharedLights.uLightIntensity },
        uLightRadius: { value: sharedLights.uLightRadius },
        uLightCount: { value: 0 },
      },
      vertexShader: GRASS_VERTEX_SHADER,
      fragmentShader: GRASS_FRAGMENT_SHADER,
      side: THREE.DoubleSide,
    });
    this.ownedMaterials.push(this.grassMaterial);

    this.grassMesh = new THREE.Mesh(grassGeo, this.grassMaterial);
    this.grassMesh.name = 'instanced-meadow-grass';
    this.grassMesh.frustumCulled = false;
    this.group.add(this.grassMesh);

    this.scene.add(this.group);
  }

  private createValleyRidge(
    width: number,
    depth: number,
    centerZ: number,
    baseY: number,
    peakHeight: number,
    colorHex: number,
    seed: number,
  ): THREE.Mesh {
    const geo = new THREE.PlaneGeometry(width, depth, 88, 12);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      const vNorm = clamp((vz + depth * 0.5) / depth, 0, 1); // 0 far back -> 1 front base
      const crestProfile = Math.sin(vNorm * Math.PI);
      const ridgeNoise =
        fbm(vx * 0.022 + seed, seed * 0.71, 4) * 0.75 +
        Math.sin(vx * 0.045 + seed) * 0.16 +
        0.09;
      // Frame left and right gently taller than dead-center valley pass
      const valleyDip = 0.62 + 0.38 * clamp(Math.abs(vx) / (width * 0.34), 0, 1);
      pos.setY(i, baseY + ridgeNoise * peakHeight * crestProfile * valleyDip);
    }
    geo.computeVertexNormals();
    this.ownedGeometries.push(geo);

    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.96,
      metalness: 0.0,
    });
    this.ownedMaterials.push(mat);

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, 0, centerZ);
    mesh.name = `valley-ridge-${Math.abs(centerZ)}`;
    return mesh;
  }

  private createMeadowRocks(pbrFactory: PBRMaterialFactory): THREE.InstancedMesh {
    const baseGeo = new THREE.IcosahedronGeometry(1, 2);
    const pos = baseGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const disp = 0.76 + fbm(vx * 1.8 + 5.2, vz * 1.8 + vy * 1.4, 3) * 0.44;
      pos.setXYZ(i, vx * disp * 1.25, vy * disp * 0.68, vz * disp);
    }
    baseGeo.computeVertexNormals();
    this.ownedGeometries.push(baseGeo);

    const rockMat = pbrFactory.createRockCliffPBR(2, 2);
    const count = 14;
    const rocks = new THREE.InstancedMesh(baseGeo, rockMat, count);
    rocks.name = 'meadow-framing-rocks';

    const rng = createSeededRng(90421);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * lerp(10.2, 21.5, rng());
      const z = lerp(1.5, 11.5, rng());
      const s = lerp(0.45, 1.35, rng());
      const y = getTerrainHeight(x, z) - s * 0.22;

      dummy.position.set(x, y, z);
      dummy.rotation.set(lerp(-0.2, 0.2, rng()), rng() * Math.PI * 2, lerp(-0.18, 0.18, rng()));
      dummy.scale.set(s * lerp(0.9, 1.3, rng()), s * lerp(0.65, 1.0, rng()), s * lerp(0.85, 1.25, rng()));
      dummy.updateMatrix();
      rocks.setMatrixAt(i, dummy.matrix);
    }
    rocks.instanceMatrix.needsUpdate = true;
    rocks.computeBoundingSphere();
    return rocks;
  }

  private createGrassBladeGeometry(count: number): THREE.InstancedBufferGeometry {
    // 3-segment tapered curved blade (7 vertices, 5 triangles)
    const segments = 3;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let s = 0; s <= segments; s++) {
      const t = s / segments;
      const halfWidth = 0.045 * (1 - t * 0.88);
      const y = t * 0.52;
      const zCurve = t * t * 0.05;

      if (s === segments) {
        positions.push(0, y, zCurve);
        uvs.push(0.5, t);
      } else {
        positions.push(-halfWidth, y, zCurve, halfWidth, y, zCurve);
        uvs.push(0, t, 1, t);
      }
    }

    for (let s = 0; s < segments; s++) {
      const base = s * 2;
      if (s === segments - 1) {
        indices.push(base, base + 1, base + 2);
      } else {
        indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
      }
    }

    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.instanceCount = count;

    const offsets = new Float32Array(count * 3);
    const params = new Float32Array(count * 4);
    const tints = new Float32Array(count * 3);

    const rng = createSeededRng(20270303);

    for (let i = 0; i < count; i++) {
      // Concentrate ~68% of grass blades along the visible watch-party ridge
      const denseBand = rng() < 0.68;
      const x = lerp(-24, 24, rng());
      const z = denseBand ? lerp(1.5, 13.5, rng()) : lerp(-5.5, 15.5, rng());
      const y = getTerrainHeight(x, z) - 0.03;

      offsets[i * 3] = x;
      offsets[i * 3 + 1] = y;
      offsets[i * 3 + 2] = z;

      const scaleY = lerp(0.65, 1.55, Math.pow(rng(), 1.35));
      const scaleX = lerp(0.8, 1.35, rng());
      const rotY = rng() * Math.PI * 2;
      const phase = rng();

      params[i * 4] = scaleY;
      params[i * 4 + 1] = scaleX;
      params[i * 4 + 2] = rotY;
      params[i * 4 + 3] = phase;

      const hueShift = rng();
      tints[i * 3] = lerp(0.82, 1.2, hueShift);
      tints[i * 3 + 1] = lerp(0.88, 1.25, rng());
      tints[i * 3 + 2] = lerp(0.75, 1.12, 1 - hueShift);
    }

    geometry.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
    geometry.setAttribute('aBladeParams', new THREE.InstancedBufferAttribute(params, 4));
    geometry.setAttribute('aTint', new THREE.InstancedBufferAttribute(tints, 3));
    return geometry;
  }

  update(elapsedSec: number, sharedLights: SharedLightUniforms, windStrength: number): void {
    if (this.disposed) return;
    this.grassMaterial.uniforms.uWindTime.value = elapsedSec;
    this.grassMaterial.uniforms.uWindStrength.value = windStrength;
    this.grassMaterial.uniforms.uLightCount.value = sharedLights.uLightCount;
  }

  setAvatarFootPositions(feet: ReadonlyArray<{ x: number; z: number; radius?: number }>): void {
    const count = Math.min(feet.length, MAX_AVATAR_FEET);
    this.grassMaterial.uniforms.uAvatarCount.value = count;
    for (let i = 0; i < MAX_AVATAR_FEET; i++) {
      if (i < count) {
        this.avatarFeetUniforms[i].set(feet[i].x, feet[i].z, feet[i].radius ?? 0.85, 1);
      } else {
        this.avatarFeetUniforms[i].set(0, 0, 0.85, 0);
      }
    }
  }

  getMeadowMesh(): THREE.Mesh {
    return this.meadowMesh;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.scene.remove(this.group);
    for (const geo of this.ownedGeometries) {
      geo.dispose();
    }
    this.ownedGeometries.length = 0;

    for (const mat of this.ownedMaterials) {
      mat.dispose();
    }
    this.ownedMaterials.length = 0;
  }
}
