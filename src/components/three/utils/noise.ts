/** Deterministic PRNG (Mulberry32) for repeatable procedural space assets. */
export function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 2D hash returning [0, 1). */
export function hash2D(x: number, y: number, seed = 1337): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  h = (h ^ (h >>> 13)) >>> 0;
  h = Math.imul(h, 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth 2D value noise with horizontal wrapping so spherical textures remain seamless. */
export function valueNoiseSeamless2D(
  x: number,
  y: number,
  periodX: number,
  seed = 1337,
): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;

  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);

  const wrapX = (val: number) => ((val % periodX) + periodX) % periodX;

  const aa = hash2D(wrapX(xi), yi, seed);
  const ba = hash2D(wrapX(xi + 1), yi, seed);
  const ab = hash2D(wrapX(xi), yi + 1, seed);
  const bb = hash2D(wrapX(xi + 1), yi + 1, seed);

  const x1 = aa + u * (ba - aa);
  const x2 = ab + u * (bb - ab);
  return x1 + v * (x2 - x1);
}

/** Seamless multi-octave fractal Brownian motion (fBm). */
export function fbmSeamless(
  u: number,
  v: number,
  baseFreqX = 6,
  baseFreqY = 3,
  octaves = 4,
  seed = 42,
): number {
  let total = 0;
  let amplitude = 0.5;
  let norm = 0;
  let fx = baseFreqX;
  let fy = baseFreqY;

  for (let i = 0; i < octaves; i++) {
    total += valueNoiseSeamless2D(u * fx, v * fy, fx, seed + i * 97) * amplitude;
    norm += amplitude;
    amplitude *= 0.5;
    fx *= 2;
    fy *= 2;
  }
  return total / norm;
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function lerpColor(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number,
): [number, number, number] {
  const k = Math.min(1, Math.max(0, t));
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * k),
    Math.round(c1[1] + (c2[1] - c1[1]) * k),
    Math.round(c1[2] + (c2[2] - c1[2]) * k),
  ];
}
