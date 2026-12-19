'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { VisualProfile } from '@/types/celestial';
import { createSeededRandom } from '../utils/noise';
import { galaxyFragmentShader, galaxyVertexShader } from '../shaders/galaxyShader';

interface GalaxyMeshProps {
  visual: VisualProfile;
  radius?: number;
  seed?: number;
}

export function GalaxyMesh({ visual, radius, seed = 404 }: GalaxyMeshProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { gl } = useThree();
  const r = (radius ?? visual.radiusScale) * 0.9;

  const { positions, colors, sizes } = useMemo(() => {
    const count = 4200;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    const rng = createSeededRandom(seed);
    const primary = new THREE.Color(visual.primaryColor);
    const secondary = new THREE.Color(visual.secondaryColor);
    const accent = new THREE.Color(visual.accentColor);
    const tmp = new THREE.Color();

    const type = visual.galaxyType ?? 'spiral';
    const arms = type === 'barred-spiral' ? 4 : 3;

    for (let i = 0; i < count; i++) {
      if (type === 'web') {
        const phi = Math.acos(rng() * 2 - 1);
        const theta = rng() * Math.PI * 2;
        const rad = r * (0.2 + Math.pow(rng(), 0.7) * 0.95);
        const cluster = Math.sin(theta * 3) * Math.cos(phi * 2) * 0.4;
        pos[i * 3] = rad * Math.sin(phi) * Math.cos(theta + cluster);
        pos[i * 3 + 1] = rad * Math.cos(phi) * 0.65;
        pos[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta + cluster);
        tmp.copy(primary).lerp(secondary, rng()).lerp(accent, rng() > 0.8 ? 0.6 : 0);
        sz[i] = 0.08 + rng() * 0.28;
      } else if (type === 'elliptical') {
        const u = rng();
        const rad = Math.pow(u, 1.8) * r;
        const theta = rng() * Math.PI * 2;
        const phi = Math.acos(rng() * 2 - 1);
        pos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = rad * Math.cos(phi) * 0.48;
        pos[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta) * 0.82;
        tmp.copy(secondary).lerp(primary, Math.min(1, rad / r));
        sz[i] = 0.07 + rng() * 0.2;
      } else {
        const dist = Math.pow(rng(), 0.92) * r;
        const armIndex = i % arms;
        const branchAngle = (armIndex / arms) * Math.PI * 2;
        const spin = dist * 0.72;
        const scatter = (rng() - 0.5) * (0.42 + dist * 0.14);

        const x = Math.cos(branchAngle + spin) * dist + scatter;
        const z = Math.sin(branchAngle + spin) * dist + (rng() - 0.5) * (0.42 + dist * 0.14);
        const y = (rng() - 0.5) * (0.28 + Math.exp(-dist * 0.55) * 0.9);

        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z;

        const mixT = Math.min(1, dist / r);
        tmp.copy(secondary).lerp(primary, mixT);
        if (rng() > 0.88) tmp.lerp(accent, 0.7);
        sz[i] = dist < r * 0.18 ? 0.14 + rng() * 0.24 : 0.06 + rng() * 0.18;
      }

      col[i * 3] = tmp.r;
      col[i * 3 + 1] = tmp.g;
      col[i * 3 + 2] = tmp.b;
    }

    return { positions: pos, colors: col, sizes: sz };
  }, [visual.primaryColor, visual.secondaryColor, visual.accentColor, visual.galaxyType, r, seed]);

  const uniforms = useMemo(
    () => ({ uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) } }),
    [gl],
  );

  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y += Math.min(delta, 0.05) * 0.05;
  });

  return (
    <group rotation={[0.38, 0, 0.14]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={galaxyVertexShader}
          fragmentShader={galaxyFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
