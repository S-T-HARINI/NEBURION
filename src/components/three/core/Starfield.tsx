'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';
import { createSeededRandom } from '../utils/noise';
import type { GraphicsQuality } from '@/types/simulation';

interface StarfieldProps {
  quality?: GraphicsQuality;
  radius?: number;
}

const STAR_COUNTS: Record<GraphicsQuality, number> = {
  low: 1800,
  medium: 4200,
  high: 7500,
};

export function Starfield({ quality = 'high', radius = 260 }: StarfieldProps) {
  const { positions, colors } = useMemo(() => {
    const count = STAR_COUNTS[quality];
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const rng = createSeededRandom(2026);
    const c = new THREE.Color();

    for (let i = 0; i < count; i++) {
      // 35% concentrated near a subtle tilted galactic band
      const inBand = i < count * 0.35;
      const theta = rng() * Math.PI * 2;
      const u = rng() * 2 - 1;
      const phi = inBand ? Math.PI / 2 + (rng() - 0.5) * 0.42 : Math.acos(u);
      const r = radius * (0.72 + rng() * 0.35);

      const x = r * Math.sin(phi) * Math.cos(theta);
      let y = r * Math.cos(phi);
      let z = r * Math.sin(phi) * Math.sin(theta);

      if (inBand) {
        // Tilt band by ~28 degrees
        const tilt = 0.48;
        const ny = y * Math.cos(tilt) - z * Math.sin(tilt);
        const nz = y * Math.sin(tilt) + z * Math.cos(tilt);
        y = ny;
        z = nz;
      }

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // Spectral tint distribution (mostly white/blue-white, subtle warm gold/orange)
      const tint = rng();
      if (tint < 0.2) c.set('#a8caff');
      else if (tint < 0.72) c.set('#f1f5ff');
      else if (tint < 0.9) c.set('#ffe4b5');
      else c.set('#c4b5fd');

      const brightness = 0.55 + rng() * 0.45;
      col[i * 3] = c.r * brightness;
      col[i * 3 + 1] = c.g * brightness;
      col[i * 3 + 2] = c.b * brightness;
    }

    return { positions: pos, colors: col };
  }, [quality, radius]);

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={quality === 'low' ? 1.15 : 0.9}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.92}
        depthWrite={false}
      />
    </points>
  );
}
