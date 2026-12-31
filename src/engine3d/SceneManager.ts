import * as THREE from 'three';
import type {
  CameraShake,
  FireworkCallbacks,
  FireworkLight3D,
  LightSource,
  SpatialPos3D,
} from '../types/fireworks';
import type { FloatingEmote, Participant } from '../types/nobar';
import { clamp, lerp } from '../utils/math';
import { Avatar3DStage } from './Avatar3DStage';
import { GPUFireworkSystem } from './GPUFireworkSystem';
import { PBRMaterialFactory } from './PBRMaterialFactory';
import { PostProcessingPipeline } from './PostProcessingPipeline';
import { ProceduralCanopy3D } from './ProceduralCanopy3D';
import type { QualityManager, QualityTier } from './QualityManager';
import { SkyDomePass } from './SkyDomePass';
import { SkyLanterns3D } from './SkyLanterns3D';
import { TerrainBuilder } from './TerrainBuilder';
import { VolumetricCloudPass } from './VolumetricCloudPass';

export const MAX_LIGHT_SOURCES = 8;

const MAX_DYNAMIC_POINT_LIGHTS = 3;

export interface SharedLightUniforms {
  uLightPos: THREE.Vector3[];
  uLightColor: THREE.Color[];
  uLightIntensity: number[];
  uLightRadius: number[];
  uLightCount: number;
}

export interface SceneManagerCallbacks {
  onContextLost?: () => void;
  fireworkCallbacks?: FireworkCallbacks;
  avatarOverlayEl?: HTMLElement | null;
}

export function isWebGLAvailable(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl =
      testCanvas.getContext('webgl2') ||
      testCanvas.getContext('webgl') ||
      testCanvas.getContext('experimental-webgl');
    return gl !== null;
  } catch {
    return false;
  }
}

function disposeMaterial(material: THREE.Material): void {
  for (const value of Object.values(material)) {
    if (value instanceof THREE.Texture) {
      value.dispose();
    }
  }
  material.dispose();
}

export class SceneManager {
  private readonly canvas: HTMLCanvasElement;
  private readonly quality: QualityManager;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private readonly callbacks: SceneManagerCallbacks;

  private readonly baseCamPos = new THREE.Vector3(0, 3.2, 18);
  private readonly baseLookAt = new THREE.Vector3(0, 14, -45);
  private readonly currentCamPos = new THREE.Vector3(0, 3.2, 18);
  private readonly currentLookAt = new THREE.Vector3(0, 14, -45);
  private readonly targetCamPos = new THREE.Vector3(0, 3.2, 18);
  private readonly targetLookAt = new THREE.Vector3(0, 14, -45);
  private readonly scratchForward = new THREE.Vector3();
  private readonly scratchUp = new THREE.Vector3();

  private readonly sharedLights: SharedLightUniforms;
  private readonly skyDome: SkyDomePass;
  private readonly clouds: VolumetricCloudPass;
  private readonly pbrFactory: PBRMaterialFactory;
  private readonly terrain: TerrainBuilder;
  private readonly canopy: ProceduralCanopy3D;
  private readonly skyLanterns: SkyLanterns3D;
  private readonly avatars: Avatar3DStage;
  private readonly fireworks: GPUFireworkSystem;
  private postProcessing: PostProcessingPipeline | null = null;
  private readonly fireworkPointLights: THREE.PointLight[] = [];
  private windStrength = 0.72;
  private lastWidth = 1280;
  private lastHeight = 720;

  private contextLost = false;
  private disposed = false;

  private readonly handleContextLost = (event: Event): void => {
    event.preventDefault();
    this.contextLost = true;
    this.callbacks.onContextLost?.();
  };

