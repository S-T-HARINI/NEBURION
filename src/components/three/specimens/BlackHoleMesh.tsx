'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { VisualProfile } from '@/types/celestial';
import {
  accretionFragmentShader,
  accretionVertexShader,
} from '../shaders/blackHoleShader';

interface BlackHoleMeshProps {
  visual: VisualProfile;
  radius?: number;
}

export function BlackHoleMesh({ visual, radius }: BlackHoleMeshProps) {
  const diskRef = useRef<THREE.ShaderMaterial>(null);
  const haloRef = useRef<THREE.ShaderMaterial>(null);
  const r = (radius ?? visual.radiusScale) * 0.52;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPrimaryColor: { value: new THREE.Color(visual.primaryColor) },
      uSecondaryColor: { value: new THREE.Color(visual.secondaryColor) },
      uAccentColor: { value: new THREE.Color(visual.accentColor) },
    }),
    [visual.primaryColor, visual.secondaryColor, visual.accentColor],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (diskRef.current) diskRef.current.uniforms.uTime.value += dt;
    if (haloRef.current) haloRef.current.uniforms.uTime.value += dt * 0.7;
  });

  return (
    <group rotation={[0.18, 0, -0.12]}>
      {/* Event horizon shadow */}
      <mesh>
        <sphereGeometry args={[r, 48, 36]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* Primary equatorial accretion disk */}
      <mesh rotation={[-Math.PI / 2 + 0.08, 0, 0]}>
        <planeGeometry args={[r * 6.8, r * 6.8]} />
        <shaderMaterial
          ref={diskRef}
          vertexShader={accretionVertexShader}
          fragmentShader={accretionFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Gravitational lensed vertical photon arc */}
      <mesh>
        <planeGeometry args={[r * 5.2, r * 5.2]} />
        <shaderMaterial
          ref={haloRef}
          vertexShader={accretionVertexShader}
          fragmentShader={accretionFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
