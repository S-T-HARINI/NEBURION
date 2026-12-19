'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { VisualProfile } from '@/types/celestial';
import { nebulaFragmentShader, nebulaVertexShader } from '../shaders/nebulaShader';

interface NebulaMeshProps {
  visual: VisualProfile;
  radius?: number;
}

export function NebulaMesh({ visual, radius }: NebulaMeshProps) {
  const matRefs = useRef<Array<THREE.ShaderMaterial | null>>([]);
  const groupRef = useRef<THREE.Group>(null);
  const r = (radius ?? visual.radiusScale) * 1.4;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPrimaryColor: { value: new THREE.Color(visual.primaryColor) },
      uSecondaryColor: { value: new THREE.Color(visual.secondaryColor) },
      uAccentColor: { value: new THREE.Color(visual.accentColor) },
      uOpacity: { value: 0.62 },
    }),
    [visual.primaryColor, visual.secondaryColor, visual.accentColor],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    matRefs.current.forEach((m) => {
      if (m) m.uniforms.uTime.value += dt;
    });
    if (groupRef.current) groupRef.current.rotation.y += dt * 0.04;
  });

  const orientations: Array<[number, number, number]> = [
    [0, 0, 0],
    [0.3, Math.PI / 3, 0.4],
    [-0.4, (2 * Math.PI) / 3, -0.2],
  ];

  return (
    <group ref={groupRef}>
      {orientations.map((rot, idx) => (
        <mesh key={idx} rotation={rot}>
          <planeGeometry args={[r * 2.2, r * 2.2]} />
          <shaderMaterial
            ref={(el: THREE.ShaderMaterial | null) => {
              matRefs.current[idx] = el;
            }}
            vertexShader={nebulaVertexShader}
            fragmentShader={nebulaFragmentShader}
            uniforms={uniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[r * 0.08, 16, 16]} />
        <meshBasicMaterial color={visual.accentColor} />
      </mesh>
    </group>
  );
}
