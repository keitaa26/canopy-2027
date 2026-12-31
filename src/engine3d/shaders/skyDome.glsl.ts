import { MAX_LIGHT_SOURCES } from '../SceneManager';
import { GLSL_NOISE_HELPERS } from './noise.glsl';

export const SKY_DOME_VERTEX_SHADER = /* glsl */ `
varying vec3 vDir;

void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const SKY_DOME_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform vec3 uMoonDir;
uniform vec3 uMoonSunDir;
uniform vec3 uLightPos[${MAX_LIGHT_SOURCES}];
uniform vec3 uLightColor[${MAX_LIGHT_SOURCES}];
uniform float uLightIntensity[${MAX_LIGHT_SOURCES}];
uniform float uLightRadius[${MAX_LIGHT_SOURCES}];
uniform int uLightCount;

varying vec3 vDir;

${GLSL_NOISE_HELPERS}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float hClamped = clamp(h, 0.0, 1.0);

  // Rayleigh + Mie night sky gradient (deep sapphire zenith to misty indigo-warm horizon)
  vec3 zenithColor = vec3(0.004, 0.010, 0.032);
  vec3 midSkyColor = vec3(0.010, 0.025, 0.068);
  vec3 horizonCool = vec3(0.032, 0.056, 0.112);
  vec3 horizonWarm = vec3(0.055, 0.036, 0.028);

  float midMix = smoothstep(0.0, 0.45, hClamped);
  float zenithMix = smoothstep(0.28, 0.92, hClamped);
  vec3 sky = mix(horizonCool, midSkyColor, midMix);
  sky = mix(sky, zenithColor, zenithMix);

  float horizonFactor = pow(1.0 - hClamped, 3.6);
  float bandWarm = pow(1.0 - clamp(abs(h) * 4.5, 0.0, 1.0), 2.5);
  sky += horizonCool * horizonFactor * 0.45;
  sky += horizonWarm * bandWarm * 0.85;

  // Faint upper-latitude aurora ribbons
  if (h > 0.12) {
    vec2 aUv = vec2(dir.x / max(dir.y + 0.35, 0.25) * 1.45, dir.z / max(dir.y + 0.35, 0.25) * 0.65);
    float drift = uTime * 0.035;
    float curtain = fbm2D(aUv * vec2(1.9, 1.2) + vec2(drift, -drift * 0.4));
    float ribbon = fbm2D(aUv * vec2(3.6, 0.8) - vec2(drift * 0.7, drift * 0.35) + curtain * 1.3);
    float band = smoothstep(0.46, 0.78, ribbon) * smoothstep(0.15, 0.34, h) * smoothstep(0.88, 0.38, h);
    vec3 auroraTeal = vec3(0.014, 0.095, 0.082);
    vec3 auroraViolet = vec3(0.038, 0.030, 0.110);
    vec3 auroraCol = mix(auroraTeal, auroraViolet, smoothstep(0.35, 0.78, curtain));
    sky += auroraCol * band * 0.38;
  }

  // Softly darken below horizon
  if (h < 0.0) {
    float groundDark = smoothstep(0.0, -0.30, h);
    sky = mix(sky, vec3(0.004, 0.007, 0.016), groundDark);
  }

  // Moon Mie halo + crisp procedural crescent disc
  vec3 moonDir = normalize(uMoonDir);
  float moonCos = dot(dir, moonDir);
  float moonAboveHorizon = smoothstep(-0.02, 0.08, moonDir.y);

  float haloTight = hgPhase(moonCos, 0.78);
  float haloBroad = hgPhase(moonCos, 0.32);
  vec3 moonGlowColor = vec3(0.58, 0.68, 0.86);
  sky += moonGlowColor * (haloTight * 0.038 + haloBroad * 0.042) * moonAboveHorizon;

  float moonRadius = 0.031;
  float angDist = acos(clamp(moonCos, -1.0, 1.0));
  if (angDist < moonRadius * 1.15) {
    vec3 worldUp = vec3(0.0, 1.0, 0.0);
    vec3 moonRight = normalize(cross(worldUp, moonDir));
    vec3 moonUp = normalize(cross(moonDir, moonRight));

    float localX = dot(dir, moonRight) / moonRadius;
    float localY = dot(dir, moonUp) / moonRadius;
    float r2 = localX * localX + localY * localY;
    float discMask = 1.0 - smoothstep(0.95, 1.015, sqrt(max(r2, 0.0)));

    if (discMask > 0.001) {
      float localZ = sqrt(max(1.0 - r2, 0.0));
      vec3 moonN = normalize(moonRight * localX + moonUp * localY - moonDir * localZ);
      float sunDiff = max(dot(moonN, normalize(uMoonSunDir)), 0.0);
      float lit = smoothstep(0.02, 0.24, sunDiff);

      // Subtle lunar maria & crater shading
      float maria = fbm2D(vec2(localX, localY) * 3.1 + vec2(4.2, 1.7));
      float craters = valueNoise2D(vec2(localX, localY) * 11.5);
      float albedo = mix(0.68, 1.0, maria * 0.75 + craters * 0.25);

      vec3 litColor = vec3(0.98, 0.96, 0.91) * albedo * (0.65 + 0.55 * sunDiff);
      vec3 earthshine = vec3(0.035, 0.048, 0.080) * albedo;
      vec3 moonFinal = mix(earthshine, litColor, lit);
      sky = mix(sky, moonFinal, discMask * moonAboveHorizon);
    }
  }

  // Dynamic atmospheric firework sky bounce
  vec3 bounce = vec3(0.0);
  float airmass = 0.72 + horizonFactor * 0.55;
  for (int i = 0; i < ${MAX_LIGHT_SOURCES}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 lightDir = normalize(uLightPos[i] - cameraPosition);
    float cosAng = dot(dir, lightDir);
    float radiusScale = clamp(uLightRadius[i] / 28.0, 0.55, 2.2);
    float scatter = hgPhase(cosAng, 0.56) * 0.42 + hgPhase(cosAng, 0.14) * 0.25;
    bounce += uLightColor[i] * intensity * scatter * radiusScale * airmass;
  }
  // Soft shoulder compression prevents mega bursts from washing out the sky
  sky += bounce / (vec3(1.0) + bounce * 0.45);

  // Subtle dither against 8-bit banding
  sky += interleavedDither(gl_FragCoord.xy);

  gl_FragColor = vec4(max(sky, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const STARFIELD_VERTEX_SHADER = /* glsl */ `
