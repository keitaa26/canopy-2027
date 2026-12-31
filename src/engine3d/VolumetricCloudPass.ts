import * as THREE from 'three';
import type { QualityManager } from './QualityManager';
import type { SharedLightUniforms } from './SceneManager';
import {
  CLOUD_COMPOSITE_FRAGMENT_SHADER,
  CLOUD_COMPOSITE_VERTEX_SHADER,
  CLOUD_RAYMARCH_FRAGMENT_SHADER,
  CLOUD_RAYMARCH_VERTEX_SHADER,
  VALLEY_MIST_FRAGMENT_SHADER,
  VALLEY_MIST_VERTEX_SHADER,
} from './shaders/volumetricClouds.glsl';

const MAX_CLOUD_TARGET_WIDTH = 960;

export class VolumetricCloudPass {
  private readonly scene: THREE.Scene;
  private readonly quality: QualityManager;
  private readonly cloudTarget: THREE.WebGLRenderTarget;
  private readonly cloudScene: THREE.Scene;
  private readonly cloudCamera: THREE.OrthographicCamera;

  private readonly raymarchMaterial: THREE.ShaderMaterial;
  private readonly raymarchGeometry: THREE.PlaneGeometry;

  private readonly compositeMaterial: THREE.ShaderMaterial;
  private readonly compositeGeometry: THREE.PlaneGeometry;
  private readonly compositeMesh: THREE.Mesh;

  private readonly mistGroup: THREE.Group;
  private readonly mistMaterials: THREE.ShaderMaterial[] = [];
  private readonly mistGeometries: THREE.PlaneGeometry[] = [];

  private enabled = true;
  private disposed = false;

