'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { VisualProfile } from '@/types/celestial';
import { createSeededRandom } from '../utils/noise';

interface SmallBodyMeshProps {
  visual: VisualProfile;
  radius?: number;
  seed?: number;
}

export function SmallBodyMesh({ visual, radius, seed = 505 }: SmallBodyMeshProps) {
  const ref = useRef<THREE.Mesh>(null);
  const r = (radius ?? visual.radiusScale) * 1.15;
  const isComet = visual.primaryColor.toLowerCase() === '#67e8f9';

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(r, 2);
    const pos = geo.attributes.position;
    const rng = createSeededRandom(seed);
    const stretchX = 1.15 + rng() * 0.45;
    const stretchY = 0.72 + rng() * 0.28;
    const stretchZ = 0.8 + rng() * 0.35;

    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const wobble = 0.84 + 0.3 * (Math.sin(vx * 7 + seed) * Math.cos(vy * 5) + 0.5) * 0.5;
      pos.setXYZ(i, vx * stretchX * wobble, vy * stretchY * wobble, vz * stretchZ * wobble);
    }
    geo.computeVertexNormals();
    return geo;
  }, [r, seed]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ref.current) {
      ref.current.rotation.y += dt * 0.24;
      ref.current.rotation.x += dt * 0.1;
    }
  });

  return (
    <group>
      <mesh ref={ref} geometry={geometry}>
        <meshStandardMaterial
          color={visual.secondaryColor}
          roughness={0.94}
          metalness={0.08}
          flatShading
        />
      </mesh>
      {isComet && (
        <>
          <mesh>
            <sphereGeometry args={[r * 1.9, 24, 18]} />
            <meshBasicMaterial
              color={visual.primaryColor}
              transparent
              opacity={0.22}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[r * 3.8, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[r * 1.3, r * 6.8, 24, 1, true]} />
            <meshBasicMaterial
              color={visual.accentColor}
              transparent
              opacity={0.18}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </>
      )}
    </group>
  );
}
