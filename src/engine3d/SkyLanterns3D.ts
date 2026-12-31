import * as THREE from 'three';
import { clamp, lerp, randomRange } from '../utils/math';
import type { QualityManager } from './QualityManager';
import { MAX_LIGHT_SOURCES, type SharedLightUniforms } from './SceneManager';
import { getTerrainHeight } from './TerrainBuilder';

interface LanternState {
  pos: THREE.Vector3;
  impulse: THREE.Vector3;
  riseSpeed: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  scale: number;
  tiltX: number;
  tiltZ: number;
  tiltVelX: number;
  tiltVelZ: number;
  alpha: number;
}

interface LeafState {
  pos: THREE.Vector3;
  fallSpeed: number;
  sideSign: -1 | 1;
  swayFreq: number;
  phase: number;
  yaw: number;
  pitch: number;
  roll: number;
  spinY: number;
  spinX: number;
  spinZ: number;
  scale: number;
  tint: number;
}

const LANTERN_VERTEX_SHADER = /* glsl */ `
attribute vec3 aPos;
attribute vec4 aParams; // x: tiltX, y: tiltZ, z: scale, w: alpha
attribute float aPhase;

varying vec2 vUv;
varying float vHeight;
varying float vAlpha;
varying float vPhase;
varying float vFogDepth;

void main() {
  vUv = uv;
  vHeight = clamp(position.y / 1.05, 0.0, 1.0);
  vAlpha = aParams.w;
  vPhase = aPhase;

  if (aParams.w <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vFogDepth = 0.0;
    return;
  }

  vec3 local = position * aParams.z;
  // Gentle 2-axis sway tilt around lantern base
  float cx = cos(aParams.x), sx = sin(aParams.x);
  float cz = cos(aParams.y), sz = sin(aParams.y);
  local = vec3(local.x, local.y * cx - local.z * sx, local.y * sx + local.z * cx);
  local = vec3(local.x * cz - local.y * sz, local.x * sz + local.y * cz, local.z);

  vec3 worldPos = aPos + local;
  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`;

const LANTERN_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying vec2 vUv;
varying float vHeight;
varying float vAlpha;
varying float vPhase;
varying float vFogDepth;

void main() {
  if (vAlpha <= 0.005) discard;

  // Translucent bamboo/rice-paper vertical ribs
  float rib = 0.90 + 0.10 * smoothstep(0.35, 0.95, abs(sin(vUv.x * 3.14159265 * 8.0)));
  float seam = 0.95 + 0.05 * sin(vHeight * 3.14159265 * 5.0);

  // Subtle flickering warm candle flame near the bottom opening
  float flicker = 0.88 + 0.12 * sin(uTime * 6.4 + vPhase * 19.3) * cos(uTime * 3.7 + vPhase * 7.1);

  float bottomGlow = exp(-vHeight * 2.8) * 1.35;
  vec3 coreColor = vec3(1.55, 0.96, 0.36);   // HDR candle core (triggers subtle selective bloom)
  vec3 bodyColor = vec3(0.96, 0.44, 0.13);   // warm amber paper
  vec3 capColor = vec3(0.34, 0.14, 0.07);    // darker crown

  vec3 col = mix(bodyColor, capColor, smoothstep(0.45, 0.98, vHeight));
  col = mix(col, coreColor, clamp(bottomGlow * 0.72, 0.0, 1.0));
  col *= rib * seam * flicker;

  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor * 0.55, 0.0, 1.0));

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(vAlpha, 0.0, 0.95));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const FIREFLY_VERTEX_SHADER = /* glsl */ `
attribute float aPhase;
attribute float aSize;
attribute vec3 aDrift;

uniform float uTime;
uniform float uPixelRatio;

varying float vGlow;

void main() {
  float t = uTime * (0.42 + fract(aPhase * 3.7) * 0.35) + aPhase * 6.2831853;
  // Organic 3D Lissajous wander around hilltop anchor
  vec3 offset = vec3(
    sin(t * 1.13) * aDrift.x,
    sin(t * 1.71 + aPhase * 4.0) * aDrift.y,
    cos(t * 0.89 + aPhase * 2.3) * aDrift.z
  );
  vec3 worldPos = position + offset;

  float pulse = pow(0.5 + 0.5 * sin(uTime * (1.35 + fract(aPhase * 9.1) * 1.4) + aPhase * 12.566), 3.0);
  vGlow = 0.18 + 0.95 * pulse;

  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  gl_Position = projectionMatrix * mvPos;
  gl_PointSize = clamp((aSize * uPixelRatio * (0.75 + 0.55 * pulse)) * (18.0 / max(-mvPos.z, 2.0)), 1.5, 18.0);
}
`;