  constructor(
    scene: THREE.Scene,
    quality: QualityManager,
    sharedLights: SharedLightUniforms,
    fogColor: THREE.Color,
    fogDensity: number,
    useHalfFloat: boolean,
  ) {
    this.scene = scene;
    this.quality = quality;

    const settings = this.quality.getSettings();
    const moonDir = new THREE.Vector3(-0.34, 0.4, -0.85).normalize();

    this.cloudTarget = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: useHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
      depthBuffer: false,
      stencilBuffer: false,
    });

    // Offscreen full-screen raymarch scene
    this.cloudScene = new THREE.Scene();
    this.cloudCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.raymarchGeometry = new THREE.PlaneGeometry(2, 2);
    this.raymarchMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uWindStrength: { value: 0.72 },
        uMoonDir: { value: moonDir },
        uInvProjection: { value: new THREE.Matrix4() },
        uCameraWorldMatrix: { value: new THREE.Matrix4() },
        uSteps: { value: settings.cloudSteps },
        uLightPos: { value: sharedLights.uLightPos },
        uLightColor: { value: sharedLights.uLightColor },
        uLightIntensity: { value: sharedLights.uLightIntensity },
        uLightRadius: { value: sharedLights.uLightRadius },
        uLightCount: { value: 0 },
      },
      vertexShader: CLOUD_RAYMARCH_VERTEX_SHADER,
      fragmentShader: CLOUD_RAYMARCH_FRAGMENT_SHADER,
      depthTest: false,
      depthWrite: false,
    });
    const raymarchQuad = new THREE.Mesh(this.raymarchGeometry, this.raymarchMaterial);
    raymarchQuad.frustumCulled = false;
    this.cloudScene.add(raymarchQuad);

    // Main-scene bilinear upscaled cloud composite quad (passes depth test behind terrain/trees)
    this.compositeGeometry = new THREE.PlaneGeometry(2, 2);
    this.compositeMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uCloudTex: { value: this.cloudTarget.texture },
      },
      vertexShader: CLOUD_COMPOSITE_VERTEX_SHADER,
      fragmentShader: CLOUD_COMPOSITE_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.NormalBlending,
      depthTest: true,
      depthWrite: false,
    });
    this.compositeMesh = new THREE.Mesh(this.compositeGeometry, this.compositeMaterial);
    this.compositeMesh.name = 'volumetric-cloud-composite';
    this.compositeMesh.frustumCulled = false;
    this.compositeMesh.renderOrder = -90;
    this.scene.add(this.compositeMesh);

    // Layered valley mist sheets sitting between foreground ridge and distant mountain silhouettes
    this.mistGroup = new THREE.Group();
    this.mistGroup.name = 'valley-mist-group';
    const layers: ReadonlyArray<{ z: number; y: number; w: number; h: number; opacity: number; seed: number }> = [
      { z: -24, y: -1.6, w: 96, h: 15, opacity: 0.24, seed: 1.7 },
      { z: -46, y: -2.4, w: 148, h: 20, opacity: 0.28, seed: 4.3 },
      { z: -74, y: -1.2, w: 208, h: 26, opacity: 0.22, seed: 8.1 },
    ];

    for (const layer of layers) {
      const geo = new THREE.PlaneGeometry(layer.w, layer.h);
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uWindStrength: { value: 0.72 },
          uOpacity: { value: layer.opacity },
          uSeed: { value: layer.seed },
          uFogColor: { value: fogColor.clone() },
          uFogDensity: { value: fogDensity },
          uLightPos: { value: sharedLights.uLightPos },
          uLightColor: { value: sharedLights.uLightColor },
          uLightIntensity: { value: sharedLights.uLightIntensity },
          uLightRadius: { value: sharedLights.uLightRadius },
          uLightCount: { value: 0 },
        },
        vertexShader: VALLEY_MIST_VERTEX_SHADER,
        fragmentShader: VALLEY_MIST_FRAGMENT_SHADER,
        transparent: true,
        depthTest: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, layer.y, layer.z);
      mesh.renderOrder = -50;
      this.mistGroup.add(mesh);

      this.mistGeometries.push(geo);
      this.mistMaterials.push(mat);
    }

    this.scene.add(this.mistGroup);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    this.compositeMesh.visible = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  resize(width: number, height: number, dpr: number): void {
    if (this.disposed) return;
    const settings = this.quality.getSettings();
    const rawW = Math.max(1, Math.round(width * dpr * settings.cloudScale));
    const rawH = Math.max(1, Math.round(height * dpr * settings.cloudScale));

    const capScale = rawW > MAX_CLOUD_TARGET_WIDTH ? MAX_CLOUD_TARGET_WIDTH / rawW : 1;
    const targetW = Math.max(1, Math.round(rawW * capScale));
    const targetH = Math.max(1, Math.round(rawH * capScale));

    this.cloudTarget.setSize(targetW, targetH);
    this.raymarchMaterial.uniforms.uSteps.value = settings.cloudSteps;
  }

  update(elapsedSec: number, sharedLights: SharedLightUniforms, windStrength: number): void {
    if (this.disposed) return;

    this.raymarchMaterial.uniforms.uTime.value = elapsedSec;
    this.raymarchMaterial.uniforms.uWindStrength.value = windStrength;
    this.raymarchMaterial.uniforms.uLightCount.value = sharedLights.uLightCount;

    for (const mat of this.mistMaterials) {
      mat.uniforms.uTime.value = elapsedSec;
      mat.uniforms.uWindStrength.value = windStrength;
      mat.uniforms.uLightCount.value = sharedLights.uLightCount;
    }
  }

  renderOffscreen(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera): void {
    if (this.disposed || !this.enabled) return;

    camera.updateMatrixWorld();
    (this.raymarchMaterial.uniforms.uInvProjection.value as THREE.Matrix4).copy(
      camera.projectionMatrixInverse,
    );
    (this.raymarchMaterial.uniforms.uCameraWorldMatrix.value as THREE.Matrix4).copy(
      camera.matrixWorld,
    );

    const prevTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;

    renderer.setRenderTarget(this.cloudTarget);
    renderer.autoClear = true;
    renderer.clearColor();
    renderer.render(this.cloudScene, this.cloudCamera);

    renderer.setRenderTarget(prevTarget);
    renderer.autoClear = prevAutoClear;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.scene.remove(this.compositeMesh);
    this.scene.remove(this.mistGroup);

    this.cloudTarget.dispose();
    this.raymarchGeometry.dispose();
    this.raymarchMaterial.dispose();
    this.compositeGeometry.dispose();
    this.compositeMaterial.dispose();

    for (const geo of this.mistGeometries) geo.dispose();
    this.mistGeometries.length = 0;

    for (const mat of this.mistMaterials) mat.dispose();
    this.mistMaterials.length = 0;
  }
}