attribute float aSize;
attribute vec3 aColor;
attribute float aPhase;
attribute float aHero;

uniform float uTime;
uniform float uPixelRatio;
uniform vec3 uMoonDir;

varying vec3 vColor;
varying float vAlpha;
varying float vHero;

void main() {
  vec3 dir = normalize(position);

  float twinkleSpeed = mix(1.15, 2.45, fract(aPhase * 7.13));
  float twinkle = 0.76 + 0.24 * sin(uTime * twinkleSpeed + aPhase * 6.2831853);
  float twinkleSize = mix(1.0, 0.88 + 0.18 * twinkle, aHero * 0.65 + 0.35);

  float horizonFade = smoothstep(0.01, 0.20, dir.y);
  float moonAng = acos(clamp(dot(dir, normalize(uMoonDir)), -1.0, 1.0));
  float moonMask = smoothstep(0.032, 0.048, moonAng);

  vColor = aColor;
  vAlpha = twinkle * horizonFade * moonMask;
  vHero = aHero;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(aSize * uPixelRatio * twinkleSize, 1.0, 26.0);
}
`;

export const STARFIELD_FRAGMENT_SHADER = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
varying float vHero;

void main() {
  if (vAlpha <= 0.004) discard;

  vec2 p = gl_PointCoord - vec2(0.5);
  float d = length(p);
  if (d > 0.5) discard;

  float core = exp(-d * d * 24.0);
  float halo = exp(-d * 6.5) * 0.32;
  float strength = core + halo;

  if (vHero > 0.5) {
    float spikeX = exp(-abs(p.x) * 22.0) * exp(-abs(p.y) * 3.2);
    float spikeY = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 3.2);
    strength += (spikeX + spikeY) * 0.62;
  }

  vec3 col = vColor * strength * (1.0 + vHero * 0.55);
  gl_FragColor = vec4(col, vAlpha * clamp(strength, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const SHOOTING_STAR_VERTEX_SHADER = /* glsl */ `
attribute float aProgress;
attribute float aSide;
attribute float aOpacity;

varying float vProgress;
varying float vSide;
varying float vOpacity;

void main() {
  vProgress = aProgress;
  vSide = aSide;
  vOpacity = aOpacity;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const SHOOTING_STAR_FRAGMENT_SHADER = /* glsl */ `
varying float vProgress;
varying float vSide;
varying float vOpacity;

void main() {
  if (vOpacity <= 0.004) discard;

  float across = exp(-abs(vSide) * 5.2);
  float tailFade = pow(clamp(vProgress, 0.0, 1.0), 2.2);
  float headBoost = smoothstep(0.84, 1.0, vProgress) * 1.15;
  float intensity = across * (tailFade + headBoost * 0.55) * vOpacity;

  vec3 tailColor = vec3(0.45, 0.68, 1.0);
  vec3 headColor = vec3(1.0, 0.96, 0.88);
  vec3 col = mix(tailColor, headColor, smoothstep(0.55, 1.0, vProgress)) * (intensity * 1.8);

  gl_FragColor = vec4(col, clamp(intensity, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
