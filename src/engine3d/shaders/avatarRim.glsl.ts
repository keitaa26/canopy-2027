import { MAX_LIGHT_SOURCES } from '../SceneManager';

export const AVATAR_RIM_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

void main() {
  vUv = uv;

  // Cylindrical upright Y-billboard: faces camera horizontally while standing straight on the hill
  vec3 anchorWorld = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 toCamXZ = cameraPosition - anchorWorld;
  toCamXZ.y = 0.0;
  float lenXZ = length(toCamXZ);
  vec3 forward = lenXZ > 0.001 ? toCamXZ / lenXZ : vec3(0.0, 0.0, 1.0);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), forward));
  vec3 up = vec3(0.0, 1.0, 0.0);

  vec3 worldPos = anchorWorld + right * position.x + up * position.y;
  vWorldPos = worldPos;

  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`;

export const AVATAR_RIM_FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uAvatarMap;
uniform vec2 uTexelSize;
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

void main() {
  vec4 tex = texture2D(uAvatarMap, vUv);
  if (tex.a < 0.04) discard;

  // Keep skin tone, glossy eyes & espresso lineart bright and charming at night
  float baseAmbient = 0.80;
  float moonTop = smoothstep(0.25, 0.95, vUv.y) * 0.12;
  vec3 col = tex.rgb * (baseAmbient + moonTop);

  // 4-tap alpha gradient to derive silhouette edge normal around hair, cheeks & shoulders
  vec2 stepUv = uTexelSize * 2.5;
  float aL = texture2D(uAvatarMap, clamp(vUv + vec2(-stepUv.x, 0.0), 0.0, 1.0)).a;
  float aR = texture2D(uAvatarMap, clamp(vUv + vec2(stepUv.x, 0.0), 0.0, 1.0)).a;
  float aD = texture2D(uAvatarMap, clamp(vUv + vec2(0.0, -stepUv.y), 0.0, 1.0)).a;
  float aU = texture2D(uAvatarMap, clamp(vUv + vec2(0.0, stepUv.y), 0.0, 1.0)).a;

  vec2 grad = vec2(aL - aR, aD - aU); // points outward from opaque silhouette
  float edgeMask = smoothstep(0.06, 0.65, length(grad));
  vec2 edgeNormal = length(grad) > 0.001 ? normalize(grad) : vec2(0.0, 1.0);

  // Real-time 3D firework rim-light & gentle atmospheric bounce
  vec3 rimAccum = vec3(0.0);
  vec3 fillAccum = vec3(0.0);

  for (int i = 0; i < ${MAX_LIGHT_SOURCES}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    float radius = max(uLightRadius[i] * 2.4, 32.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.72));

    vec2 lightDir2D = normalize(vec2(toLight.x, max(toLight.y, -2.0)) + vec2(0.0001));
    float dirMatch = clamp(dot(edgeNormal, lightDir2D) * 0.5 + 0.5, 0.0, 1.0);

    rimAccum += uLightColor[i] * intensity * atten * (0.25 + 0.85 * dirMatch);
    fillAccum += uLightColor[i] * intensity * atten * 0.14;
  }

  // Clamp intensity below bloom threshold so faces & lineart remain razor-sharp
  vec3 fill = min(fillAccum, vec3(0.18));
  vec3 rim = min(rimAccum * edgeMask * 0.68, vec3(0.58));

  col = col + tex.rgb * fill + rim;
  col = min(col, mix(vec3(0.86), vec3(0.94), edgeMask));

  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor * 0.35, 0.0, 1.0));

  gl_FragColor = vec4(max(col, vec3(0.0)), tex.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
