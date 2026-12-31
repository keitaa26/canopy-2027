import * as THREE from 'three';
import { clamp, lerp } from '../utils/math';
import type { QualityManager } from './QualityManager';

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  aoMap: THREE.CanvasTexture;
  dispose: () => void;
}

function hashPeriodic(ix: number, iy: number, period: number, seed: number): number {
  const x = ((ix % period) + period) % period;
  const y = ((iy % period) + period) % period;
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = h ^ (h >>> 16);
  return (h >>> 0) / 4294967296;
}

function periodicNoise(u: number, v: number, freq: number, seed: number): number {
  const x = u * freq;
  const y = v * freq;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const n00 = hashPeriodic(x0, y0, freq, seed);
  const n10 = hashPeriodic(x0 + 1, y0, freq, seed);
  const n01 = hashPeriodic(x0, y0 + 1, freq, seed);
  const n11 = hashPeriodic(x0 + 1, y0 + 1, freq, seed);

  return lerp(lerp(n00, n10, sx), lerp(n01, n11, sx), sy);
}

function periodicFbm(
  u: number,
  v: number,
  baseFreqX: number,
  baseFreqY: number,
  octaves: number,
  seed: number,
): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const scale = 1 << i;
    const fx = baseFreqX * scale;
    const fy = baseFreqY * scale;
    const x = u * fx;
    const y = v * fy;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const tx = x - x0;
    const ty = y - y0;
    const sx = tx * tx * (3 - 2 * tx);
    const sy = ty * ty * (3 - 2 * ty);

    const wrap = (val: number, period: number) => ((val % period) + period) % period;
    const h = (ix: number, iy: number) => {
      const wx = wrap(ix, fx);
      const wy = wrap(iy, fy);
      let n = (wx * 374761393 + wy * 668265263 + (seed + i * 97) * 1442695041) | 0;
      n = Math.imul(n ^ (n >>> 13), 1274126177);
      n = n ^ (n >>> 16);
      return (n >>> 0) / 4294967296;
    };

    const sample = lerp(lerp(h(x0, y0), h(x0 + 1, y0), sx), lerp(h(x0, y0 + 1), h(x0 + 1, y0 + 1), sx), sy);
    sum += sample * amp;
    norm += amp;
    amp *= 0.5;
  }
  return norm > 0 ? sum / norm : 0;
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to create 2D context for procedural PBR texture');
  }
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  anisotropy: number,
  isColor: boolean,
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.anisotropy = anisotropy;
  texture.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function buildNormalCanvas(heightField: Float32Array, size: number, strength: number): HTMLCanvasElement {
  const [canvas, ctx] = makeCanvas(size);
  const img = ctx.createImageData(size, size);
  const data = img.data;

  const sample = (x: number, y: number): number => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return heightField[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Sobel filter on periodic heightfield for seamless tangent-space normals
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;

      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);
      const idx = (y * size + x) * 4;
      data[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas;
}

export class PBRMaterialFactory {
  private readonly textureSize: number;
  private readonly anisotropy: number;
  private readonly textureSets: PBRTextureSet[] = [];
  private readonly materials: THREE.Material[] = [];

  constructor(quality: QualityManager, maxRendererAnisotropy: number) {
    const settings = quality.getSettings();
    this.textureSize = settings.textureSize;
    this.anisotropy = Math.max(1, Math.min(settings.anisotropyCap, maxRendererAnisotropy || 1));
  }

  private registerSet(
    albedoCanvas: HTMLCanvasElement,
    heightField: Float32Array,
    roughCanvas: HTMLCanvasElement,
    aoCanvas: HTMLCanvasElement,
    normalStrength: number,
    repeatX: number,
    repeatY: number,
  ): PBRTextureSet {
    const normalCanvas = buildNormalCanvas(heightField, this.textureSize, normalStrength);
    const map = configureTexture(albedoCanvas, repeatX, repeatY, this.anisotropy, true);
    const normalMap = configureTexture(normalCanvas, repeatX, repeatY, this.anisotropy, false);
    const roughnessMap = configureTexture(roughCanvas, repeatX, repeatY, this.anisotropy, false);
    const aoMap = configureTexture(aoCanvas, repeatX, repeatY, this.anisotropy, false);

    const set: PBRTextureSet = {
      map,
      normalMap,
      roughnessMap,
      aoMap,
      dispose: () => {
        map.dispose();
        normalMap.dispose();
        roughnessMap.dispose();
        aoMap.dispose();
      },
    };
    this.textureSets.push(set);
    return set;
  }

  createGrassGroundPBR(repeatX = 14, repeatY = 9): THREE.MeshStandardMaterial {
    const size = this.textureSize;
    const heightField = new Float32Array(size * size);

    const [albedoCanvas, aCtx] = makeCanvas(size);
    const [roughCanvas, rCtx] = makeCanvas(size);
    const [aoCanvas, oCtx] = makeCanvas(size);

    const aImg = aCtx.createImageData(size, size);
    const rImg = rCtx.createImageData(size, size);
    const oImg = oCtx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const macro = periodicFbm(u, v, 4, 4, 4, 11);
        const micro = periodicFbm(u, v, 16, 16, 3, 29);
        const tuft = periodicNoise(u, v, 32, 47);
        const dew = periodicNoise(u, v, 8, 73);

        const h = clamp(macro * 0.5 + micro * 0.35 + tuft * 0.15, 0, 1);
        heightField[y * size + x] = h;

        const mossMix = smoothstepJS(0.32, 0.72, macro);
        const soilMix = smoothstepJS(0.68, 0.92, 1.0 - macro) * 0.45;

        // Deep nocturnal meadow tones (calibrated to receive moonlight & firework glow cleanly)
        let r = lerp(24, 38, mossMix) + (micro - 0.5) * 16 + tuft * 10;
        let g = lerp(42, 68, mossMix) + (micro - 0.5) * 20 + tuft * 14;
        let b = lerp(34, 44, mossMix) + (micro - 0.5) * 10 + dew * 6;

        r = lerp(r, 38, soilMix);
        g = lerp(g, 33, soilMix);
        b = lerp(b, 28, soilMix);

        // Roughness 0.62 - 0.94 (slightly lower where dew gathers)
        const rough = clamp(lerp(0.94, 0.62, dew * 0.65 + mossMix * 0.35), 0.62, 0.94);
        // Ambient occlusion 0.55 - 1.0
        const ao = clamp(lerp(0.55, 1.0, smoothstepJS(0.18, 0.85, h)), 0.55, 1.0);

        const idx = (y * size + x) * 4;
        aImg.data[idx] = clamp(Math.round(r), 0, 255);
        aImg.data[idx + 1] = clamp(Math.round(g), 0, 255);
        aImg.data[idx + 2] = clamp(Math.round(b), 0, 255);
        aImg.data[idx + 3] = 255;

        const rv = Math.round(rough * 255);
        rImg.data[idx] = rv;
        rImg.data[idx + 1] = rv;
        rImg.data[idx + 2] = rv;
        rImg.data[idx + 3] = 255;

        const ov = Math.round(ao * 255);
        oImg.data[idx] = ov;
        oImg.data[idx + 1] = ov;
        oImg.data[idx + 2] = ov;
        oImg.data[idx + 3] = 255;
      }
    }

    aCtx.putImageData(aImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);
    oCtx.putImageData(oImg, 0, 0);

    const set = this.registerSet(albedoCanvas, heightField, roughCanvas, aoCanvas, 3.2, repeatX, repeatY);
    const mat = new THREE.MeshStandardMaterial({
      map: set.map,
      normalMap: set.normalMap,
      roughnessMap: set.roughnessMap,
      aoMap: set.aoMap,
      roughness: 1.0,
      metalness: 0.0,
      normalScale: new THREE.Vector2(0.85, 0.85),
      aoMapIntensity: 0.85,
    });
    this.materials.push(mat);
    return mat;
  }

  createBarkPBR(repeatX = 2, repeatY = 6): THREE.MeshStandardMaterial {
    const size = this.textureSize;
    const heightField = new Float32Array(size * size);

    const [albedoCanvas, aCtx] = makeCanvas(size);
    const [roughCanvas, rCtx] = makeCanvas(size);
    const [aoCanvas, oCtx] = makeCanvas(size);

    const aImg = aCtx.createImageData(size, size);
    const rImg = rCtx.createImageData(size, size);
    const oImg = oCtx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const warp = periodicFbm(u, v, 4, 2, 3, 101) * 0.09;
        const furrow = periodicFbm(u + warp, v, 14, 3, 4, 131);
        const ridge = Math.pow(smoothstepJS(0.18, 0.86, furrow), 1.3);
        const detail = periodicNoise(u, v, 24, 157);
        const lichen = smoothstepJS(0.76, 0.92, periodicFbm(u, v, 8, 8, 3, 193));

        const h = clamp(ridge * 0.78 + detail * 0.22, 0, 1);
        heightField[y * size + x] = h;

        let r = lerp(24, 62, ridge) + (detail - 0.5) * 10;
        let g = lerp(19, 49, ridge) + (detail - 0.5) * 8;
        let b = lerp(17, 42, ridge) + (detail - 0.5) * 6;

        r = lerp(r, 42, lichen * 0.55);
        g = lerp(g, 56, lichen * 0.55);
        b = lerp(b, 44, lichen * 0.55);

        const rough = clamp(lerp(0.98, 0.85, ridge * 0.75 + detail * 0.25), 0.85, 0.98);
        const ao = clamp(lerp(0.42, 1.0, ridge), 0.42, 1.0);

        const idx = (y * size + x) * 4;
        aImg.data[idx] = clamp(Math.round(r), 0, 255);
        aImg.data[idx + 1] = clamp(Math.round(g), 0, 255);
        aImg.data[idx + 2] = clamp(Math.round(b), 0, 255);
        aImg.data[idx + 3] = 255;

        const rv = Math.round(rough * 255);
        rImg.data[idx] = rv;
        rImg.data[idx + 1] = rv;
        rImg.data[idx + 2] = rv;
        rImg.data[idx + 3] = 255;

        const ov = Math.round(ao * 255);
        oImg.data[idx] = ov;
        oImg.data[idx + 1] = ov;
        oImg.data[idx + 2] = ov;
        oImg.data[idx + 3] = 255;
      }
    }

    aCtx.putImageData(aImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);
    oCtx.putImageData(oImg, 0, 0);

    const set = this.registerSet(albedoCanvas, heightField, roughCanvas, aoCanvas, 4.8, repeatX, repeatY);
    const mat = new THREE.MeshStandardMaterial({
      map: set.map,
      normalMap: set.normalMap,
      roughnessMap: set.roughnessMap,
      aoMap: set.aoMap,
      roughness: 1.0,
      metalness: 0.0,
      normalScale: new THREE.Vector2(1.05, 1.05),
      aoMapIntensity: 0.95,
    });
    this.materials.push(mat);
    return mat;
  }

  createRockCliffPBR(repeatX = 2, repeatY = 2): THREE.MeshStandardMaterial {
    const size = this.textureSize;
    const heightField = new Float32Array(size * size);

    const [albedoCanvas, aCtx] = makeCanvas(size);
    const [roughCanvas, rCtx] = makeCanvas(size);
    const [aoCanvas, oCtx] = makeCanvas(size);

    const aImg = aCtx.createImageData(size, size);
    const rImg = rCtx.createImageData(size, size);
    const oImg = oCtx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const strata = periodicFbm(u, v, 4, 8, 4, 211);
        const fracture = Math.abs(periodicFbm(u, v, 8, 8, 3, 239) * 2 - 1);
        const crack = smoothstepJS(0.06, 0.24, fracture);
        const speck = periodicNoise(u, v, 32, 263);
        const moss = smoothstepJS(0.72, 0.9, periodicFbm(u, v, 6, 6, 3, 281));

        const h = clamp((strata * 0.65 + speck * 0.35) * (0.4 + 0.6 * crack), 0, 1);
        heightField[y * size + x] = h;

        let r = lerp(38, 82, h) + (speck - 0.5) * 12;
        let g = lerp(42, 88, h) + (speck - 0.5) * 12;
        let b = lerp(52, 102, h) + (speck - 0.5) * 14;

        r = lerp(r, 34, moss * 0.55);
        g = lerp(g, 58, moss * 0.55);
        b = lerp(b, 38, moss * 0.55);

        const rough = clamp(lerp(0.95, 0.72, speck * 0.55 + strata * 0.45), 0.72, 0.95);
        const ao = clamp(lerp(0.45, 1.0, crack * 0.8 + strata * 0.2), 0.45, 1.0);

        const idx = (y * size + x) * 4;
        aImg.data[idx] = clamp(Math.round(r), 0, 255);
        aImg.data[idx + 1] = clamp(Math.round(g), 0, 255);
        aImg.data[idx + 2] = clamp(Math.round(b), 0, 255);
        aImg.data[idx + 3] = 255;

        const rv = Math.round(rough * 255);
        rImg.data[idx] = rv;
        rImg.data[idx + 1] = rv;
        rImg.data[idx + 2] = rv;
        rImg.data[idx + 3] = 255;

        const ov = Math.round(ao * 255);
        oImg.data[idx] = ov;
        oImg.data[idx + 1] = ov;
        oImg.data[idx + 2] = ov;
        oImg.data[idx + 3] = 255;
      }
    }

    aCtx.putImageData(aImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);
    oCtx.putImageData(oImg, 0, 0);

    const set = this.registerSet(albedoCanvas, heightField, roughCanvas, aoCanvas, 3.8, repeatX, repeatY);
    const mat = new THREE.MeshStandardMaterial({
      map: set.map,
      normalMap: set.normalMap,
      roughnessMap: set.roughnessMap,
      aoMap: set.aoMap,
      roughness: 1.0,
      metalness: 0.02,
      normalScale: new THREE.Vector2(0.95, 0.95),
      aoMapIntensity: 0.9,
    });
    this.materials.push(mat);
    return mat;
  }

  dispose(): void {
    for (const mat of this.materials) {
      mat.dispose();
    }
    this.materials.length = 0;

    for (const set of this.textureSets) {
      set.dispose();
    }
    this.textureSets.length = 0;
  }
}

function smoothstepJS(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / Math.max(edge1 - edge0, 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
}
