import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { clamp, lerp } from '../utils/math';
import type { QualityManager } from './QualityManager';

const BASE_BLOOM_STRENGTH = 0.58;
const MEGA_BLOOM_STRENGTH = 0.85;
const BLOOM_RADIUS = 0.42;
const BLOOM_THRESHOLD = 0.88;
const SHOCK_DURATION = 0.28;

const FinalGradeShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uShockCenter: { value: new THREE.Vector2(0.5, 0.65) },
    uShockStrength: { value: 0 },
    uShockRadius: { value: 0 },
    uVignette: { value: 0.24 },
    uGrain: { value: 0.012 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uShockCenter;
    uniform float uShockStrength;
    uniform float uShockRadius;
    uniform float uVignette;
    uniform float uGrain;

    varying vec2 vUv;

    float filmHash(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 uv = vUv;
      vec3 col;

      if (uShockStrength > 0.001) {
        vec2 delta = uv - uShockCenter;
        float dist = length(delta);
        vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0);

        float band = exp(-pow((dist - uShockRadius) / 0.16, 2.0));
        float warp = band * uShockStrength;
        vec2 sampleUv = clamp(uv - dir * warp * 0.014, vec2(0.001), vec2(0.999));

        float chroma = warp * 0.0065;
        col.r = texture2D(tDiffuse, clamp(sampleUv + dir * chroma, vec2(0.001), vec2(0.999))).r;
        col.g = texture2D(tDiffuse, sampleUv).g;
        col.b = texture2D(tDiffuse, clamp(sampleUv - dir * chroma, vec2(0.001), vec2(0.999))).b;
      } else {
        col = texture2D(tDiffuse, uv).rgb;
      }

      // Soft cinematic edge vignette
      vec2 center = uv - vec2(0.5);
      float vig = 1.0 - smoothstep(0.32, 0.92, length(center * vec2(1.08, 1.0)));
      col *= mix(1.0 - uVignette, 1.0, vig);

      // Ultra-subtle animated film grain against 8-bit sky banding
      float noise = (filmHash(gl_FragCoord.xy + fract(uTime) * 197.3) - 0.5) * uGrain;
      col = max(col + vec3(noise), vec3(0.0));

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export class PostProcessingPipeline {
  private readonly renderTarget: THREE.WebGLRenderTarget;
  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly outputPass: OutputPass;
  private readonly gradePass: ShaderPass;

  private enabled: boolean;
  private shockActive = false;
  private shockAge = 0;
  private bloomBoost = 0;
  private disposed = false;

  constructor(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    quality: QualityManager,
    useHalfFloat: boolean,
  ) {
    const settings = quality.getSettings();
    this.enabled = settings.enableBloom;

    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);

    this.renderTarget = new THREE.WebGLRenderTarget(width, height, {
      type: useHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
      samples: settings.antialias && renderer.capabilities.isWebGL2 ? 4 : 0,
    });

    this.composer = new EffectComposer(renderer, this.renderTarget);
    this.composer.setPixelRatio(quality.getEffectiveDpr());
    this.composer.setSize(width, height);

    const renderPass = new RenderPass(scene, camera);
    this.composer.addPass(renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      BASE_BLOOM_STRENGTH,
      BLOOM_RADIUS,
      BLOOM_THRESHOLD,
    );
    this.composer.addPass(this.bloomPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    this.gradePass = new ShaderPass(FinalGradeShader);
    this.composer.addPass(this.gradePass);
  }

  triggerMegaPulse(xNorm = 0.5, yNorm = 0.35): void {
    if (this.disposed || !this.enabled) return;
    this.shockActive = true;
    this.shockAge = 0;
    this.bloomBoost = 1.0;
    (this.gradePass.uniforms.uShockCenter.value as THREE.Vector2).set(
      clamp(xNorm, 0.1, 0.9),
      clamp(1.0 - yNorm, 0.1, 0.9),
    );
  }

  update(dt: number, elapsedSec: number): void {
    if (this.disposed) return;

    this.gradePass.uniforms.uTime.value = elapsedSec;

    if (this.bloomBoost > 0.002) {
      this.bloomBoost *= Math.exp(-3.4 * dt);
      this.bloomPass.strength = lerp(BASE_BLOOM_STRENGTH, MEGA_BLOOM_STRENGTH, this.bloomBoost);
    } else if (this.bloomPass.strength !== BASE_BLOOM_STRENGTH) {
      this.bloomBoost = 0;
      this.bloomPass.strength = BASE_BLOOM_STRENGTH;
    }

    if (this.shockActive) {
      this.shockAge += dt;
      if (this.shockAge >= SHOCK_DURATION) {
        this.shockActive = false;
        this.gradePass.uniforms.uShockStrength.value = 0;
      } else {
        const p = clamp(this.shockAge / SHOCK_DURATION, 0, 1);
        const envelope = Math.sin(p * Math.PI) * (1 - p * 0.45);
        this.gradePass.uniforms.uShockStrength.value = envelope * 0.9;
        this.gradePass.uniforms.uShockRadius.value = lerp(0.04, 0.72, p);
      }
    }
  }

  resize(width: number, height: number, dpr: number): void {
    if (this.disposed) return;
    const safeW = Math.max(1, width);
    const safeH = Math.max(1, height);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(safeW, safeH);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.shockActive = false;
      this.gradePass.uniforms.uShockStrength.value = 0;
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  render(): void {
    if (this.disposed || !this.enabled) return;
    this.composer.render();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.bloomPass.dispose();
    this.outputPass.dispose();
    this.gradePass.dispose();
    this.renderTarget.dispose();
    this.composer.dispose();
  }
}
