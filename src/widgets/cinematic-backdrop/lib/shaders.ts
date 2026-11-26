export const VERTEX_SHADER = /* glsl */ `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

/**
 * A spectral light ring on black, in the spirit of Apple's "intelligence" glow: blue, violet,
 * pink and orange light that breathes, drifts toward the cursor, and dims as the page scrolls.
 */
export const FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform vec2 uResolution;
uniform vec2 uMouse;      // 0..1, smoothed on the CPU
uniform float uTime;
uniform float uScroll;    // 0..1 progress through the first screen
uniform float uIntensity;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.02 + 7.3;
    a *= 0.5;
  }
  return v;
}

// Blue -> violet -> pink -> orange -> blue.
vec3 spectrum(float t) {
  t = fract(t) * 4.0;
  vec3 blue = vec3(0.03, 0.58, 1.0);
  vec3 violet = vec3(0.79, 0.35, 0.87);
  vec3 pink = vec3(1.0, 0.18, 0.33);
  vec3 orange = vec3(1.0, 0.56, 0.02);
  if (t < 1.0) return mix(blue, violet, t);
  if (t < 2.0) return mix(violet, pink, t - 1.0);
  if (t < 3.0) return mix(pink, orange, t - 2.0);
  return mix(orange, blue, t - 3.0);
}

void main() {
  vec2 res = uResolution.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * res) / res.y;
  vec2 m = (uMouse - 0.5) * vec2(res.x / res.y, 1.0);
  float t = uTime;

  // Orb sits behind the name, leans toward the cursor and rises away as you scroll.
  vec2 c = mix(vec2(0.0, 0.04), m, 0.18) + vec2(0.0, uScroll * 0.35);
  vec2 q = p - c;
  float d = length(q);
  float angle = atan(q.y, q.x);

  // Sample noise on the unit circle so there is no seam where atan wraps around.
  vec2 dir = q / max(d, 1e-4);
  float n = fbm(dir * 1.3 + vec2(t * 0.12, -t * 0.09) + d * 1.5);
  float radius = 0.4 + 0.02 * sin(t * 0.6) + 0.06 * (n - 0.5);
  float ring = exp(-pow((d - radius) * 16.0, 2.0));
  float halo = exp(-pow((d - radius) * 4.5, 2.0));

  float hue = angle / 6.28318 + t * 0.035;
  vec3 col = spectrum(hue) * (ring * 0.5 + halo * 0.1 * (0.6 + n));
  // Keep the middle, where the text sits, close to black.
  col *= smoothstep(0.12, radius * 0.95, d);

  // Low aurora along the floor of the frame.
  float floorGlow = exp(-pow((p.y + 0.62 + 0.05 * fbm(vec2(p.x * 2.0, t * 0.1))) * 4.0, 2.0));
  col += spectrum(p.x * 0.25 + t * 0.03 + 0.5) * floorGlow * 0.06;

  // Keep it cinematic: crush the edges to black.
  float vig = smoothstep(1.35, 0.2, length(p * vec2(0.8, 1.0)));
  col *= vig;
  float fadeOut = 1.0 - uScroll;
  col *= fadeOut * fadeOut;

  gl_FragColor = vec4(col * uIntensity, 1.0);
}
`;
