import { MAX_LIGHT_SOURCES } from '../SceneManager';

export const MAX_AVATAR_FEET = 8;

export const GRASS_VERTEX_SHADER = /* glsl */ `
attribute vec3 aOffset;
attribute vec4 aBladeParams; // x: scaleY, y: scaleX, z: rotY, w: phase
attribute vec3 aTint;

uniform float uWindTime;
uniform float uWindStrength;
uniform vec4 uAvatarFeet[${MAX_AVATAR_FEET}]; // x, z, radius, active
uniform int uAvatarCount;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vTint;
varying float vTip;
varying float vFogDepth;

void main() {
  vUv = uv;
  vTint = aTint;
  vTip = uv.y;

  float scaleY = aBladeParams.x;
  float scaleX = aBladeParams.y;
  float rotY = aBladeParams.z;
  float phase = aBladeParams.w;

  // Local scaled & rotated blade vertex
  vec3 local = vec3(position.x * scaleX, position.y * scaleY, position.z * scaleY);
  float c = cos(rotY);
  float s = sin(rotY);
  local = vec3(local.x * c - local.z * s, local.y, local.x * s + local.z * c);

  // Natural curve droop along blade height
  float bend = uv.y * uv.y;
  vec2 leanDir = vec2(c, s);
  local.xz += leanDir * bend * 0.14 * scaleY;

  // Multi-layer traveling wind gusts + fine tip flutter
  float gustWave = sin(uWindTime * 1.15 + aOffset.x * 0.22 + aOffset.z * 0.14) * 0.5 + 0.5;
  float swayMain = sin(uWindTime * 1.9 + aOffset.x * 0.31 + aOffset.z * 0.24 + phase * 6.2831853);
  float swayFine = sin(uWindTime * 4.3 + phase * 19.7 + aOffset.x * 0.9) * 0.25;
  float windPush = (0.14 * gustWave + 0.12 * swayMain + 0.04 * swayFine) * uWindStrength * bend * scaleY;

  local.x += windPush * 1.15;
  local.z += windPush * 0.42;
  local.y -= abs(windPush) * 0.24;

  // Gently bend grass outward under avatar feet so shoes stay clear
  for (int i = 0; i < ${MAX_AVATAR_FEET}; i++) {
    if (i >= uAvatarCount) break;
    vec4 foot = uAvatarFeet[i];
    if (foot.w < 0.5) continue;
    vec2 toBlade = aOffset.xz - foot.xy;
    float dist = length(toBlade);
    if (dist < foot.z && dist > 0.001) {
      float flatten = (1.0 - dist / foot.z);
      flatten *= flatten;
      local.xz += (toBlade / dist) * flatten * 0.52 * uv.y;
      local.y *= mix(1.0, 0.28, flatten * uv.y);
    }
  }

  vec3 worldPos = aOffset + local;
  vWorldPos = worldPos;

  vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
  vFogDepth = -mvPosition.z;
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const GRASS_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uMoonDir;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${MAX_LIGHT_SOURCES}];
uniform vec3 uLightColor[${MAX_LIGHT_SOURCES}];
uniform float uLightIntensity[${MAX_LIGHT_SOURCES}];
uniform float uLightRadius[${MAX_LIGHT_SOURCES}];
uniform int uLightCount;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vTint;
varying float vTip;
varying float vFogDepth;

void main() {
  // Root-to-tip nocturnal grass color gradient
  vec3 rootColor = vec3(0.012, 0.025, 0.022);
  vec3 tipColor = vec3(0.055, 0.118, 0.068) * vTint;
  vec3 baseCol = mix(rootColor, tipColor, smoothstep(0.0, 0.95, vTip));

  // Soft moonlight ambient + grazing rim on upper tips
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 moonDir = normalize(uMoonDir);
  float moonBack = pow(max(dot(-viewDir, moonDir), 0.0), 2.5);
  float moonRim = mix(0.28, 1.0, vTip) * (0.45 + 0.55 * moonBack);
  vec3 color = baseCol * (0.55 + moonRim * 0.85);
  color += vec3(0.028, 0.046, 0.072) * moonRim * vTip * 0.7;

  // Dynamic firework bounce & backlit subsurface glow
  vec3 fwGlow = vec3(0.0);
  for (int i = 0; i < ${MAX_LIGHT_SOURCES}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    vec3 lightDir = toLight / max(dist, 0.001);
    float radius = max(uLightRadius[i] * 2.2, 24.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.55));
    float sss = pow(max(dot(-viewDir, lightDir), 0.0), 2.2) * 0.65 + 0.35;
    float tipCatch = mix(0.22, 1.0, vTip);
    fwGlow += uLightColor[i] * intensity * atten * sss * tipCatch * 0.85;
  }

  color += mix(baseCol * 1.4 + vec3(0.02), vec3(1.0), 0.16) * fwGlow;

  // Match Three.js FogExp2 seamlessly
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const LEAF_VERTEX_SHADER = /* glsl */ `
attribute vec3 aOffset;
attribute vec4 aOrient;   // x: yaw, y: pitch, z: roll, w: scale
attribute vec4 aLeafMeta; // x: swayFactor, y: phase, z: tintVar, w: edgeFactor

