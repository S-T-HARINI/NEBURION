'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { VisualProfile } from '@/types/celestial';
import {
  getCloudTexture,
  getPlanetTexture,
  getRingTexture,
} from '../utils/proceduralTextures';
import {
  atmosphereFragmentShader,
  atmosphereVertexShader,
} from '../shaders/atmosphereShader';

interface PlanetMeshProps {
  visual: VisualProfile;
  radius?: number;
  seed?: number;
  axialTiltDeg?: number;
  spinSpeed?: number;
}

export function PlanetMesh({
  visual,
  radius,
  seed = 101,
  axialTiltDeg = 0,
  spinSpeed = 0.08,
}: PlanetMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  const r = radius ?? visual.radiusScale;

  const surfaceTex = useMemo(
    () =>
      getPlanetTexture(
        visual.surfaceStyle ?? 'rocky-cratered',
        visual.primaryColor,
        visual.secondaryColor,
        visual.accentColor,
        seed,
      ),
    [visual.surfaceStyle, visual.primaryColor, visual.secondaryColor, visual.accentColor, seed],
  );

  const cloudTex = useMemo(
    () => (visual.hasClouds ? getCloudTexture(seed + 13) : null),
    [visual.hasClouds, seed],
  );

  const ringTex = useMemo(
    () => (visual.hasRings ? getRingTexture(visual.ringColors) : null),
    [visual.hasRings, visual.ringColors],
  );

  const ringGeometry = useMemo(() => {
    if (!visual.hasRings) return null;
    const inner = r * (visual.ringInnerFactor ?? 1.32);
    const outer = r * (visual.ringOuterFactor ?? 2.3);
    const geo = new THREE.RingGeometry(inner, outer, 96, 1);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const dist = Math.hypot(vx, vy);
      uv.setXY(i, (dist - inner) / (outer - inner), 0.5);
    }
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [visual.hasRings, visual.ringInnerFactor, visual.ringOuterFactor, r]);

  const atmosUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(visual.atmosphereColor ?? visual.accentColor) },
      uIntensity: { value: visual.atmosphereOpacity ?? 0.38 },
    }),
    [visual.atmosphereColor, visual.accentColor, visual.atmosphereOpacity],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (meshRef.current) meshRef.current.rotation.y += dt * spinSpeed;
    if (cloudRef.current) cloudRef.current.rotation.y += dt * spinSpeed * 1.35;
  });

  const tiltRad = (axialTiltDeg * Math.PI) / 180;

  return (
    <group rotation={[0, 0, tiltRad]}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <sphereGeometry args={[r, 48, 36]} />
        <meshStandardMaterial
          map={surfaceTex}
          roughness={visual.surfaceStyle === 'earth' ? 0.65 : 0.84}
          metalness={0.05}
        />
      </mesh>

      {cloudTex && (
        <mesh ref={cloudRef}>
          <sphereGeometry args={[r * 1.018, 40, 28]} />
          <meshStandardMaterial
            map={cloudTex}
            transparent
            opacity={0.72}
            depthWrite={false}
          />
        </mesh>
      )}

      {visual.hasAtmosphere && (
        <mesh>
          <sphereGeometry args={[r * 1.075, 40, 28]} />
          <shaderMaterial
            vertexShader={atmosphereVertexShader}
            fragmentShader={atmosphereFragmentShader}
            uniforms={atmosUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.FrontSide}
          />
        </mesh>
      )}

      {ringGeometry && ringTex && (
        <mesh geometry={ringGeometry}>
          <meshStandardMaterial
            map={ringTex}
            transparent
            opacity={0.9}
            side={THREE.DoubleSide}
            depthWrite={false}
            roughness={0.75}
          />
        </mesh>
      )}
    </group>
  );
}
