import { MAX_LIGHT_SOURCES } from '../SceneManager';
import { GLSL_NOISE_HELPERS } from './noise.glsl';

/**
 * 1. GPU Firework Particle System — analytical damped physics + velocity-stretched
 *    screen-space billboard trails + incandescent core + color shift + twinkle.
 */
export const FIREWORK_PARTICLE_VERTEX_SHADER = /* glsl */ `
attribute vec3 aOrigin;
attribute vec3 aVel;
attribute vec4 aTiming;      // x: spawnTime, y: life, z: drag, w: gravity
attribute vec3 aColorStart;
attribute vec3 aColorShift;
attribute vec3 aEmber;
attribute vec4 aStyle;       // x: size, y: trailScale, z: twinkleAmp, w: phase
attribute vec2 aExtra;       // x: holdColorFactor, y: flutterAmp

uniform float uTime;
uniform float uAspect;
uniform float uPixelRatio;

varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;
varying float vIsHead;
varying float vStretch;

void main() {
  float spawnTime = aTiming.x;
  float life = aTiming.y;
  float t = uTime - spawnTime;

  if (life <= 0.001 || t < 0.0 || t >= life) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    vQuad = vec2(0.0);
    vColor = vec3(0.0);
    vIsHead = 0.0;
    vStretch = 0.0;
    return;
  }

  float normAge = clamp(t / life, 0.0, 1.0);
  float drag = aTiming.z;
  float gravity = aTiming.w;
  float holdColor = aExtra.x;
  float flutterAmp = aExtra.y;

  // Analytical exponential-drag integral + gravity
  float expDrag = exp(-drag * t);
  float dragIntegral = drag > 0.001 ? (1.0 - expDrag) / drag : t;

  vec3 worldPos = aOrigin + aVel * dragIntegral + vec3(0.0, -0.5 * gravity * t * t, 0.0);
  vec3 velNow = aVel * expDrag + vec3(0.0, -gravity * t, 0.0);

  // Subtle organic breeze flutter for willow / waterfall trails
  if (flutterAmp > 0.001) {
    float p = aStyle.w * 6.2831853;
    float swayX = sin(t * 2.8 + p) * flutterAmp * normAge;
    float swayZ = cos(t * 2.3 + p * 1.7) * flutterAmp * 0.65 * normAge;
    worldPos.x += swayX;
    worldPos.z += swayZ;
    velNow.x += cos(t * 2.8 + p) * 2.8 * flutterAmp * normAge * 0.35;
  }

  float trailScale = aStyle.y;
  float dtTrail = clamp(trailScale * (0.045 + 0.065 * (1.0 - normAge * 0.55)), 0.0, 0.24);
  vec3 tailWorldPos = worldPos - velNow * dtTrail;

  vec4 clipHead = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
  vec4 clipTail = projectionMatrix * viewMatrix * vec4(tailWorldPos, 1.0);

  if (clipHead.w <= 0.05) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  // Compute screen-space velocity direction for stretched spark trails
  vec2 ndcHead = clipHead.xy / clipHead.w;
  vec2 ndcTail = clipTail.xy / max(clipTail.w, 0.05);
  vec2 deltaScreen = (ndcHead - ndcTail) * vec2(uAspect, 1.0);
  float screenLen = length(deltaScreen);

  // Perspective-scaled particle radius in NDC height units
  float baseRadius = (aStyle.x * mix(1.0, 0.42, normAge * (1.0 - holdColor * 0.55))) / max(clipHead.w, 1.0);
  baseRadius = clamp(baseRadius, 0.0022 * uPixelRatio * 0.6, 0.068);

  vec2 dir;
  float stretchLen;
  if (screenLen > 0.0005 && trailScale > 0.001) {
    dir = deltaScreen / screenLen;
    stretchLen = clamp(screenLen, baseRadius * 0.4, baseRadius * 14.0 + 0.095);
  } else {
    dir = vec2(0.0, 1.0);
    stretchLen = 0.0;
  }
  vec2 perp = vec2(-dir.y, dir.x);

  // position.x in [-0.5, 0.5] spans across spark width; position.y in [-0.5, 0.5] spans tail(-0.5) -> head(+0.5)
  float along = position.y;
  float across = position.x;

  // Offset backward along motion vector for the tail, keep head centered at worldPos
  vec2 offset = perp * (across * baseRadius * 2.0)
              + dir * (along * (baseRadius * 2.0 + stretchLen) - stretchLen * 0.5);
  offset.x /= max(uAspect, 0.01);

  vec4 finalClip = clipHead;
  finalClip.xy += offset * clipHead.w;
  gl_Position = finalClip;

  vQuad = position.xy * 2.0; // [-1, 1]
  vStretch = clamp(stretchLen / max(baseRadius * 6.0, 0.001), 0.0, 1.0);
  vIsHead = smoothstep(-0.2, 0.65, vQuad.y);

  // Vivid color shift: Start -> Shift -> Ember
  float shiftT = smoothstep(0.18, 0.66, normAge);
  float emberT = smoothstep(0.62, 0.98, normAge) * (1.0 - holdColor * 0.85);
  vec3 col = mix(aColorStart, aColorShift, shiftT);
  col = mix(col, aEmber, emberT);

  // Crisp twinkle strobe
  float twSpeed = 16.0 + fract(aStyle.w * 11.3) * 18.0;
  float twPhase = aStyle.w * 6.2831853 + t * twSpeed;
  float twinkle = 1.0 - aStyle.z * (0.5 + 0.5 * sin(twPhase)) * smoothstep(0.08, 0.45, normAge);

  // Crisp fade-in and organic fade-out (hold longer for text2027 / customText)
  float fadeIn = smoothstep(0.0, 0.035, normAge);
  float fadeOutStart = mix(0.45, 0.78, holdColor);
  float fadeOut = 1.0 - smoothstep(fadeOutStart, 1.0, normAge);
  float hotFlash = (1.0 - smoothstep(0.0, 0.14, normAge)) * (1.0 - holdColor * 0.4);

  // HDR intensity boost ready for ACES Filmic & Phase 7 selective bloom
  float hdrGain = mix(2.15, 1.55, normAge) + hotFlash * 1.45;
  vColor = mix(col, vec3(1.0, 0.98, 0.92), hotFlash * 0.55) * hdrGain;
  vAlpha = clamp(fadeIn * fadeOut * twinkle, 0.0, 1.0);
}
`;