const FIREFLY_FRAGMENT_SHADER = /* glsl */ `
varying float vGlow;

void main() {
  vec2 p = gl_PointCoord - vec2(0.5);
  float d = length(p);
  if (d > 0.5) discard;

  float core = exp(-d * d * 20.0);
  float halo = exp(-d * 6.2) * 0.42;
  float alpha = (core + halo) * vGlow;
  vec3 col = mix(vec3(0.55, 0.96, 0.34), vec3(1.18, 1.08, 0.58), core) * alpha * 1.55;

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(alpha, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const TUMBLING_LEAF_VERTEX_SHADER = /* glsl */ `
attribute vec3 aPos;
attribute vec4 aRot; // x: yaw, y: pitch, z: roll, w: scale
attribute float aTint;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vTint;
varying float vFogDepth;

mat3 buildEuler(float yaw, float pitch, float roll) {
  float cy = cos(yaw), sy = sin(yaw);
  float cp = cos(pitch), sp = sin(pitch);
  float cr = cos(roll), sr = sin(roll);
  return mat3(
    cy * cr + sy * sp * sr,  cp * sr, -sy * cr + cy * sp * sr,
   -cy * sr + sy * sp * cr,  cp * cr,  sy * sr + cy * sp * cr,
    sy * cp,                -sp,       cy * cp
  );
}

