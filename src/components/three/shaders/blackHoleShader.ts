export const accretionVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const accretionFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uPrimaryColor;
  uniform vec3 uSecondaryColor;
  uniform vec3 uAccentColor;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 centered = vUv * 2.0 - 1.0;
    float r = length(centered);
    float angle = atan(centered.y, centered.x);

    // Ring profile with sharp inner photon edge and soft outer fade
    float innerEdge = smoothstep(0.32, 0.41, r);
    float outerEdge = 1.0 - smoothstep(0.62, 1.0, r);
    float mask = innerEdge * outerEdge;

    float swirl = noise(vec2(angle * 4.0 + uTime * 0.65 + 4.5 / max(r, 0.25), r * 14.0));
    float swirl2 = noise(vec2(angle * 9.0 - uTime * 1.1 + 3.0 / max(r, 0.25), r * 26.0));
    float streaks = 0.55 + 0.45 * (swirl * 0.65 + swirl2 * 0.35);

    // Relativistic Doppler beaming approximation (brighter approaching side)
    float doppler = 0.72 + 0.42 * cos(angle + 0.7);
    float photonRing = smoothstep(0.34, 0.39, r) * (1.0 - smoothstep(0.39, 0.46, r));

    vec3 col = mix(uSecondaryColor, uPrimaryColor, streaks);
    col = mix(col, uAccentColor, photonRing * 0.9 + pow(max(streaks, 0.0), 3.0) * 0.35);
    col *= doppler;

    float alpha = clamp(mask * streaks * 0.92 + photonRing * 0.65, 0.0, 1.0);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;
