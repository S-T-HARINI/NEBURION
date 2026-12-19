export const galaxyVertexShader = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uPixelRatio;

  void main() {
    vColor = aColor;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aSize * uPixelRatio * (180.0 / max(-mvPos.z, 1.0));
  }
`;

export const galaxyFragmentShader = /* glsl */ `
  varying vec3 vColor;

  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float glow = pow(max(0.0, 1.0 - d * 2.0), 2.4);
    if (glow < 0.02) discard;
    gl_FragColor = vec4(vColor, glow);
  }
`;