uniform float uWindTime;
uniform float uWindStrength;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vTintVar;
varying float vEdgeFactor;
varying float vFogDepth;

mat3 buildEulerMat(float yaw, float pitch, float roll) {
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
  vUv = uv;
  vTintVar = aLeafMeta.z;
  vEdgeFactor = aLeafMeta.w;

  float yaw = aOrient.x;
  float pitch = aOrient.y;
  float roll = aOrient.z;
  float scale = aOrient.w;
  float swayFactor = aLeafMeta.x;
  float phase = aLeafMeta.y;

  // Synchronized macro branch sway + fine leaf flutter
  float gustWave = sin(uWindTime * 1.15 + aOffset.x * 0.22 + aOffset.z * 0.14) * 0.5 + 0.5;
  float macroSway = sin(uWindTime * 1.55 + phase * 6.2831853 + aOffset.y * 0.18);
  float tipFlutter = sin(uWindTime * 4.6 + phase * 17.3 + position.x * 5.0) * 0.08;

  float flutterRot = (0.12 * macroSway + tipFlutter) * uWindStrength * swayFactor;
  mat3 rotMat = buildEulerMat(yaw + flutterRot * 0.55, pitch + flutterRot * 0.4, roll + flutterRot * 0.65);

  vec3 localPos = rotMat * (position * scale);
  vec3 rotatedNormal = normalize(rotMat * normal);

  float swayPush = (0.12 * gustWave + 0.14 * macroSway) * uWindStrength * swayFactor;
  localPos += aOffset + vec3(swayPush, swayPush * 0.18, swayPush * 0.35);

  vec4 worldPos4 = modelMatrix * vec4(localPos, 1.0);
  vWorldPos = worldPos4.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * rotatedNormal);

  vec4 mvPosition = viewMatrix * worldPos4;
  vFogDepth = -mvPosition.z;
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const LEAF_FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uLeafMap;
uniform vec3 uMoonDir;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${MAX_LIGHT_SOURCES}];
uniform vec3 uLightColor[${MAX_LIGHT_SOURCES}];
uniform float uLightIntensity[${MAX_LIGHT_SOURCES}];
uniform float uLightRadius[${MAX_LIGHT_SOURCES}];
uniform int uLightCount;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vTintVar;
varying float vEdgeFactor;
varying float vFogDepth;

void main() {
  vec4 tex = texture2D(uLeafMap, vUv);
  if (tex.a < 0.45) discard;

  vec3 normal = normalize(vWorldNormal);
  if (!gl_FrontFacing) normal = -normal;

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 moonDir = normalize(uMoonDir);

  // Dark nocturnal foliage tinted subtly per cluster
  vec3 deepLeaf = vec3(0.015, 0.036, 0.028);
  vec3 brightLeaf = vec3(0.038, 0.088, 0.056);
  vec3 foliageTint = mix(deepLeaf, brightLeaf, vTintVar);
  vec3 baseCol = foliageTint * (0.6 + 0.75 * tex.rgb);

  // Cool moonlight wrap-diffuse + faint rim highlight on canopy edge
  float moonDiff = clamp(dot(normal, moonDir) * 0.5 + 0.5, 0.0, 1.0);
  float moonBack = pow(clamp(dot(-viewDir, moonDir), 0.0, 1.0), 2.8);
  vec3 color = baseCol * (0.48 + moonDiff * 0.75);
  color += vec3(0.032, 0.056, 0.095) * moonBack * (0.28 + 0.72 * vEdgeFactor);

  // Backlit Subsurface Scattering (SSS) from dynamic firework bursts
  vec3 sssAccum = vec3(0.0);
  for (int i = 0; i < ${MAX_LIGHT_SOURCES}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    vec3 lightDir = toLight / max(dist, 0.001);
    float radius = max(uLightRadius[i] * 2.4, 28.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.65));

    float wrapDiff = clamp(dot(normal, lightDir) * 0.45 + 0.55, 0.0, 1.0);
    float backScatter = pow(clamp(dot(-viewDir, lightDir), 0.0, 1.0), 2.4);
    float rimBoost = 0.42 + 1.15 * vEdgeFactor;
    float scatter = (wrapDiff * 0.42 + backScatter * 1.15) * rimBoost;

    sssAccum += uLightColor[i] * intensity * atten * scatter;
  }

  vec3 sssTint = mix(baseCol * 2.2 + vec3(0.03, 0.05, 0.03), vec3(1.0), 0.34);
  color += sssTint * sssAccum * 0.95;

  // Match Three.js FogExp2 seamlessly
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