void main() {
  mat3 r = buildEuler(aRot.x, aRot.y, aRot.z);
  vec3 worldPos = aPos + r * (position * aRot.w);
  vWorldPos = worldPos;
  vWorldNormal = normalize(r * normal);
  vTint = aTint;

  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`;

const TUMBLING_LEAF_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uMoonDir;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${MAX_LIGHT_SOURCES}];
uniform vec3 uLightColor[${MAX_LIGHT_SOURCES}];
uniform float uLightIntensity[${MAX_LIGHT_SOURCES}];
uniform float uLightRadius[${MAX_LIGHT_SOURCES}];
uniform int uLightCount;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vTint;
varying float vFogDepth;

void main() {
  vec3 normal = normalize(vWorldNormal);
  if (!gl_FrontFacing) normal = -normal;
  vec3 viewDir = normalize(cameraPosition - vWorldPos);

  vec3 base = mix(vec3(0.025, 0.056, 0.036), vec3(0.075, 0.068, 0.036), vTint);
  float moonDiff = clamp(dot(normal, normalize(uMoonDir)) * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = base * (0.55 + moonDiff * 0.85);

  // Dynamic firework backlit glow on falling leaves
  for (int i = 0; i < ${MAX_LIGHT_SOURCES}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    vec3 lightDir = toLight / max(dist, 0.001);
    float radius = max(uLightRadius[i] * 2.2, 26.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.65));
    float sss = pow(clamp(dot(-viewDir, lightDir), 0.0, 1.0), 2.0) * 0.7 + 0.3;
    col += mix(base * 2.2, uLightColor[i], 0.55) * intensity * atten * sss * 0.75;
  }

  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export class SkyLanterns3D {
  private readonly scene: THREE.Scene;
  private readonly group: THREE.Group;

  // Draw call 1: Sky Lanterns
  private readonly lanternGeo: THREE.InstancedBufferGeometry;
  private readonly lanternMat: THREE.ShaderMaterial;
  private readonly lAttrPos: THREE.InstancedBufferAttribute;
  private readonly lAttrParams: THREE.InstancedBufferAttribute;
  private readonly lanterns: LanternState[] = [];
  private nextReleaseIdx = 0;

  // Draw call 2: GPU Fireflies
  private readonly fireflyGeo: THREE.BufferGeometry;
  private readonly fireflyMat: THREE.ShaderMaterial;

  // Draw call 3: 3D Tumbling Leaves
  private readonly leafGeo: THREE.InstancedBufferGeometry;
  private readonly leafMat: THREE.ShaderMaterial;
  private readonly lfAttrPos: THREE.InstancedBufferAttribute;
  private readonly lfAttrRot: THREE.InstancedBufferAttribute;
  private readonly leaves: LeafState[] = [];

  private readonly tmpVec = new THREE.Vector3();
  private disposed = false;

  constructor(
    scene: THREE.Scene,
    quality: QualityManager,
    sharedLights: SharedLightUniforms,
    fogColor: THREE.Color,
    fogDensity: number,
  ) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'sky-lanterns-3d';

    const tier = quality.getSettings().tier;
    const lanternCount = tier === 'ultra' ? 54 : tier === 'balanced' ? 42 : 28;
    const fireflyCount = tier === 'ultra' ? 180 : tier === 'balanced' ? 130 : 80;
    const leafCount = tier === 'ultra' ? 90 : tier === 'balanced' ? 65 : 40;

    // 1. 3D Instanced Sky Lanterns (Draw call 1)
    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.18, 0.0),
      new THREE.Vector2(0.32, 0.16),
      new THREE.Vector2(0.41, 0.45),
      new THREE.Vector2(0.40, 0.76),
      new THREE.Vector2(0.24, 0.98),
      new THREE.Vector2(0.015, 1.05),
    ];
    const baseLantern = new THREE.LatheGeometry(profile, 8);
    this.lanternGeo = new THREE.InstancedBufferGeometry();
    this.lanternGeo.setAttribute('position', baseLantern.attributes.position.clone());
    this.lanternGeo.setAttribute('uv', baseLantern.attributes.uv.clone());
    this.lanternGeo.setIndex(baseLantern.index ? baseLantern.index.clone() : null);
    this.lanternGeo.instanceCount = lanternCount;
    baseLantern.dispose();

    const lPosArr = new Float32Array(lanternCount * 3);
    const lParamsArr = new Float32Array(lanternCount * 4);
    const lPhaseArr = new Float32Array(lanternCount);

    for (let i = 0; i < lanternCount; i++) {
      const l = this.createRandomLantern(true);
      this.lanterns.push(l);
      lPhaseArr[i] = l.phase;
    }

    this.lAttrPos = new THREE.InstancedBufferAttribute(lPosArr, 3);
    this.lAttrPos.setUsage(THREE.DynamicDrawUsage);
    this.lAttrParams = new THREE.InstancedBufferAttribute(lParamsArr, 4);
    this.lAttrParams.setUsage(THREE.DynamicDrawUsage);
    this.lanternGeo.setAttribute('aPos', this.lAttrPos);
    this.lanternGeo.setAttribute('aParams', this.lAttrParams);
    this.lanternGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(lPhaseArr, 1));

    this.lanternMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFogColor: { value: fogColor.clone() },
        uFogDensity: { value: fogDensity },
      },
      vertexShader: LANTERN_VERTEX_SHADER,
      fragmentShader: LANTERN_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const lanternMesh = new THREE.Mesh(this.lanternGeo, this.lanternMat);
    lanternMesh.name = 'instanced-sky-lanterns';
    lanternMesh.frustumCulled = false;
    lanternMesh.renderOrder = 15;
    this.group.add(lanternMesh);

    // 2. GPU Fireflies above hilltop meadow (Draw call 2)
    this.fireflyGeo = new THREE.BufferGeometry();
    const ffPos = new Float32Array(fireflyCount * 3);
    const ffPhase = new Float32Array(fireflyCount);
    const ffSize = new Float32Array(fireflyCount);
    const ffDrift = new Float32Array(fireflyCount * 3);

    for (let i = 0; i < fireflyCount; i++) {
      const x = randomRange(-24, 24);
      const z = randomRange(-6, 14.5);
      const y = getTerrainHeight(x, z) + randomRange(0.35, 3.1);
      ffPos[i * 3] = x;
      ffPos[i * 3 + 1] = y;
      ffPos[i * 3 + 2] = z;
      ffPhase[i] = Math.random();
      ffSize[i] = randomRange(4.0, 8.2);
      ffDrift[i * 3] = randomRange(0.45, 1.45);
      ffDrift[i * 3 + 1] = randomRange(0.25, 0.85);
      ffDrift[i * 3 + 2] = randomRange(0.45, 1.25);
    }

    this.fireflyGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
    this.fireflyGeo.setAttribute('aPhase', new THREE.BufferAttribute(ffPhase, 1));
    this.fireflyGeo.setAttribute('aSize', new THREE.BufferAttribute(ffSize, 1));
    this.fireflyGeo.setAttribute('aDrift', new THREE.BufferAttribute(ffDrift, 3));

    this.fireflyMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: quality.getEffectiveDpr() },
      },
      vertexShader: FIREFLY_VERTEX_SHADER,
      fragmentShader: FIREFLY_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const fireflyPoints = new THREE.Points(this.fireflyGeo, this.fireflyMat);
    fireflyPoints.name = 'gpu-fireflies';
    fireflyPoints.frustumCulled = false;
    fireflyPoints.renderOrder = 16;
    this.group.add(fireflyPoints);

    // 3. 3D Tumbling Leaves drifting from canopy flanks (Draw call 3)
    const leafPositions = new Float32Array([
      0, 0, 0,
      -0.09, 0.04, 0.14,
      0.09, 0.04, 0.14,
      -0.07, 0.02, 0.30,
      0.07, 0.02, 0.30,
      0, -0.02, 0.42,
    ]);
    const leafNormals = new Float32Array([
      0, 1, 0,
      0, 1, 0,
      0, 1, 0,
      0, 1, 0,
      0, 1, 0,
      0, 1, 0,
    ]);
    const leafIndices = [0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4];

    this.leafGeo = new THREE.InstancedBufferGeometry();
    this.leafGeo.setAttribute('position', new THREE.BufferAttribute(leafPositions, 3));
    this.leafGeo.setAttribute('normal', new THREE.BufferAttribute(leafNormals, 3));
    this.leafGeo.setIndex(leafIndices);
    this.leafGeo.instanceCount = leafCount;

    const lfPosArr = new Float32Array(leafCount * 3);
    const lfRotArr = new Float32Array(leafCount * 4);
    const lfTintArr = new Float32Array(leafCount);

    for (let i = 0; i < leafCount; i++) {
      const sideSign: -1 | 1 = i % 2 === 0 ? -1 : 1;
      const leaf = this.createRandomLeaf(sideSign, true);
      this.leaves.push(leaf);
      lfTintArr[i] = leaf.tint;
    }

    this.lfAttrPos = new THREE.InstancedBufferAttribute(lfPosArr, 3);
    this.lfAttrPos.setUsage(THREE.DynamicDrawUsage);
    this.lfAttrRot = new THREE.InstancedBufferAttribute(lfRotArr, 4);
    this.lfAttrRot.setUsage(THREE.DynamicDrawUsage);
    this.leafGeo.setAttribute('aPos', this.lfAttrPos);
    this.leafGeo.setAttribute('aRot', this.lfAttrRot);
    this.leafGeo.setAttribute('aTint', new THREE.InstancedBufferAttribute(lfTintArr, 1));

    const moonDir = new THREE.Vector3(-0.34, 0.4, -0.85).normalize();
    this.leafMat = new THREE.ShaderMaterial({
      uniforms: {
        uMoonDir: { value: moonDir },
        uFogColor: { value: fogColor.clone() },
        uFogDensity: { value: fogDensity },
        uLightPos: { value: sharedLights.uLightPos },
        uLightColor: { value: sharedLights.uLightColor },
        uLightIntensity: { value: sharedLights.uLightIntensity },
        uLightRadius: { value: sharedLights.uLightRadius },
        uLightCount: { value: 0 },
      },
      vertexShader: TUMBLING_LEAF_VERTEX_SHADER,
      fragmentShader: TUMBLING_LEAF_FRAGMENT_SHADER,
      side: THREE.DoubleSide,
    });
    const leafMesh = new THREE.Mesh(this.leafGeo, this.leafMat);
    leafMesh.name = 'tumbling-leaves-3d';
    leafMesh.frustumCulled = false;
    leafMesh.renderOrder = 14;
    this.group.add(leafMesh);

    this.scene.add(this.group);
  }

  private createRandomLantern(scatterHeight: boolean): LanternState {
    const x = randomRange(-46, 46);
    const z = randomRange(-88, -14);
    const y = scatterHeight ? randomRange(4, 54) : randomRange(-2, 4);
    return {
      pos: new THREE.Vector3(x, y, z),
      impulse: new THREE.Vector3(),
      riseSpeed: randomRange(0.55, 1.35),
      swayAmp: randomRange(0.18, 0.48),
      swayFreq: randomRange(0.45, 0.95),
      phase: Math.random() * 10,
      scale: randomRange(0.75, 1.55),
      tiltX: 0,
      tiltZ: 0,
      tiltVelX: 0,
      tiltVelZ: 0,
      alpha: scatterHeight ? randomRange(0.68, 0.92) : 0.0,
    };
  }

  private createRandomLeaf(sideSign: -1 | 1, scatterHeight: boolean): LeafState {
    const x = sideSign * randomRange(5.5, 18.5);
    const z = randomRange(-2.5, 10.5);
    const y = scatterHeight ? randomRange(1.5, 14.5) : randomRange(11.0, 16.5);
    return {
      pos: new THREE.Vector3(x, y, z),
      fallSpeed: randomRange(0.8, 1.65),
      sideSign,
      swayFreq: randomRange(1.2, 2.6),
      phase: Math.random() * 10,
      yaw: Math.random() * Math.PI * 2,
      pitch: Math.random() * Math.PI * 2,
      roll: Math.random() * Math.PI * 2,
      spinY: randomRange(-2.2, 2.2),
      spinX: randomRange(-1.8, 1.8),
      spinZ: randomRange(-2.6, 2.6),
      scale: randomRange(0.68, 1.38),
      tint: Math.random(),
    };
  }

  releaseLanternFromScreen(xNorm: number): void {
    if (this.disposed || this.lanterns.length === 0) return;
    const l = this.lanterns[this.nextReleaseIdx % this.lanterns.length];
    this.nextReleaseIdx++;

    const x = lerp(-14, 14, clamp(xNorm, 0.06, 0.94));
    const z = randomRange(1.5, 5.5);
    const y = getTerrainHeight(x, z) + 0.85;

    l.pos.set(x, y, z);
    l.impulse.set(randomRange(-0.4, 0.4), randomRange(0.8, 1.4), randomRange(-1.2, -0.5));
    l.riseSpeed = randomRange(1.05, 1.65);
    l.scale = randomRange(0.9, 1.25);
    l.tiltX = 0;
    l.tiltZ = 0;
    l.tiltVelX = randomRange(-0.35, 0.35);
    l.tiltVelZ = randomRange(-0.35, 0.35);
    l.alpha = 0.92;
  }

  pulseNearbyWorld(center: THREE.Vector3, radius: number, strength = 1.0): void {
    if (this.disposed) return;
    const r2 = radius * radius;
    for (const l of this.lanterns) {
      this.tmpVec.subVectors(l.pos, center);
      const dist2 = this.tmpVec.lengthSq();
      if (dist2 < r2 && dist2 > 0.01) {
        const dist = Math.sqrt(dist2);
        const falloff = (1 - dist / radius) * strength;
        this.tmpVec.divideScalar(dist);
        l.impulse.addScaledVector(this.tmpVec, falloff * 3.8);
        l.tiltVelZ += clamp(-this.tmpVec.x, -1, 1) * falloff * 1.4;
        l.tiltVelX += clamp(this.tmpVec.z, -1, 1) * falloff * 1.1;
      }
    }
  }

  setPixelRatio(dpr: number): void {
    this.fireflyMat.uniforms.uPixelRatio.value = dpr;
  }

  update(
    dt: number,
    elapsedSec: number,
    windStrength: number,
    sharedLights: SharedLightUniforms,
  ): void {
    if (this.disposed) return;

    this.lanternMat.uniforms.uTime.value = elapsedSec;
    this.fireflyMat.uniforms.uTime.value = elapsedSec;
    this.leafMat.uniforms.uLightCount.value = sharedLights.uLightCount;

    // 1. Update sky lanterns
    const lPos = this.lAttrPos.array as Float32Array;
    const lPar = this.lAttrParams.array as Float32Array;

    for (let i = 0; i < this.lanterns.length; i++) {
      const l = this.lanterns[i];
      const i3 = i * 3;
      const i4 = i * 4;

      const sway = Math.sin(elapsedSec * l.swayFreq + l.phase) * l.swayAmp;
      l.pos.x += (windStrength * 0.42 + sway + l.impulse.x) * dt;
      l.pos.y += (l.riseSpeed + l.impulse.y) * dt;
      l.pos.z += (l.impulse.z - 0.12) * dt;

      l.impulse.multiplyScalar(Math.exp(-2.2 * dt));

      // Damped harmonic tilt spring
      l.tiltVelX += (-l.tiltX * 5.2 - l.tiltVelX * 2.1 + Math.cos(elapsedSec * 0.9 + l.phase) * 0.12) * dt;
      l.tiltVelZ += (-l.tiltZ * 5.2 - l.tiltVelZ * 2.1 - sway * 0.25) * dt;
      l.tiltX = clamp(l.tiltX + l.tiltVelX * dt, -0.45, 0.45);
      l.tiltZ = clamp(l.tiltZ + l.tiltVelZ * dt, -0.45, 0.45);

      // Smooth fade-in at bottom, recycle smoothly above sky ceiling
      if (l.pos.y > 58 || Math.abs(l.pos.x) > 64) {
        const fresh = this.createRandomLantern(false);
        l.pos.copy(fresh.pos);
        l.impulse.set(0, 0, 0);
        l.alpha = 0;
        l.tiltX = 0;
        l.tiltZ = 0;
        l.tiltVelX = 0;
        l.tiltVelZ = 0;
      } else if (l.pos.y > 48) {
        l.alpha = lerp(l.alpha, clamp((58 - l.pos.y) / 10, 0, 0.92), Math.min(1, dt * 4));
      } else {
        l.alpha = Math.min(0.92, l.alpha + dt * 0.45);
      }

      lPos[i3] = l.pos.x;
      lPos[i3 + 1] = l.pos.y;
      lPos[i3 + 2] = l.pos.z;
      lPar[i4] = l.tiltX;
      lPar[i4 + 1] = l.tiltZ;
      lPar[i4 + 2] = l.scale;
      lPar[i4 + 3] = l.alpha;
    }
    this.lAttrPos.needsUpdate = true;
    this.lAttrParams.needsUpdate = true;

    // 2. Update tumbling leaves
    const lfPos = this.lfAttrPos.array as Float32Array;
    const lfRot = this.lfAttrRot.array as Float32Array;

    for (let i = 0; i < this.leaves.length; i++) {
      const leaf = this.leaves[i];
      const i3 = i * 3;
      const i4 = i * 4;

      const spiral = Math.sin(elapsedSec * leaf.swayFreq + leaf.phase);
      leaf.pos.x += (windStrength * 1.1 + spiral * 0.85) * dt;
      leaf.pos.y -= leaf.fallSpeed * (0.85 + 0.25 * Math.cos(elapsedSec * 1.4 + leaf.phase)) * dt;
      leaf.pos.z += Math.cos(elapsedSec * leaf.swayFreq * 0.8 + leaf.phase) * 0.55 * dt;

      leaf.yaw += leaf.spinY * dt;
      leaf.pitch += leaf.spinX * dt;
      leaf.roll += leaf.spinZ * dt;

      const groundY = getTerrainHeight(leaf.pos.x, leaf.pos.z);
      if (leaf.pos.y <= groundY + 0.08 || Math.abs(leaf.pos.x) > 28) {
        const fresh = this.createRandomLeaf(leaf.sideSign, false);
        leaf.pos.copy(fresh.pos);
        leaf.fallSpeed = fresh.fallSpeed;
      }

      lfPos[i3] = leaf.pos.x;
      lfPos[i3 + 1] = leaf.pos.y;
      lfPos[i3 + 2] = leaf.pos.z;
      lfRot[i4] = leaf.yaw;
      lfRot[i4 + 1] = leaf.pitch;
      lfRot[i4 + 2] = leaf.roll;
      lfRot[i4 + 3] = leaf.scale;
    }
    this.lfAttrPos.needsUpdate = true;
    this.lfAttrRot.needsUpdate = true;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.scene.remove(this.group);
    this.lanternGeo.dispose();
    this.lanternMat.dispose();
    this.fireflyGeo.dispose();
    this.fireflyMat.dispose();
    this.leafGeo.dispose();
    this.leafMat.dispose();
  }
}
