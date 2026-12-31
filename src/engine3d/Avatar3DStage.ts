import * as THREE from 'three';
import { drawChibiAvatar } from '../avatar/AvatarRenderer';
import type { FloatingEmote, Participant } from '../types/nobar';
import { clamp, lerp } from '../utils/math';
import type { QualityManager } from './QualityManager';
import type { SharedLightUniforms } from './SceneManager';
import { getTerrainHeight } from './TerrainBuilder';
import { AVATAR_RIM_FRAGMENT_SHADER, AVATAR_RIM_VERTEX_SHADER } from './shaders/avatarRim.glsl';

interface AvatarEntry {
  id: string;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
  material: THREE.ShaderMaterial;
  mesh: THREE.Mesh;
  shadowMesh: THREE.Mesh;
  zOffset: number;
  profileKey: string;
  lastDrawTime: number;
  worldX: number;
  worldY: number;
  worldZ: number;
  nameEl: HTMLDivElement | null;
  speechEl: HTMLDivElement | null;
}

const PLANE_WIDTH = 2.35;
const PLANE_HEIGHT = 2.95;

function deterministicHash(id: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

function buildProfileKey(p: Participant): string {
  const pr = p.profile;
  return `${pr.nickname}|${pr.gender}|${pr.skinTone}|${pr.eyeColor ?? ''}|${pr.hairStyle}|${pr.hairColor}|${pr.outfitId}|${pr.accessoryId}|${p.facing}`;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size * 0.5, size * 0.5, 4, size * 0.5, size * 0.5, size * 0.48);
    g.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    g.addColorStop(0.55, 'rgba(0, 0, 0, 0.24)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export class Avatar3DStage {
  private readonly scene: THREE.Scene;
  private readonly group: THREE.Group;
  private readonly sharedLights: SharedLightUniforms;
  private readonly fogColor: THREE.Color;
  private readonly fogDensity: number;
  private readonly overlayEl: HTMLElement | null;

  private readonly canvasWidth: number;
  private readonly canvasHeight: number;
  private readonly avatarGeo: THREE.PlaneGeometry;
  private readonly shadowGeo: THREE.PlaneGeometry;
  private readonly shadowTexture: THREE.CanvasTexture;
  private readonly shadowMaterial: THREE.MeshBasicMaterial;

  private readonly entries = new Map<string, AvatarEntry>();
  private readonly emoteNodes = new Map<string, HTMLDivElement>();
  private readonly tmpProj = new THREE.Vector3();

  private disposed = false;

  constructor(
    scene: THREE.Scene,
    quality: QualityManager,
    sharedLights: SharedLightUniforms,
    fogColor: THREE.Color,
    fogDensity: number,
    overlayEl: HTMLElement | null,
  ) {
    this.scene = scene;
    this.sharedLights = sharedLights;
    this.fogColor = fogColor.clone();
    this.fogDensity = fogDensity;
    this.overlayEl = overlayEl;

    const isUltra = quality.getTier() === 'ultra';
    this.canvasWidth = isUltra ? 320 : 256;
    this.canvasHeight = isUltra ? 400 : 320;

    this.group = new THREE.Group();
    this.group.name = 'avatar-3d-stage';
    this.scene.add(this.group);

    // Shift geometry upward so mesh origin (y = 0) aligns exactly with Chibi shoes
    this.avatarGeo = new THREE.PlaneGeometry(PLANE_WIDTH, PLANE_HEIGHT);
    this.avatarGeo.translate(0, PLANE_HEIGHT * 0.45, 0);

    this.shadowGeo = new THREE.PlaneGeometry(1.5, 0.82);
    this.shadowGeo.rotateX(-Math.PI / 2);
    this.shadowTexture = createContactShadowTexture();
    this.shadowMaterial = new THREE.MeshBasicMaterial({
      map: this.shadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    });
  }

  static mapWorldXToPosX(worldX: number, isPortrait: boolean): number {
    const halfWalkX = isPortrait ? 3.8 : 8.8;
    return clamp(0.06 + ((worldX + halfWalkX) / (halfWalkX * 2)) * 0.88, 0.06, 0.94);
  }

  private createEntry(participant: Participant): AvatarEntry {
    const canvas = document.createElement('canvas');
    canvas.width = this.canvasWidth;
    canvas.height = this.canvasHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to create 2D context for 3D Chibi avatar texture');
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uAvatarMap: { value: texture },
        uTexelSize: { value: new THREE.Vector2(1 / this.canvasWidth, 1 / this.canvasHeight) },
        uFogColor: { value: this.fogColor.clone() },
        uFogDensity: { value: this.fogDensity },
        uLightPos: { value: this.sharedLights.uLightPos },
        uLightColor: { value: this.sharedLights.uLightColor },
        uLightIntensity: { value: this.sharedLights.uLightIntensity },
        uLightRadius: { value: this.sharedLights.uLightRadius },
        uLightCount: { value: 0 },
      },
      vertexShader: AVATAR_RIM_VERTEX_SHADER,
      fragmentShader: AVATAR_RIM_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(this.avatarGeo, material);
    mesh.renderOrder = 24;
    mesh.frustumCulled = false;

    const shadowMesh = new THREE.Mesh(this.shadowGeo, this.shadowMaterial);
    shadowMesh.renderOrder = 10;

    this.group.add(shadowMesh);
    this.group.add(mesh);

    let nameEl: HTMLDivElement | null = null;
    let speechEl: HTMLDivElement | null = null;
    if (this.overlayEl) {
      nameEl = document.createElement('div');
      nameEl.className = 'avatar3d-name';
      this.overlayEl.appendChild(nameEl);

      speechEl = document.createElement('div');
      speechEl.className = 'avatar3d-speech';
      speechEl.style.display = 'none';
      this.overlayEl.appendChild(speechEl);
    }

    return {
      id: participant.id,
      canvas,
      ctx,
      texture,
      material,
      mesh,
      shadowMesh,
      zOffset: (deterministicHash(participant.id) - 0.5) * 0.85,
      profileKey: '',
      lastDrawTime: -1,
      worldX: 0,
      worldY: 0,
      worldZ: 7.2,
      nameEl,
      speechEl,
    };
  }

  private removeEntry(entry: AvatarEntry): void {
    this.group.remove(entry.mesh);
    this.group.remove(entry.shadowMesh);
    entry.texture.dispose();
    entry.material.dispose();
    entry.nameEl?.remove();
    entry.speechEl?.remove();
  }

  update(
    elapsedSec: number,
    participants: readonly Participant[],
    localClientId: string,
    emotes: readonly FloatingEmote[],
    camera: THREE.PerspectiveCamera,
    viewportWidth: number,
    viewportHeight: number,
    sharedLights: SharedLightUniforms,
  ): Array<{ x: number; z: number; radius: number }> {
    if (this.disposed) return [];

    const nowMs = Date.now();
    const isPortrait = viewportHeight > viewportWidth;
    const halfWalkX = isPortrait ? 3.8 : 8.8;
    const activeIds = new Set<string>();
    const footPositions: Array<{ x: number; z: number; radius: number }> = [];

    for (const p of participants) {
      activeIds.add(p.id);
      let entry = this.entries.get(p.id);
      if (!entry) {
        entry = this.createEntry(p);
        this.entries.set(p.id, entry);
      }

      const normX = clamp((p.posX - 0.06) / 0.88, 0, 1);
      entry.worldX = lerp(-halfWalkX, halfWalkX, normX);
      entry.worldZ = 7.2 + entry.zOffset;
      entry.worldY = getTerrainHeight(entry.worldX, entry.worldZ) - 0.02;

      entry.mesh.position.set(entry.worldX, entry.worldY, entry.worldZ);
      entry.shadowMesh.position.set(entry.worldX, entry.worldY + 0.035, entry.worldZ);
      entry.material.uniforms.uLightCount.value = sharedLights.uLightCount;

      footPositions.push({ x: entry.worldX, z: entry.worldZ, radius: 0.92 });

      const isMoving = Math.abs(p.targetPosX - p.posX) > 0.004;
      const cheering = p.reactionType === 'cheer' && nowMs < p.reactionUntil;
      const waving = p.reactionType === 'wave' && nowMs < p.reactionUntil;

      const key = buildProfileKey(p);
      const minInterval = isMoving || cheering || waving ? 1 / 18 : 1 / 8;
      if (key !== entry.profileKey || elapsedSec - entry.lastDrawTime >= minInterval) {
        entry.profileKey = key;
        entry.lastDrawTime = elapsedSec;

        const w = this.canvasWidth;
        const h = this.canvasHeight;
        entry.ctx.clearRect(0, 0, w, h);
        // Scale 1/128 keeps full headroom for tall accessories (beanie pom-pom / high ponytail)
        drawChibiAvatar(
          entry.ctx,
          w * 0.5,
          h * 0.90,
          w / 128,
          p.profile,
          {
            isMoving,
            facing: p.facing,
            cheering,
            waving,
            lookUpAmount: sharedLights.uLightCount > 0 ? 0.6 : 0.25,
          },
          elapsedSec,
          undefined,
          0,
        );
        entry.texture.needsUpdate = true;
      }

      // Project crisp HTML nickname pill & speech bubble
      if (entry.nameEl) {
        const isLocal = p.id === localClientId;
        const displayName = isLocal ? `★ ${p.profile.nickname}` : p.profile.nickname;
        if (entry.nameEl.textContent !== displayName) {
          entry.nameEl.textContent = displayName;
        }
        entry.nameEl.classList.toggle('is-local', isLocal);

        this.tmpProj.set(entry.worldX, entry.worldY + PLANE_HEIGHT * 0.94, entry.worldZ);
        this.tmpProj.project(camera);

        if (this.tmpProj.z > 1) {
          entry.nameEl.style.display = 'none';
          if (entry.speechEl) entry.speechEl.style.display = 'none';
        } else {
          const sx = (this.tmpProj.x * 0.5 + 0.5) * viewportWidth;
          const sy = (-this.tmpProj.y * 0.5 + 0.5) * viewportHeight;
          entry.nameEl.style.display = 'block';
          entry.nameEl.style.transform = `translate(${sx.toFixed(1)}px, ${(sy - 4).toFixed(1)}px) translate(-50%, -100%)`;

          if (entry.speechEl) {
            if (p.speechText && nowMs < p.speechUntil) {
              if (entry.speechEl.textContent !== p.speechText) {
                entry.speechEl.textContent = p.speechText;
              }
              entry.speechEl.style.display = 'block';
              entry.speechEl.style.transform = `translate(${sx.toFixed(1)}px, ${(sy - 28).toFixed(1)}px) translate(-50%, -100%)`;
            } else {
              entry.speechEl.style.display = 'none';
            }
          }
        }
      }
    }

    // Cleanup departed participants (dispose CanvasTexture & shader material)
    for (const [id, entry] of this.entries) {
      if (!activeIds.has(id)) {
        this.removeEntry(entry);
        this.entries.delete(id);
      }
    }

    // Sync rising floating reaction emotes
    if (this.overlayEl) {
      const activeEmoteIds = new Set<string>();
      for (const em of emotes) {
        const owner = this.entries.get(em.participantId);
        if (!owner) continue;
        activeEmoteIds.add(em.id);

        let node = this.emoteNodes.get(em.id);
        if (!node) {
          node = document.createElement('div');
          node.className = 'avatar3d-emote';
          node.textContent = em.emoji;
          this.overlayEl.appendChild(node);
          this.emoteNodes.set(em.id, node);
        }

        const progress = clamp(em.age / Math.max(0.01, em.life), 0, 1);
        this.tmpProj.set(owner.worldX, owner.worldY + PLANE_HEIGHT * 0.96 + progress * 1.45, owner.worldZ);
        this.tmpProj.project(camera);

        if (this.tmpProj.z > 1) {
          node.style.display = 'none';
        } else {
          const sx = (this.tmpProj.x * 0.5 + 0.5) * viewportWidth + em.xOffset;
          const sy = (-this.tmpProj.y * 0.5 + 0.5) * viewportHeight - 16;
          node.style.display = 'block';
          node.style.opacity = String(1 - Math.pow(progress, 1.8));
          node.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -50%) scale(${(0.9 + Math.sin(progress * Math.PI) * 0.25).toFixed(2)})`;
        }
      }

      for (const [id, node] of this.emoteNodes) {
        if (!activeEmoteIds.has(id)) {
          node.remove();
          this.emoteNodes.delete(id);
        }
      }
    }

    return footPositions;
  }

  setVisible(visible: boolean): void {
    this.group.visible = visible;
    this.overlayEl?.classList.toggle('is-hidden', !visible);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    for (const entry of this.entries.values()) {
      this.removeEntry(entry);
    }
    this.entries.clear();

    for (const node of this.emoteNodes.values()) {
      node.remove();
    }
    this.emoteNodes.clear();

    this.scene.remove(this.group);
    this.avatarGeo.dispose();
    this.shadowGeo.dispose();
    this.shadowTexture.dispose();
    this.shadowMaterial.dispose();
  }
}