export const FIREWORK_PARTICLE_FRAGMENT_SHADER = /* glsl */ `
varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;
varying float vIsHead;
varying float vStretch;

void main() {
  if (vAlpha <= 0.005) discard;

  float radialX = vQuad.x;
  float distDot = length(vQuad);

  // Smooth blend between glowing circular spark (dots/text) and velocity-stretched comet streak
  float dotShape = exp(-distDot * distDot * 4.8);
  float alongMask = smoothstep(-1.0, 0.65, vQuad.y) * smoothstep(1.05, 0.55, vQuad.y);
  float streakWidth = mix(0.55, 1.15, vIsHead);
  float streakShape = exp(-(radialX * radialX) / max(streakWidth * 0.18, 0.02)) * alongMask;

  float shape = mix(dotShape, streakShape, vStretch);
  float coreMask = exp(-pow(length(vec2(vQuad.x * 1.15, (vQuad.y - vStretch * 0.38) * 1.2)), 2.0) * 10.5);

  float intensity = shape * vAlpha;
  if (intensity <= 0.006) discard;

  vec3 col = vColor * intensity + vec3(1.0, 0.97, 0.90) * coreMask * vAlpha * 0.85;

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(intensity, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/**
 * 2. Corkscrew Rocket Flare — elongated velocity-aligned bright golden ascending flare
 */
export const ROCKET_VERTEX_SHADER = /* glsl */ `
attribute vec3 aPos;
attribute vec3 aVel;
attribute vec3 aColor;
attribute vec2 aParams; // x: radius, y: alpha

uniform float uAspect;

varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;

