'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { VisualProfile } from '@/types/celestial';
import { sunFragmentShader, sunVertexShader } from '../shaders/sunShader';
import {
  atmosphereFragmentShader,
  atmosphereVertexShader,
} from '../shaders/atmosphereShader';

interface StarMeshProps {
  visual: VisualProfile;
  radius?: number;
}

export function StarMesh({ visual, radius }: StarMeshProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const r = radius ?? visual.radiusScale;
  const isPulsar = visual.spectralClass === 'Pulsar';
  const pulsarGroupRef = useRef<THREE.Group>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPrimaryColor: { value: new THREE.Color(visual.primaryColor) },
      uSecondaryColor: { value: new THREE.Color(visual.secondaryColor) },
      uAccentColor: { value: new THREE.Color(visual.accentColor) },
    }),
    [visual.primaryColor, visual.secondaryColor, visual.accentColor],
  );

  const coronaUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(visual.primaryColor) },
      uIntensity: { value: 0.72 },
    }),
    [visual.primaryColor],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (matRef.current) matRef.current.uniforms.uTime.value += dt;
    if (isPulsar && pulsarGroupRef.current) {
      pulsarGroupRef.current.rotation.y += dt * 3.8;
    }
  });

  return (
    <group ref={pulsarGroupRef}>
      <mesh>
        <sphereGeometry args={[r, 48, 36]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={sunVertexShader}
          fragmentShader={sunFragmentShader}
          uniforms={uniforms}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[r * 1.24, 36, 24]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          uniforms={coronaUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {isPulsar && (
        <group rotation={[0, 0, 0.42]}>
          <mesh position={[0, r * 3.2, 0]}>
            <coneGeometry args={[r * 0.55, r * 6, 24, 1, true]} />
            <meshBasicMaterial
              color={visual.accentColor}
              transparent
              opacity={0.45}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, -r * 3.2, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[r * 0.55, r * 6, 24, 1, true]} />
            <meshBasicMaterial
              color={visual.accentColor}
              transparent
              opacity={0.45}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
