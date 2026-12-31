import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, lerp } from '../utils/math';
import type { PBRMaterialFactory } from './PBRMaterialFactory';
import type { QualityManager } from './QualityManager';
import type { SharedLightUniforms } from './SceneManager';
import { getTerrainHeight } from './TerrainBuilder';
import { LEAF_FRAGMENT_SHADER, LEAF_VERTEX_SHADER } from './shaders/grassAndLeaf.glsl';

interface LeafAnchor {
  x: number;
  y: number;
  z: number;
  swayFactor: number;
  edgeFactor: number;
}

interface CanopySide {
  group: THREE.Group;
  leafGeometry: THREE.InstancedBufferGeometry;
  baseInstanceCount: number;
  sideSign: -1 | 1;
  baseZ: number;
}

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Builds a smoothly tapered organic branch tube along a CatmullRomCurve3
 * with continuous cylindrical UVs compatible with seamless PBR bark textures.
 */
function buildTaperedBranchGeometry(
  curve: THREE.CatmullRomCurve3,
  tubularSegments: number,
  radialSegments: number,
  radiusStart: number,
  radiusEnd: number,
  rng: () => number,
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const length = curve.getLength();
  const phaseShift = rng() * Math.PI * 2;

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const pt = new THREE.Vector3();
  const n = new THREE.Vector3();
  const b = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const v = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, pt);
    n.copy(frames.normals[i]);
    b.copy(frames.binormals[i]);

    const baseRadius = lerp(radiusStart, radiusEnd, Math.pow(t, 0.85));

    for (let j = 0; j <= radialSegments; j++) {
      const u = j / radialSegments;
      const theta = u * Math.PI * 2;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);

      // Subtle organic bark irregularity along circumference
      const wobble = 1 + Math.sin(theta * 3 + t * 7.5 + phaseShift) * 0.06;
      const r = Math.max(0.012, baseRadius * wobble);

      dir.set(
        n.x * cos + b.x * sin,
        n.y * cos + b.y * sin,
        n.z * cos + b.z * sin,
      ).normalize();

      v.copy(pt).addScaledVector(dir, r);
      positions.push(v.x, v.y, v.z);
      normals.push(dir.x, dir.y, dir.z);
      uvs.push(u, (t * length) * 0.35);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const c = (i + 1) * stride + j;
      const d = (i + 1) * stride + (j + 1);
      const e = i * stride + (j + 1);
      indices.push(a, c, e, c, d, e);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Generates a crisp procedural botanical sprig of overlapping lanceolate leaves
 * with a slender stem and midrib shading (zero external image files).
 */
function createLeafClusterTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to create 2D context for leaf cluster texture');
  }

  ctx.clearRect(0, 0, size, size);
  const rng = createSeededRng(732027);

  // Slender central twig
  ctx.strokeStyle = '#3c4938';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(size * 0.5, size * 0.96);
  ctx.quadraticCurveTo(size * 0.48, size * 0.54, size * 0.51, size * 0.14);
  ctx.stroke();

  const drawLanceolateLeaf = (
    ox: number,
    oy: number,
    angle: number,
    len: number,
    width: number,
    shade: number,
  ): void => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(angle);

    const grad = ctx.createLinearGradient(0, 0, 0, -len);
    const r0 = Math.round(lerp(56, 98, shade));
    const g0 = Math.round(lerp(96, 152, shade));
    const b0 = Math.round(lerp(64, 96, shade));
    const r1 = Math.round(lerp(98, 162, shade));
    const g1 = Math.round(lerp(150, 218, shade));
    const b1 = Math.round(lerp(94, 134, shade));

    grad.addColorStop(0, `rgb(${r0}, ${g0}, ${b0})`);
    grad.addColorStop(0.65, `rgb(${r1}, ${g1}, ${b1})`);
    grad.addColorStop(1, `rgb(${Math.min(255, r1 + 18)}, ${Math.min(255, g1 + 20)}, ${Math.min(255, b1 + 12)})`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-width, -len * 0.28, -width * 0.82, -len * 0.72, 0, -len);
    ctx.bezierCurveTo(width * 0.82, -len * 0.72, width, -len * 0.28, 0, 0);
    ctx.closePath();
    ctx.fill();

    // Subtle midrib vein
    ctx.strokeStyle = 'rgba(210, 240, 200, 0.36)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(0, -len * 0.88);
    ctx.stroke();

    ctx.restore();
  };

  // Layered spray of 11 overlapping lanceolate leaves
  const leaves: ReadonlyArray<[number, number, number, number, number]> = [
    [0.5, 0.82, -1.08, 76, 22],
    [0.5, 0.80, 1.05, 78, 22],
    [0.49, 0.68, -1.18, 90, 26],
    [0.51, 0.66, 1.16, 88, 25],
    [0.49, 0.52, -0.92, 92, 26],
    [0.51, 0.50, 0.90, 90, 25],
    [0.49, 0.38, -0.68, 84, 24],
    [0.51, 0.36, 0.66, 86, 24],
    [0.50, 0.26, -0.34, 72, 20],
    [0.51, 0.25, 0.36, 70, 20],
    [0.50, 0.20, 0.02, 74, 20],
  ];

  for (const [fx, fy, ang, len, wid] of leaves) {
    drawLanceolateLeaf(
      size * fx + (rng() - 0.5) * 6,
      size * fy + (rng() - 0.5) * 5,
      ang + (rng() - 0.5) * 0.14,
      len * lerp(0.92, 1.08, rng()),
      wid * lerp(0.92, 1.08, rng()),
      rng(),
    );
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

/**
 * V-bent crossed foliage card (2 intersecting slightly arched quads)
 * so clusters read with crisp 3D volume from every camera angle.
 */
function buildCrossedLeafCardGeometry(
  anchors: readonly LeafAnchor[],
  count: number,
  seed: number,
): THREE.InstancedBufferGeometry {
  // Quad A (slightly bent along X) + Quad B (rotated ~68 deg around Y)
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const pushBentQuad = (rotY: number): void => {
    const base = positions.length / 3;
    const c = Math.cos(rotY);
    const s = Math.sin(rotY);
    const w = 0.72;
    const h = 1.48;
    const curve = 0.22;

    const verts: ReadonlyArray<[number, number, number, number, number, number, number, number]> = [
      // x, y, z, nx, ny, nz, u, v
      [-w, 0, -curve * 0.4, 0, 0.25, 1, 0, 0],
      [w, 0, -curve * 0.4, 0, 0.25, 1, 1, 0],
      [-w * 0.92, h * 0.5, curve * 0.5, 0, 0.4, 1, 0, 0.5],
      [w * 0.92, h * 0.5, curve * 0.5, 0, 0.4, 1, 1, 0.5],
      [-w * 0.76, h, -curve * 0.35, 0, 0.65, 0.8, 0, 1],
      [w * 0.76, h, -curve * 0.35, 0, 0.65, 0.8, 1, 1],
    ];

    for (const [vx, vy, vz, nx, ny, nz, u, v] of verts) {
      const rx = vx * c - vz * s;
      const rz = vx * s + vz * c;
      const rnx = nx * c - nz * s;
      const rnz = nx * s + nz * c;
      positions.push(rx, vy, rz);
      normals.push(rnx, ny, rnz);
      uvs.push(u, v);
    }

    indices.push(
      base, base + 1, base + 2,
      base + 1, base + 3, base + 2,
      base + 2, base + 3, base + 4,
      base + 3, base + 5, base + 4,
    );
  };

  pushBentQuad(0);
  pushBentQuad(Math.PI * 0.42);

  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.instanceCount = count;

  const offsets = new Float32Array(count * 3);
  const orients = new Float32Array(count * 4);
  const metas = new Float32Array(count * 4);

  const rng = createSeededRng(seed);
  const anchorCount = Math.max(1, anchors.length);

  for (let i = 0; i < count; i++) {
    const a = anchors[i % anchorCount];
    const spread = lerp(0.25, 1.45, Math.pow(rng(), 0.75));
    const theta = rng() * Math.PI * 2;
    const phi = lerp(-0.55, 0.85, rng());

    offsets[i * 3] = a.x + Math.cos(theta) * Math.cos(phi) * spread;
    offsets[i * 3 + 1] = a.y + Math.sin(phi) * spread * 0.72;
    offsets[i * 3 + 2] = a.z + Math.sin(theta) * Math.cos(phi) * spread;

    orients[i * 4] = rng() * Math.PI * 2; // yaw
    orients[i * 4 + 1] = lerp(-0.95, 0.95, rng()); // pitch
    orients[i * 4 + 2] = lerp(-0.8, 0.8, rng()); // roll
    orients[i * 4 + 3] = lerp(0.72, 1.55, rng()); // scale

    metas[i * 4] = clamp(a.swayFactor * lerp(0.85, 1.2, rng()), 0.15, 1.5);
    metas[i * 4 + 1] = rng();
    metas[i * 4 + 2] = rng();
    metas[i * 4 + 3] = clamp(a.edgeFactor + lerp(-0.1, 0.25, rng()), 0.1, 1.0);
  }

  geo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
  geo.setAttribute('aOrient', new THREE.InstancedBufferAttribute(orients, 4));
  geo.setAttribute('aLeafMeta', new THREE.InstancedBufferAttribute(metas, 4));
  return geo;
}

export class ProceduralCanopy3D {
  private readonly scene: THREE.Scene;
  private readonly sides: CanopySide[] = [];
  private readonly leafMaterial: THREE.ShaderMaterial;
  private readonly leafTexture: THREE.CanvasTexture;
  private readonly ownedGeometries: THREE.BufferGeometry[] = [];

  private disposed = false;

  constructor(
    scene: THREE.Scene,
    quality: QualityManager,
    pbrFactory: PBRMaterialFactory,
    sharedLights: SharedLightUniforms,
    fogColor: THREE.Color,
    fogDensity: number,
    maxAnisotropy: number,
  ) {
    this.scene = scene;

    const settings = quality.getSettings();
    const tier = settings.tier;
    const leafPerSide = tier === 'ultra' ? 1600 : tier === 'balanced' ? 1100 : 650;
    const radialScale = tier === 'mobile' ? 0.72 : 1.0;

    const anisotropy = Math.max(1, Math.min(settings.anisotropyCap, maxAnisotropy || 1));
    this.leafTexture = createLeafClusterTexture(anisotropy);
    const barkMaterial = pbrFactory.createBarkPBR(2, 6);

    const moonDir = new THREE.Vector3(-0.34, 0.4, -0.85).normalize();
    this.leafMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uWindTime: { value: 0 },
        uWindStrength: { value: 0.72 },
        uMoonDir: { value: moonDir },
        uFogColor: { value: fogColor.clone() },
        uFogDensity: { value: fogDensity },
        uLeafMap: { value: this.leafTexture },
        uLightPos: { value: sharedLights.uLightPos },
        uLightColor: { value: sharedLights.uLightColor },
        uLightIntensity: { value: sharedLights.uLightIntensity },
        uLightRadius: { value: sharedLights.uLightRadius },
        uLightCount: { value: 0 },
      },
      vertexShader: LEAF_VERTEX_SHADER,
      fragmentShader: LEAF_FRAGMENT_SHADER,
      side: THREE.DoubleSide,
    });

    this.sides.push(this.buildSide(-1, 2.8, leafPerSide, radialScale, barkMaterial, 20270401));
    this.sides.push(this.buildSide(1, 3.4, leafPerSide, radialScale, barkMaterial, 20270409));

    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const fovDeg = aspect < 1 ? 62 : 52;
    this.setResponsiveFraming(aspect, fovDeg);
  }

  private buildSide(
    sideSign: -1 | 1,
    baseZ: number,
    leafCount: number,
    radialScale: number,
    barkMaterial: THREE.MeshStandardMaterial,
    seed: number,
  ): CanopySide {
    const group = new THREE.Group();
    group.name = sideSign < 0 ? 'canopy-left' : 'canopy-right';

    const rng = createSeededRng(seed);
    const branchGeos: THREE.BufferGeometry[] = [];
    const leafAnchors: LeafAnchor[] = [];
    const inward = -sideSign; // arcs gently toward top-left / top-right sky corner

    const growBranch = (
      start: THREE.Vector3,
      dir: THREE.Vector3,
      length: number,
      radiusStart: number,
      depth: number,
      maxDepth: number,
    ): void => {
      const mid1 = start
        .clone()
        .addScaledVector(dir, length * 0.36)
        .add(new THREE.Vector3(lerp(-0.4, 0.4, rng()) + inward * 0.25, length * 0.08, lerp(-0.35, 0.35, rng())));
      const mid2 = start
        .clone()
        .addScaledVector(dir, length * 0.72)
        .add(new THREE.Vector3(lerp(-0.55, 0.55, rng()) + inward * 0.38, length * 0.14, lerp(-0.45, 0.45, rng())));
      const end = start
        .clone()
        .addScaledVector(dir, length)
        .add(new THREE.Vector3(inward * length * lerp(0.08, 0.24, rng()), lerp(-0.1, 0.35, rng()), lerp(-0.5, 0.5, rng())));

      const curve = new THREE.CatmullRomCurve3([start.clone(), mid1, mid2, end]);
      const radiusEnd = radiusStart * (depth === 0 ? 0.56 : 0.42);
      const segsT = depth === 0 ? 12 : depth === 1 ? 8 : 5;
      const segsR = Math.max(4, Math.round((depth === 0 ? 9 : depth === 1 ? 7 : 5) * radialScale));

      branchGeos.push(buildTaperedBranchGeometry(curve, segsT, segsR, radiusStart, radiusEnd, rng));

      if (depth >= 2) {
        const samples = depth === maxDepth ? 6 : 3;
        for (let s = 0; s < samples; s++) {
          const p = curve.getPointAt(lerp(0.35, 1.0, s / Math.max(1, samples - 1)));
          const heightNorm = clamp(p.y / 14.5, 0, 1);
          const edgeFactor = clamp((Math.abs(p.x) * 0.08 + heightNorm * 0.65 + (depth === maxDepth ? 0.35 : 0.15)), 0.15, 1.0);
          leafAnchors.push({
            x: p.x,
            y: p.y,
            z: p.z,
            swayFactor: lerp(0.35, 1.25, heightNorm * 0.65 + (depth / maxDepth) * 0.35),
            edgeFactor,
          });
        }
      }

      if (depth >= maxDepth) return;

      const childCount = depth === 0 ? 4 : depth === 1 ? 3 : 2;
      for (let c = 0; c < childCount; c++) {
        const attachT = depth === 0 ? lerp(0.56, 0.96, c / Math.max(1, childCount - 1)) : lerp(0.45, 1.0, rng());
        const origin = curve.getPointAt(attachT);
        const tangent = curve.getTangentAt(attachT).normalize();

        const spreadAz = lerp(-1.25, 1.25, rng());
        const upBias = depth === 0 ? lerp(0.28, 0.68, rng()) : lerp(0.08, 0.52, rng());
        const childDir = tangent
          .clone()
          .add(
            new THREE.Vector3(
              inward * lerp(0.32, 0.92, rng()) + Math.sin(spreadAz) * 0.55,
              upBias,
              Math.cos(spreadAz) * 0.62,
            ),
          )
          .normalize();

        growBranch(
          origin,
          childDir,
          length * lerp(0.58, 0.78, rng()),
          radiusStart * lerp(0.42, 0.6, rng()),
          depth + 1,
          maxDepth,
        );
      }
    };

    // Hero tall framing tree arcing gracefully over outer sky corner
    growBranch(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(inward * 0.24, 0.96, -0.06).normalize(),
      lerp(5.8, 6.8, rng()),
      0.56,
      0,
      3,
    );

    // Companion outer flank tree for natural multi-silhouette depth
    growBranch(
      new THREE.Vector3(sideSign * 3.1, -0.45, -1.6),
      new THREE.Vector3(inward * 0.16, 0.98, 0.08).normalize(),
      lerp(4.4, 5.2, rng()),
      0.42,
      0,
      2,
    );

    const mergedBark = mergeGeometries(branchGeos, false);
    for (const g of branchGeos) g.dispose();

    if (!mergedBark) {
      throw new Error('Failed to merge procedural tree branch geometries');
    }
    this.ownedGeometries.push(mergedBark);

    const barkMesh = new THREE.Mesh(mergedBark, barkMaterial);
    barkMesh.name = sideSign < 0 ? 'canopy-bark-left' : 'canopy-bark-right';
    group.add(barkMesh);

    const leafGeo = buildCrossedLeafCardGeometry(leafAnchors, leafCount, seed + 557);
    this.ownedGeometries.push(leafGeo);

    const leafMesh = new THREE.Mesh(leafGeo, this.leafMaterial);
    leafMesh.name = sideSign < 0 ? 'canopy-leaves-left' : 'canopy-leaves-right';
    leafMesh.frustumCulled = false;
    group.add(leafMesh);

    this.scene.add(group);

    return {
      group,
      leafGeometry: leafGeo,
      baseInstanceCount: leafCount,
      sideSign,
      baseZ,
    };
  }

  setResponsiveFraming(aspect: number, fovDeg: number): void {
    if (this.disposed) return;

    const isPortrait = aspect < 0.95;
    const canopyDistance = 15.5;
    const halfW = canopyDistance * Math.tan(THREE.MathUtils.degToRad(fovDeg * 0.5)) * aspect;

    for (const side of this.sides) {
      const targetX = isPortrait
        ? side.sideSign * Math.max(halfW * 1.08, 4.5)
        : side.sideSign * clamp(halfW * 0.94, 10.5, 16.5);
      const scale = isPortrait ? 0.68 : 1.0;
      const groundY = getTerrainHeight(targetX, side.baseZ) - 0.35;

      side.group.position.set(targetX, groundY, side.baseZ);
      side.group.scale.setScalar(scale);

      // Trim 35% outer foliage on portrait mobile so central sky & 2027 text remain clear
      side.leafGeometry.instanceCount = isPortrait
        ? Math.floor(side.baseInstanceCount * 0.65)
        : side.baseInstanceCount;
    }
  }

  update(elapsedSec: number, sharedLights: SharedLightUniforms, windStrength: number): void {
    if (this.disposed) return;
    this.leafMaterial.uniforms.uWindTime.value = elapsedSec;
    this.leafMaterial.uniforms.uWindStrength.value = windStrength;
    this.leafMaterial.uniforms.uLightCount.value = sharedLights.uLightCount;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    for (const side of this.sides) {
      this.scene.remove(side.group);
    }
    this.sides.length = 0;

    for (const geo of this.ownedGeometries) {
      geo.dispose();
    }
    this.ownedGeometries.length = 0;

    this.leafMaterial.dispose();
    this.leafTexture.dispose();
  }
}
