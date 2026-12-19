export const sunVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const sunFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uPrimaryColor;
  uniform vec3 uSecondaryColor;
  uniform vec3 uAccentColor;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 p = vec3(vUv * 6.0, uTime * 0.12);
    float n1 = fbm(p + vec3(0.0, uTime * 0.08, 0.0));
    float n2 = fbm(p * 1.9 - vec3(uTime * 0.06, 0.0, n1));
    float granules = mix(n1, n2, 0.52);

    vec3 col = mix(uSecondaryColor, uPrimaryColor, smoothstep(0.22, 0.72, granules));
    col = mix(col, uAccentColor, smoothstep(0.68, 0.96, granules));

    vec3 viewDir = normalize(vViewPos);
    float ndotv = max(dot(normalize(vNormal), viewDir), 0.0);
    float limb = pow(ndotv, 0.48);
    float rim = pow(1.0 - ndotv, 2.6);

    col = col * (0.68 + 0.52 * limb) + uPrimaryColor * rim * 0.65;
    gl_FragColor = vec4(col, 1.0);
  }
`;