void main() {
  if (aParams.y <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  vec4 clipHead = projectionMatrix * viewMatrix * vec4(aPos, 1.0);
  vec4 clipTail = projectionMatrix * viewMatrix * vec4(aPos - aVel * 0.095, 1.0);
  if (clipHead.w <= 0.05) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  vec2 ndcHead = clipHead.xy / clipHead.w;
  vec2 ndcTail = clipTail.xy / max(clipTail.w, 0.05);
  vec2 d = (ndcHead - ndcTail) * vec2(uAspect, 1.0);
  float dLen = length(d);
  vec2 dir = dLen > 0.0005 ? d / dLen : vec2(0.0, 1.0);
  vec2 perp = vec2(-dir.y, dir.x);

  float radius = clamp(aParams.x / max(clipHead.w, 1.0), 0.008, 0.045);
  float stretch = clamp(dLen, radius * 2.2, 0.14);

  vec2 offset = perp * (position.x * radius * 2.2)
              + dir * (position.y * (radius * 2.0 + stretch) - stretch * 0.45);
  offset.x /= max(uAspect, 0.01);

  vec4 finalClip = clipHead;
  finalClip.xy += offset * clipHead.w;
  gl_Position = finalClip;

  vQuad = position.xy * 2.0;
  vColor = aColor;
  vAlpha = aParams.y;
}
`;

export const ROCKET_FRAGMENT_SHADER = /* glsl */ `
varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;

void main() {
  if (vAlpha <= 0.005) discard;
  float across = exp(-vQuad.x * vQuad.x * 6.5);
  float along = smoothstep(-1.0, 0.72, vQuad.y) * smoothstep(1.0, 0.55, vQuad.y);
  float head = exp(-pow(length(vec2(vQuad.x * 1.4, (vQuad.y - 0.42) * 1.8)), 2.0) * 6.0);

  vec3 col = (vColor * across * along * 2.2 + vec3(1.0, 0.96, 0.84) * head * 2.8) * vAlpha;
  float alpha = clamp((across * along * 0.9 + head) * vAlpha, 0.0, 1.0);
  gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/**
 * 3. Shockwave Ring & Hot Central Detonation Flash
 */
export const SHOCKWAVE_VERTEX_SHADER = /* glsl */ `
attribute vec3 aCenter;
attribute vec3 aColor;
attribute vec4 aParams; // x: radius, y: alpha, z: mode (0=ring, 1=flash), w: thickness

varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;
varying float vMode;
varying float vThickness;

void main() {
  if (aParams.y <= 0.004 || aParams.x <= 0.01) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 worldPos = aCenter + (right * position.x + up * position.y) * aParams.x * 2.0;

  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
  vQuad = position.xy * 2.0;
  vColor = aColor;
  vAlpha = aParams.y;
  vMode = aParams.z;
  vThickness = aParams.w;
}
`;

export const SHOCKWAVE_FRAGMENT_SHADER = /* glsl */ `
varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;
varying float vMode;
varying float vThickness;

void main() {
  if (vAlpha <= 0.004) discard;
  float r = length(vQuad);
  if (r > 1.0) discard;

  float shape;
  vec3 col;
  if (vMode > 0.5) {
    // Hot central detonation bloom flash
    shape = exp(-r * r * 5.2) * 0.9 + exp(-r * 2.8) * 0.35;
    col = mix(vColor, vec3(1.0, 0.98, 0.94), exp(-r * r * 9.0)) * shape * vAlpha * 2.4;
  } else {
    // Thin expanding atmospheric shockwave ring
    float ringDist = abs(r - 0.84) / max(vThickness, 0.02);
    shape = exp(-ringDist * ringDist * 3.8);
    col = mix(vColor, vec3(0.95, 0.97, 1.0), 0.35) * shape * vAlpha * 1.45;
  }

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(shape * vAlpha, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/**
 * 4. Dynamically-Lit Volumetric Smoke Puffs
 */
export const SMOKE_VERTEX_SHADER = /* glsl */ `
attribute vec3 aCenter;
attribute vec3 aBaseColor;
attribute vec4 aParams; // x: radius, y: alpha, z: rotation, w: seed

uniform float uFogDensity;

varying vec2 vQuad;
varying vec3 vWorldPos;
varying vec3 vBaseColor;
varying float vAlpha;
varying float vSeed;
varying float vFogDepth;

void main() {
  if (aParams.y <= 0.004 || aParams.x <= 0.05) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  float c = cos(aParams.z);
  float s = sin(aParams.z);
  vec2 rot = vec2(position.x * c - position.y * s, position.x * s + position.y * c);

  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 worldPos = aCenter + (right * rot.x + up * rot.y) * aParams.x * 2.0;

  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  gl_Position = projectionMatrix * mvPos;

  vQuad = position.xy * 2.0;
  vWorldPos = worldPos;
  vBaseColor = aBaseColor;
  vAlpha = aParams.y;
  vSeed = aParams.w;
  vFogDepth = -mvPos.z;
}
`;

export const SMOKE_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${MAX_LIGHT_SOURCES}];
uniform vec3 uLightColor[${MAX_LIGHT_SOURCES}];
uniform float uLightIntensity[${MAX_LIGHT_SOURCES}];
uniform float uLightRadius[${MAX_LIGHT_SOURCES}];
uniform int uLightCount;

varying vec2 vQuad;
varying vec3 vWorldPos;
varying vec3 vBaseColor;
varying float vAlpha;
varying float vSeed;
varying float vFogDepth;

${GLSL_NOISE_HELPERS}

void main() {
  if (vAlpha <= 0.004) discard;
  float r = length(vQuad);
  if (r > 1.0) discard;

  float radial = smoothstep(1.0, 0.18, r);
  float puffNoise = fbm2D(vQuad * 2.25 + vec2(vSeed * 13.7, vSeed * 7.3));
  float dens = radial * smoothstep(0.18, 0.85, puffNoise + (1.0 - r) * 0.42);
  if (dens <= 0.01) discard;

  vec3 col = vBaseColor * 0.14 + vec3(0.018, 0.028, 0.056);

  // Light smoke plumes dramatically from nearby subsequent firework bursts
  vec3 lightAccum = vec3(0.0);
  for (int i = 0; i < ${MAX_LIGHT_SOURCES}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    float radius = max(uLightRadius[i] * 1.9, 22.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.65));
    lightAccum += uLightColor[i] * intensity * atten;
  }
  col += lightAccum * 0.72;

  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor * 0.6, 0.0, 1.0));

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(dens * vAlpha, 0.0, 0.58));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
