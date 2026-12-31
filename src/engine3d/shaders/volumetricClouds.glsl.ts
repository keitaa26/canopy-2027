import { MAX_LIGHT_SOURCES } from '../SceneManager';
import { GLSL_NOISE_HELPERS } from './noise.glsl';

export const CLOUD_RAYMARCH_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const CLOUD_RAYMARCH_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform float uWindStrength;
uniform vec3 uMoonDir;
uniform mat4 uInvProjection;
uniform mat4 uCameraWorldMatrix;
uniform int uSteps;
uniform vec3 uLightPos[${MAX_LIGHT_SOURCES}];
uniform vec3 uLightColor[${MAX_LIGHT_SOURCES}];
uniform float uLightIntensity[${MAX_LIGHT_SOURCES}];
uniform float uLightRadius[${MAX_LIGHT_SOURCES}];
uniform int uLightCount;

varying vec2 vUv;

${GLSL_NOISE_HELPERS}

// Fast 2x2x2 cellular Worley billow noise for puffy cloud edges
float worleyBillow3D(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  float minDist = 1.0;

  for (int z = 0; z <= 1; z++) {
    for (int y = 0; y <= 1; y++) {
      for (int x = 0; x <= 1; x++) {
        vec3 neighbor = vec3(float(x), float(y), float(z));
        float h = hash13(i + neighbor);
        vec3 jitter = vec3(h, fract(h * 17.31), fract(h * 43.17));
        vec3 diff = neighbor + jitter * 0.78 - f;
        minDist = min(minDist, dot(diff, diff));
      }
    }
  }
  return clamp(1.0 - sqrt(minDist), 0.0, 1.0);
}

const float CLOUD_BOTTOM = 78.0;
const float CLOUD_TOP = 128.0;
const float MAX_RAY_DIST = 520.0;

float sampleCloudDensity(vec3 pos) {
  float heightFrac = clamp((pos.y - CLOUD_BOTTOM) / (CLOUD_TOP - CLOUD_BOTTOM), 0.0, 1.0);
  // Soft rounded anvil / cumulus vertical envelope
  float verticalProfile = smoothstep(0.0, 0.22, heightFrac) * smoothstep(1.0, 0.42, heightFrac);
  if (verticalProfile <= 0.001) return 0.0;

  vec3 windDrift = vec3(uTime * 2.15 * (0.65 + 0.35 * uWindStrength), 0.0, uTime * 0.72);
  vec3 p = (pos + windDrift) * vec3(0.0115, 0.022, 0.0115);

  // Subtle slow billow evolution
  vec3 evolve = vec3(0.0, uTime * 0.018, -uTime * 0.012);
  float baseShape = fbm3D(p + evolve);
  float billow = worleyBillow3D(p * 2.15 - evolve * 1.6);

  float combined = mix(baseShape, baseShape * 0.55 + billow * 0.45, 0.58);
  float coverage = 0.47;
  float density = smoothstep(coverage, coverage + 0.34, combined) * verticalProfile;
  return density;
}

