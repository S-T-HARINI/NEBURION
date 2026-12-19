export const nebulaVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const nebulaFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uPrimaryColor;
  uniform vec3 uSecondaryColor;
  uniform vec3 uAccentColor;
  uniform float uOpacity;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 c = vUv * 2.0 - 1.0;
    float r = length(c);
    float falloff = smoothstep(1.0, 0.15, r);
    float n1 = fbm(c * 2.4 + vec2(uTime * 0.015, -uTime * 0.01));
    float n2 = fbm(c * 3.8 - vec2(n1 * 1.1, uTime * 0.012));

    vec3 col = mix(uPrimaryColor, uSecondaryColor, smoothstep(0.25, 0.78, n1));
    col = mix(col, uAccentColor, smoothstep(0.58, 0.92, n2) * 0.65);

    float alpha = falloff * smoothstep(0.24, 0.85, n1 * 0.65 + n2 * 0.45) * uOpacity;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;