  constructor(
    canvas: HTMLCanvasElement,
    quality: QualityManager,
    callbacks: SceneManagerCallbacks = {},
  ) {
    this.canvas = canvas;
    this.quality = quality;
    this.callbacks = callbacks;

    const settings = this.quality.getSettings();

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: settings.antialias,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x030612);
    this.scene.fog = new THREE.FogExp2(0x050a1a, 0.0045);

    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const isPortrait = height > width;
    this.camera = new THREE.PerspectiveCamera(isPortrait ? 62 : 52, width / height, 0.2, 650);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.baseLookAt);

    this.sharedLights = {
      uLightPos: Array.from({ length: MAX_LIGHT_SOURCES }, () => new THREE.Vector3(0, 20, -45)),
      uLightColor: Array.from({ length: MAX_LIGHT_SOURCES }, () => new THREE.Color(0x000000)),
      uLightIntensity: Array.from({ length: MAX_LIGHT_SOURCES }, () => 0),
      uLightRadius: Array.from({ length: MAX_LIGHT_SOURCES }, () => 1),
      uLightCount: 0,
    };

    this.skyDome = new SkyDomePass(this.scene, this.quality, this.sharedLights);

    // Nocturnal PBR lighting: sky hemisphere fill, moonlight directional, and dynamic firework point lights
    const hemiLight = new THREE.HemisphereLight(0x3a548c, 0x0b1414, 0.72);
    this.scene.add(hemiLight);

    const moonLight = new THREE.DirectionalLight(0x9ab8ff, 0.9);
    moonLight.position.set(-34, 40, -85);
    this.scene.add(moonLight);

    for (let i = 0; i < MAX_DYNAMIC_POINT_LIGHTS; i++) {
      const pt = new THREE.PointLight(0xffffff, 0, 135, 1.4);
      this.scene.add(pt);
      this.fireworkPointLights.push(pt);
    }

    const fog = this.scene.fog as THREE.FogExp2;
    const useHalfFloat =
      this.renderer.capabilities.isWebGL2 &&
      Boolean(
        this.renderer.extensions.get('EXT_color_buffer_float') ||
          this.renderer.extensions.get('EXT_color_buffer_half_float'),
      );
    this.clouds = new VolumetricCloudPass(
      this.scene,
      this.quality,
      this.sharedLights,
      fog.color,
      fog.density,
      useHalfFloat,
    );

    const maxAnisotropy = this.renderer.capabilities.getMaxAnisotropy();
    this.pbrFactory = new PBRMaterialFactory(this.quality, maxAnisotropy);
    this.terrain = new TerrainBuilder(
      this.scene,
      this.quality,
      this.pbrFactory,
      this.sharedLights,
      fog.color,
      fog.density,
    );
    this.canopy = new ProceduralCanopy3D(
      this.scene,
      this.quality,
      this.pbrFactory,
      this.sharedLights,
      fog.color,
      fog.density,
      maxAnisotropy,
    );
    this.skyLanterns = new SkyLanterns3D(
      this.scene,
      this.quality,
      this.sharedLights,
      fog.color,
      fog.density,
    );
    this.avatars = new Avatar3DStage(
      this.scene,
      this.quality,
      this.sharedLights,
      fog.color,
      fog.density,
      callbacks.avatarOverlayEl ?? null,
    );
    const wrappedFireworkCallbacks: FireworkCallbacks = {
      onLaunch: (tier, xNorm, worldPos) =>
        callbacks.fireworkCallbacks?.onLaunch?.(tier, xNorm, worldPos),
      onCrackle: (tier, xNorm, worldPos) =>
        callbacks.fireworkCallbacks?.onCrackle?.(tier, xNorm, worldPos),
      onBurst: (event, xNorm, worldPos) => {
        const yNorm = clamp(event.y / Math.max(1, this.lastHeight), 0.1, 0.7);
        if (event.tier === 'mega') {
          this.postProcessing?.triggerMegaPulse(xNorm, yNorm);
        }
        const burstWorld = worldPos
          ? new THREE.Vector3(worldPos.x, worldPos.y, worldPos.z)
          : this.screenToSkyWorld(xNorm, clamp(yNorm, 0.09, 0.66), -38);
        const pulseRadius = event.tier === 'mega' ? 38 : event.tier === 'large' ? 28 : 20;
        this.skyLanterns.pulseNearbyWorld(burstWorld, pulseRadius, event.tier === 'mega' ? 1.5 : 0.85);
        callbacks.fireworkCallbacks?.onBurst?.(event, xNorm, worldPos);
      },
    };

    this.fireworks = new GPUFireworkSystem(
      this.scene,
      this.quality,
      this.sharedLights,
      fog.color,
      fog.density,
      wrappedFireworkCallbacks,
    );
    this.postProcessing = new PostProcessingPipeline(
      this.renderer,
      this.scene,
      this.camera,
      this.quality,
      useHalfFloat,
    );

    this.canvas.addEventListener('webglcontextlost', this.handleContextLost, false);
    this.resize(width, height);
  }

  private applyAdaptiveDpr(): void {
    const dpr = this.quality.getEffectiveDpr();
    this.renderer.setPixelRatio(dpr);
    this.clouds.resize(this.lastWidth, this.lastHeight, dpr);
    this.skyLanterns.setPixelRatio(dpr);
    this.fireworks.setPixelRatio(dpr);
    this.postProcessing?.resize(this.lastWidth, this.lastHeight, dpr);
  }

  resize(width: number, height: number): void {
    if (this.disposed) return;
    const safeWidth = Math.max(1, width);
    const safeHeight = Math.max(1, height);
    this.lastWidth = safeWidth;
    this.lastHeight = safeHeight;
    const isPortrait = safeHeight > safeWidth;

    this.camera.fov = isPortrait ? 62 : 52;
    this.camera.aspect = safeWidth / safeHeight;
    this.camera.updateProjectionMatrix();

    const dpr = this.quality.getEffectiveDpr();
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(safeWidth, safeHeight, false);

    if (this.clouds) {
      this.clouds.resize(safeWidth, safeHeight, dpr);
    }

    if (this.canopy) {
      this.canopy.setResponsiveFraming(this.camera.aspect, this.camera.fov);
    }

    if (this.skyLanterns) {
      this.skyLanterns.setPixelRatio(dpr);
    }

    if (this.fireworks) {
      this.fireworks.resize(safeWidth, safeHeight);
      this.fireworks.setPixelRatio(dpr);
    }

    if (this.postProcessing) {
      this.postProcessing.resize(safeWidth, safeHeight, dpr);
    }
  }

  screenToSkyWorld(xNorm: number, yNorm: number, depthZ = -45): THREE.Vector3 {
    const tY = clamp((yNorm - 0.09) / (0.66 - 0.09), 0, 1);
    const worldX = lerp(-34, 34, clamp(xNorm, 0, 1));
    const worldY = lerp(46, 10, tY);
    return new THREE.Vector3(worldX, worldY, depthZ);
  }

  screenToRay(clientX: number, clientY: number): THREE.Raycaster {
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    this.pointerNdc.x = ((clientX - rect.left) / width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    return this.raycaster;
  }

  syncLights(lights: readonly LightSource[], viewportWidth: number, viewportHeight: number): void {
    const safeW = Math.max(1, viewportWidth);
    const safeH = Math.max(1, viewportHeight);
    const ranked = lights
      .filter((light) => light.intensity > 0.001)
      .sort((a, b) => b.intensity - a.intensity);

    const count = Math.min(ranked.length, MAX_LIGHT_SOURCES);
    this.sharedLights.uLightCount = count;

    for (let i = 0; i < MAX_LIGHT_SOURCES; i++) {
      if (i < count) {
        const src = ranked[i];
        const xNorm = clamp(src.x / safeW, 0, 1);
        const yNorm = clamp(src.y / safeH, 0, 1);
        const worldPos = this.screenToSkyWorld(xNorm, yNorm, -45);
        this.sharedLights.uLightPos[i].copy(worldPos);
        this.sharedLights.uLightColor[i].setRGB(
          src.color.r / 255,
          src.color.g / 255,
          src.color.b / 255,
          THREE.SRGBColorSpace,
        );
        this.sharedLights.uLightIntensity[i] = src.intensity;
        this.sharedLights.uLightRadius[i] = Math.max(1, (src.radius / safeH) * 60);
      } else {
        this.sharedLights.uLightIntensity[i] = 0;
        this.sharedLights.uLightColor[i].setRGB(0, 0, 0);
        this.sharedLights.uLightRadius[i] = 1;
      }
    }

    // Drive up to 3 physical PointLights for PBR terrain & rock highlights
    for (let i = 0; i < this.fireworkPointLights.length; i++) {
      const pt = this.fireworkPointLights[i];
      if (i < count) {
        pt.position.copy(this.sharedLights.uLightPos[i]);
        pt.color.copy(this.sharedLights.uLightColor[i]);
        pt.intensity = this.sharedLights.uLightIntensity[i] * 1450;
      } else {
        pt.intensity = 0;
      }
    }
  }

  syncLights3D(lights: readonly FireworkLight3D[]): void {
    const ranked = lights
      .filter((light) => light.intensity > 0.001)
      .sort((a, b) => b.intensity - a.intensity);

    const count = Math.min(ranked.length, MAX_LIGHT_SOURCES);
    this.sharedLights.uLightCount = count;

    for (let i = 0; i < MAX_LIGHT_SOURCES; i++) {
      if (i < count) {
        const src = ranked[i];
        this.sharedLights.uLightPos[i].set(src.x, src.y, src.z);
        this.sharedLights.uLightColor[i].setRGB(
          src.color.r / 255,
          src.color.g / 255,
          src.color.b / 255,
          THREE.SRGBColorSpace,
        );
        this.sharedLights.uLightIntensity[i] = src.intensity;
        this.sharedLights.uLightRadius[i] = Math.max(1, src.radius);
      } else {
        this.sharedLights.uLightIntensity[i] = 0;
        this.sharedLights.uLightColor[i].setRGB(0, 0, 0);
        this.sharedLights.uLightRadius[i] = 1;
      }
    }

    for (let i = 0; i < this.fireworkPointLights.length; i++) {
      const pt = this.fireworkPointLights[i];
      if (i < count) {
        pt.position.copy(this.sharedLights.uLightPos[i]);
        pt.color.copy(this.sharedLights.uLightColor[i]);
        pt.intensity = this.sharedLights.uLightIntensity[i] * 1450;
      } else {
        pt.intensity = 0;
      }
    }
  }

  updateCameraParallax(px: number, py: number, shakeX: number, shakeY: number, dt: number): void {
    if (this.disposed) return;

    const clampedPx = clamp(px, -1, 1);
    const clampedPy = clamp(py, -1, 1);

    this.targetCamPos.set(
      this.baseCamPos.x + clampedPx * 1.4 + shakeX * 0.04,
      this.baseCamPos.y - clampedPy * 0.55 - shakeY * 0.04,
      this.baseCamPos.z,
    );
    this.targetLookAt.set(
      this.baseLookAt.x + clampedPx * 2.2 + shakeX * 0.08,
      this.baseLookAt.y - clampedPy * 1.2 - shakeY * 0.06,
      this.baseLookAt.z,
    );

    const smooth = 1 - Math.exp(-6.0 * Math.max(dt, 0.001));
    this.currentCamPos.lerp(this.targetCamPos, smooth);
    this.currentLookAt.lerp(this.targetLookAt, smooth);

    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentLookAt);
  }

  update(dt: number, elapsedSec: number): void {
    if (this.disposed || this.contextLost) return;
    this.windStrength =
      0.72 +
      0.38 * Math.sin(elapsedSec * 0.43) +
      0.22 * Math.sin(elapsedSec * 1.17 + 1.4);

    this.fireworks.update(dt, elapsedSec, this.windStrength, this.camera.position);
    this.syncLights3D(this.fireworks.getLights3D());

    this.skyDome.update(
      dt,
      elapsedSec,
      this.camera.position,
      this.sharedLights,
      this.quality.getEffectiveDpr(),
    );
    this.clouds.update(elapsedSec, this.sharedLights, this.windStrength);
    this.terrain.update(elapsedSec, this.sharedLights, this.windStrength);
    this.canopy.update(elapsedSec, this.sharedLights, this.windStrength);
    this.skyLanterns.update(dt, elapsedSec, this.windStrength, this.sharedLights);
    this.postProcessing?.update(dt, elapsedSec);

    if (this.quality.recordFrameDelta(dt)) {
      this.applyAdaptiveDpr();
    }
  }

  raycastMeadow(clientX: number, clientY: number): THREE.Vector3 | null {
    const ray = this.screenToRay(clientX, clientY);
    const hits = ray.intersectObject(this.terrain.getMeadowMesh(), false);
    return hits.length > 0 ? hits[0].point.clone() : null;
  }

  isMeadowHit(clientX: number, clientY: number): boolean {
    const hit = this.raycastMeadow(clientX, clientY);
    return hit !== null && hit.z >= -2.5 && hit.z <= 14.5;
  }

  resolveMeadowWalkXNorm(clientX: number, clientY: number): number | null {
    const hit = this.raycastMeadow(clientX, clientY);
    if (!hit) return null;
    const isPortrait = this.lastHeight > this.lastWidth;
    return Avatar3DStage.mapWorldXToPosX(hit.x, isPortrait);
  }

  syncAvatars(
    elapsedSec: number,
    participants: readonly Participant[],
    localClientId: string,
    emotes: readonly FloatingEmote[],
  ): void {
    if (this.disposed || this.contextLost) return;
    this.camera.updateMatrixWorld();
    const feet = this.avatars.update(
      elapsedSec,
      participants,
      localClientId,
      emotes,
      this.camera,
      this.lastWidth,
      this.lastHeight,
      this.sharedLights,
    );
    this.terrain.setAvatarFootPositions(feet);
  }

  releaseLanternAtScreen(x: number): void {
    const xNorm = clamp(x / Math.max(1, this.lastWidth), 0.06, 0.94);
    this.skyLanterns.releaseLanternFromScreen(xNorm);
  }

  pulseLanternsAtScreen(x: number, y: number): void {
    const xNorm = clamp(x / Math.max(1, this.lastWidth), 0, 1);
    const yNorm = clamp(y / Math.max(1, this.lastHeight), 0.09, 0.66);
    const worldPos = this.screenToSkyWorld(xNorm, yNorm, -34);
    this.skyLanterns.pulseNearbyWorld(worldPos, 28, 1.0);
  }

  render(): void {
    if (this.disposed || this.contextLost) return;
    this.clouds.renderOffscreen(this.renderer, this.camera);
    if (this.postProcessing?.isEnabled()) {
      this.postProcessing.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  getScene(): THREE.Scene {
    return this.scene;
  }

  getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }

  getRenderer(): THREE.WebGLRenderer {
    return this.renderer;
  }

  getSharedLights(): SharedLightUniforms {
    return this.sharedLights;
  }

  getPBRFactory(): PBRMaterialFactory {
    return this.pbrFactory;
  }

  getTerrain(): TerrainBuilder {
    return this.terrain;
  }

  getClouds(): VolumetricCloudPass {
    return this.clouds;
  }

  getFireworks(): GPUFireworkSystem {
    return this.fireworks;
  }

  getFireworkShake(): CameraShake {
    return this.fireworks.getCameraShake();
  }

  getPostProcessing(): PostProcessingPipeline | null {
    return this.postProcessing;
  }

  getWindStrength(): number {
    return this.windStrength;
  }

  applyQualityTier(tier: QualityTier): void {
    if (this.disposed) return;
    this.quality.setTier(tier, true);
    const settings = this.quality.getSettings();
    this.postProcessing?.setEnabled(settings.enableBloom);
    this.applyAdaptiveDpr();
  }

  getQualityTier(): QualityTier {
    return this.quality.getTier();
  }

  getCameraBasis(): { pos: SpatialPos3D; forward: SpatialPos3D; up: SpatialPos3D } {
    this.camera.getWorldDirection(this.scratchForward);
    this.scratchUp.copy(this.camera.up).applyQuaternion(this.camera.quaternion).normalize();
    return {
      pos: {
        x: this.camera.position.x,
        y: this.camera.position.y,
        z: this.camera.position.z,
      },
      forward: {
        x: this.scratchForward.x,
        y: this.scratchForward.y,
        z: this.scratchForward.z,
      },
      up: {
        x: this.scratchUp.x,
        y: this.scratchUp.y,
        z: this.scratchUp.z,
      },
    };
  }

  getDrawCallCount(): number {
    return this.renderer.info.render.calls;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost, false);
    this.postProcessing?.dispose();
    this.postProcessing = null;
    this.skyDome.dispose();
    this.clouds.dispose();
    this.avatars.dispose();
    this.skyLanterns.dispose();
    this.fireworks.dispose();
    this.canopy.dispose();
    this.terrain.dispose();
    this.pbrFactory.dispose();

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const mat of mats) {
          disposeMaterial(mat);
        }
      }
    });

    this.scene.clear();
    this.renderer.dispose();
  }
}
