'use client';

import * as THREE from 'three';
import type { SurfaceStyle } from '@/types/celestial';
import { createSeededRandom, fbmSeamless, hexToRgb, lerpColor } from './noise';

const textureCache = new Map<string, THREE.CanvasTexture>();

export function getPlanetTexture(
  style: SurfaceStyle,
  primaryHex: string,
  secondaryHex: string,
  accentHex: string,
  seed = 101,
): THREE.CanvasTexture {
  const key = `${style}-${primaryHex}-${secondaryHex}-${accentHex}-${seed}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const width = 512;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    return fallback;
  }

  const image = ctx.createImageData(width, height);
  const data = image.data;

  const c1 = hexToRgb(primaryHex);
  const c2 = hexToRgb(secondaryHex);
  const c3 = hexToRgb(accentHex);

  for (let y = 0; y < height; y++) {
    const v = y / height;
    const lat = Math.abs(v - 0.5) * 2; // 0 equator -> 1 poles
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const idx = (y * width + x) * 4;
      let rgb: [number, number, number] = c1;

      if (style === 'earth') {
        const n = fbmSeamless(u, v, 6, 3, 5, seed);
        if (lat > 0.86 - n * 0.08) {
          rgb = [232, 240, 248]; // Polar ice
        } else if (n < 0.49) {
          const depth = n / 0.49;
          rgb = lerpColor([10, 32, 82], [30, 100, 185], depth);
        } else if (n < 0.53) {
          rgb = lerpColor([46, 138, 128], [194, 178, 128], (n - 0.49) / 0.04);
        } else {
          const elev = (n - 0.53) / 0.47;
          rgb = lerpColor([38, 112, 68], [150, 134, 104], Math.min(1, elev * 1.4));
          if (elev > 0.68) rgb = lerpColor(rgb, [215, 220, 225], (elev - 0.68) / 0.32);
        }
      } else if (style === 'mars') {
        const n = fbmSeamless(u, v, 8, 4, 5, seed);
        rgb = lat > 0.9 - n * 0.06 ? [232, 222, 212] : lerpColor(c2, c1, n);
        if (n > 0.72) rgb = lerpColor(rgb, c3, (n - 0.72) * 2.1);
      } else if (style === 'jupiter' || style === 'saturn' || style === 'exoplanet-gas') {
        const turb = fbmSeamless(u, v, 8, 6, 4, seed) * 0.09;
        const band = 0.5 + 0.5 * Math.sin((v + turb) * Math.PI * (style === 'jupiter' ? 14 : 10));
        rgb = lerpColor(c2, c1, band);
        const fine = fbmSeamless(u, v, 14, 10, 3, seed + 17);
        rgb = lerpColor(rgb, c3, fine * 0.25);

        if (style === 'jupiter') {
          // Great Red Spot approximation around southern tropics
          const dx = (u - 0.32) * 10;
          const dy = (v - 0.63) * 22;
          const spot = dx * dx + dy * dy;
          if (spot < 1.0) {
            const blend = 1 - spot;
            rgb = lerpColor(rgb, [196, 82, 50], blend * 0.85);
          }
        }
      } else if (style === 'venus-cloud' || style === 'titan') {
        const turb = fbmSeamless(u, v, 6, 4, 4, seed);
        const swirl = 0.5 + 0.5 * Math.sin((v * 5 + turb * 1.4) * Math.PI);
        rgb = lerpColor(c2, c1, swirl * 0.85);
        rgb = lerpColor(rgb, c3, Math.max(0, turb - 0.5) * 0.6);
      } else if (style === 'uranus' || style === 'neptune') {
        const turb = fbmSeamless(u, v, 6, 4, 4, seed);
        const band = 0.5 + 0.5 * Math.sin((v * 6 + turb * 0.35) * Math.PI);
        rgb = lerpColor(c2, c1, 0.35 + band * 0.55);
        if (style === 'neptune' && turb > 0.72) {
          rgb = lerpColor(rgb, c3, (turb - 0.72) * 2.2);
        }
      } else if (style === 'ice-cracked') {
        const n = fbmSeamless(u, v, 8, 4, 5, seed);
        const ridge = Math.abs(fbmSeamless(u, v, 16, 8, 3, seed + 9) - 0.5) * 2;
        rgb = lerpColor(c3, c1, n * 0.7);
        if (ridge < 0.08) {
          rgb = lerpColor(c2, rgb, ridge / 0.08);
        }
      } else if (style === 'io') {
        const n = fbmSeamless(u, v, 8, 4, 4, seed);
        const spots = fbmSeamless(u, v, 14, 7, 3, seed + 23);
        rgb = lerpColor(c1, c3, n * 0.5);
        if (spots > 0.66) rgb = lerpColor(rgb, c2, (spots - 0.66) * 2.5);
      } else if (style === 'pluto') {
        const n = fbmSeamless(u, v, 6, 3, 5, seed);
        rgb = lerpColor(c2, c1, n);
        // Tombaugh-like bright nitrogen basin
        const hx = (u - 0.52) * 5.2;
        const hy = (v - 0.48) * 5.6;
        const d = hx * hx + hy * hy;
        if (d < 0.42) rgb = lerpColor(rgb, c3, (1 - d / 0.42) * 0.9);
      } else if (style === 'exoplanet-terrestrial') {
        const n = fbmSeamless(u, v, 6, 3, 5, seed);
        const dayBias = Math.max(0, Math.min(1, Math.cos((u - 0.5) * Math.PI * 2) * 0.5 + 0.5));
        rgb = n < 0.48 ? lerpColor(c1, c3, 0.25 + n * 0.5) : lerpColor(c2, c1, (n - 0.48) * 1.4);
        rgb = lerpColor(rgb, c3, dayBias * 0.14);
      } else {
        // rocky-cratered default
        const n = fbmSeamless(u, v, 10, 5, 5, seed);
        rgb = lerpColor(c2, c1, n);
        if (n > 0.72) rgb = lerpColor(rgb, c3, (n - 0.72) * 1.8);
      }

      data[idx] = rgb[0];
      data[idx + 1] = rgb[1];
      data[idx + 2] = rgb[2];
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);

  // Add subtle procedural impact craters for rocky/icy worlds
  if (style === 'rocky-cratered' || style === 'mars') {
    const rng = createSeededRandom(seed + 77);
    const craterCount = style === 'rocky-cratered' ? 65 : 24;
    for (let i = 0; i < craterCount; i++) {
      const cx = rng() * width;
      const cy = 20 + rng() * (height - 40);
      const r = 2 + rng() * 14;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(20, 18, 16, ${0.08 + rng() * 0.18})`;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(255, 250, 245, ${0.08 + rng() * 0.12})`;
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

export function getCloudTexture(seed = 202): THREE.CanvasTexture {
  const key = `clouds-${seed}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const width = 512;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const image = ctx.createImageData(width, height);
  for (let y = 0; y < height; y++) {
    const v = y / height;
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const n = fbmSeamless(u, v, 8, 4, 4, seed);
      const alpha = n > 0.52 ? Math.min(255, Math.round(((n - 0.52) / 0.36) * 200)) : 0;
      const idx = (y * width + x) * 4;
      image.data[idx] = 240;
      image.data[idx + 1] = 246;
      image.data[idx + 2] = 255;
      image.data[idx + 3] = alpha;
    }
  }
  ctx.putImageData(image, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

export function getRingTexture(
  ringColors: [string, string, string] = ['#cbb58e', '#e9d9b7', '#8b7a5e'],
): THREE.CanvasTexture {
  const key = `ring-${ringColors.join('-')}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const c0 = hexToRgb(ringColors[0]);
  const c1 = hexToRgb(ringColors[1]);
  const c2 = hexToRgb(ringColors[2]);
  const rng = createSeededRandom(909);

  for (let x = 0; x < 512; x++) {
    const t = x / 511;
    // Cassini Division gap around 0.60 - 0.66
    let alpha = Math.sin(t * Math.PI) * 0.85;
    if (t < 0.08) alpha *= t / 0.08;
    if (t > 0.6 && t < 0.66) alpha *= 0.08;
    if (t > 0.88 && t < 0.90) alpha *= 0.35;

    const ripple = 0.72 + 0.28 * Math.sin(t * 95) * (0.6 + 0.4 * rng());
    alpha = Math.max(0, Math.min(1, alpha * ripple));

    const rgb = t < 0.5 ? lerpColor(c0, c1, t * 2) : lerpColor(c1, c2, (t - 0.5) * 2);
    ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
    ctx.fillRect(x, 0, 1, 16);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}