void main() {
  // Reconstruct 3D world ray direction from clip coordinates
  vec4 clipPos = vec4(vUv * 2.0 - 1.0, -1.0, 1.0);
  vec4 viewPos = uInvProjection * clipPos;
  viewPos = vec4(viewPos.xy, -1.0, 0.0);
  vec3 rayDir = normalize((uCameraWorldMatrix * viewPos).xyz);
  vec3 rayOrigin = (uCameraWorldMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;

  if (rayDir.y <= 0.015) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float tMin = max((CLOUD_BOTTOM - rayOrigin.y) / rayDir.y, 0.0);
  float tMax = (CLOUD_TOP - rayOrigin.y) / rayDir.y;
  if (tMin >= MAX_RAY_DIST || tMax <= tMin) {
    gl_FragColor = vec4(0.0);
    return;
  }
  tMax = min(tMax, MAX_RAY_DIST);

  float segLen = tMax - tMin;
  float stepCountF = float(max(uSteps, 1));
  float stepSize = segLen / stepCountF;
  float jitter = interleavedDither(gl_FragCoord.xy) * 255.0 + 0.5;
  float t = tMin + stepSize * jitter;

  vec3 moonDir = normalize(uMoonDir);
  float moonCos = dot(rayDir, moonDir);
  float moonSilver = hgPhase(moonCos, 0.65) * 1.65 + 0.16;

  vec3 accumLight = vec3(0.0);
  float transmittance = 1.0;

  for (int i = 0; i < 24; i++) {
    if (i >= uSteps) break;
    if (transmittance < 0.02) break;

    vec3 p = rayOrigin + rayDir * t;
    float dens = sampleCloudDensity(p);

    if (dens > 0.002) {
      float heightFrac = clamp((p.y - CLOUD_BOTTOM) / (CLOUD_TOP - CLOUD_BOTTOM), 0.0, 1.0);

      // 1-tap shadow sample toward the moon for soft cloud depth
      float shadowDens = sampleCloudDensity(p + moonDir * 14.0);
      float moonTrans = exp(-shadowDens * 2.1);

      // Nocturnal vertical ambient gradient (dark indigo underside to cool slate top)
      vec3 ambientBottom = vec3(0.014, 0.024, 0.052);
      vec3 ambientTop = vec3(0.045, 0.068, 0.125);
      vec3 sampleLight = mix(ambientBottom, ambientTop, heightFrac);

      // Henyey-Greenstein moonlight silver lining
      sampleLight += vec3(0.28, 0.36, 0.54) * moonSilver * moonTrans * (0.35 + 0.65 * heightFrac);

      // Dynamic firework underside illumination
      float undersideWeight = 1.0 - heightFrac * 0.72;
      vec3 fwBounce = vec3(0.0);
      for (int j = 0; j < ${MAX_LIGHT_SOURCES}; j++) {
        if (j >= uLightCount) break;
        float intensity = uLightIntensity[j];
        if (intensity <= 0.001) continue;

        vec3 toLight = uLightPos[j] - p;
        float dist = length(toLight);
        float radius = max(uLightRadius[j] * 2.8, 42.0);
        float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.9));
        // Slight directional bias when explosion sits below the cloud sample
        float belowBias = smoothstep(0.6, -0.35, -toLight.y / max(dist, 0.001));
        fwBounce += uLightColor[j] * intensity * atten * (0.45 + 0.75 * belowBias);
      }
      sampleLight += fwBounce * undersideWeight * 1.45;

      float stepExt = dens * stepSize * 0.036;
      float stepTrans = exp(-stepExt);
      float scatterAmount = 1.0 - stepTrans;

      accumLight += transmittance * sampleLight * scatterAmount;
      transmittance *= stepTrans;
    }

    t += stepSize;
  }

  // Smooth distance haze fade near the distant horizon
  float horizonFade = smoothstep(0.015, 0.16, rayDir.y) * smoothstep(MAX_RAY_DIST, MAX_RAY_DIST * 0.42, tMin);
  float alpha = clamp((1.0 - transmittance) * horizonFade, 0.0, 0.92);
  vec3 finalRgb = accumLight * horizonFade;

  // Straight-alpha linear HDR output for GPU bilinear upscaling
  vec3 straightRgb = alpha > 0.002 ? finalRgb / max(alpha, 0.002) : vec3(0.0);
  gl_FragColor = vec4(max(straightRgb, vec3(0.0)), alpha);
}
`;

export const CLOUD_COMPOSITE_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  // Sit at far sky depth so terrain, valley ridges, grass & trees occlude clouds cleanly
  gl_Position = vec4(position.xy, 0.9999, 1.0);
}
`;

export const CLOUD_COMPOSITE_FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uCloudTex;
varying vec2 vUv;

void main() {
  vec4 cloud = texture2D(uCloudTex, vUv);
  if (cloud.a <= 0.002) discard;

  gl_FragColor = vec4(max(cloud.rgb, vec3(0.0)), clamp(cloud.a, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const VALLEY_MIST_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

void main() {
  vUv = uv;
  vec4 worldPos4 = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos4.xyz;
  vec4 mvPos = viewMatrix * worldPos4;
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`;

export const VALLEY_MIST_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform float uWindStrength;
uniform float uOpacity;
uniform float uSeed;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${MAX_LIGHT_SOURCES}];
uniform vec3 uLightColor[${MAX_LIGHT_SOURCES}];
uniform float uLightIntensity[${MAX_LIGHT_SOURCES}];
uniform float uLightRadius[${MAX_LIGHT_SOURCES}];
uniform int uLightCount;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

${GLSL_NOISE_HELPERS}

void main() {
  // Soft radial/vertical fade so mist sheet edges are never visible
  float edgeX = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x);
  float edgeY = smoothstep(0.0, 0.34, vUv.y) * smoothstep(1.0, 0.56, vUv.y);
  float mask = edgeX * edgeY;
  if (mask <= 0.002) discard;

  float drift = uTime * (0.018 + 0.012 * uWindStrength);
  vec2 nUv = vec2(vUv.x * 4.5 + drift + uSeed, vUv.y * 2.2 - drift * 0.25 + uSeed * 0.7);
  float wisps = fbm2D(nUv);
  float billow = fbm2D(nUv * 1.9 + vec2(-drift * 0.6, uSeed * 1.3));
  float dens = smoothstep(0.28, 0.82, wisps * 0.62 + billow * 0.38);

  vec3 baseMist = vec3(0.042, 0.068, 0.125);
  vec3 fwGlow = vec3(0.0);

  for (int i = 0; i < ${MAX_LIGHT_SOURCES}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    float radius = max(uLightRadius[i] * 2.6, 36.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.75));
    fwGlow += uLightColor[i] * intensity * atten;
  }

  vec3 color = baseMist + fwGlow * 0.42;
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  color = mix(color, uFogColor, clamp(fogFactor * 0.65, 0.0, 1.0));

  float alpha = clamp(mask * dens * uOpacity, 0.0, 0.55);
  if (alpha <= 0.003) discard;

  gl_FragColor = vec4(max(color, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
