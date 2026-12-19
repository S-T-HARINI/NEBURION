'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { VisualProfile } from '@/types/celestial';
import type * as THREE from 'three';

interface SpacecraftMeshProps {
  visual: VisualProfile;
  scale?: number;
}

export function SpacecraftMesh({ visual, scale = 1 }: SpacecraftMeshProps) {
  const ref = useRef<THREE.Group>(null);
  const s = scale * (visual.radiusScale || 0.7) * 1.5;

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * 0.25;
  });

  if (visual.spacecraftType === 'telescope') {
    return (
      <group ref={ref} scale={s}>
        {/* Sunshield */}
        <mesh position={[0, -0.35, 0]} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[2.3, 0.06, 1.3]} />
          <meshStandardMaterial color={visual.secondaryColor} metalness={0.78} roughness={0.28} />
        </mesh>
        {/* Golden segmented mirror */}
        <mesh position={[0, 0.42, -0.1]}>
          <cylinderGeometry args={[0.68, 0.68, 0.1, 6]} />
          <meshStandardMaterial color={visual.primaryColor} metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Secondary mirror support */}
        <mesh position={[0, 0.42, 0.55]}>
          <cylinderGeometry args={[0.12, 0.12, 0.08, 16]} />
          <meshStandardMaterial color={visual.accentColor} metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.42, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.75, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>
    );
  }

  if (visual.spacecraftType === 'rover') {
    return (
      <group ref={ref} scale={s}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[1.1, 0.42, 0.8]} />
          <meshStandardMaterial color={visual.primaryColor} metalness={0.4} roughness={0.5} />
        </mesh>
        <mesh position={[0.35, 0.62, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.72, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0.42, 0.96, 0]}>
          <boxGeometry args={[0.28, 0.16, 0.34]} />
          <meshStandardMaterial color={visual.accentColor} emissive={visual.accentColor} emissiveIntensity={0.4} />
        </mesh>
        {[-0.45, 0, 0.45].map((x) =>
          [-0.48, 0.48].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, -0.22, z]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.16, 0.16, 0.12, 16]} />
              <meshStandardMaterial color="#1e293b" roughness={0.8} />
            </mesh>
          )),
        )}
      </group>
    );
  }

  if (visual.spacecraftType === 'solar-probe') {
    return (
      <group ref={ref} scale={s}>
        {/* Carbon heat shield */}
        <mesh position={[0, 0, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.8, 0.75, 0.14, 6]} />
          <meshStandardMaterial color="#334155" metalness={0.55} roughness={0.45} />
        </mesh>
        {/* Spacecraft bus */}
        <mesh position={[0, 0, -0.2]}>
          <boxGeometry args={[0.52, 0.52, 0.9]} />
          <meshStandardMaterial color={visual.primaryColor} metalness={0.65} roughness={0.3} />
        </mesh>
        {/* Solar wings */}
        <mesh position={[0.72, 0, -0.2]}>
          <boxGeometry args={[0.8, 0.04, 0.3]} />
          <meshStandardMaterial color={visual.secondaryColor} emissive={visual.secondaryColor} emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[-0.72, 0, -0.2]}>
          <boxGeometry args={[0.8, 0.04, 0.3]} />
          <meshStandardMaterial color={visual.secondaryColor} emissive={visual.secondaryColor} emissiveIntensity={0.25} />
        </mesh>
      </group>
    );
  }

  // Default deep-space probe / orbiter (Voyager, Cassini, New Horizons)
  return (
    <group ref={ref} scale={s}>
      {/* High-gain parabolic dish */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.92, 0.15, 0.28, 32]} />
        <meshStandardMaterial color={visual.primaryColor} metalness={0.55} roughness={0.35} />
      </mesh>
      {/* Decagonal bus */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.46, 10]} />
        <meshStandardMaterial color={visual.secondaryColor} metalness={0.72} roughness={0.28} />
      </mesh>
      {/* RTG boom */}
      <mesh position={[-0.95, -0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 1.5, 10]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.4} />
      </mesh>
      {/* Magnetometer arm */}
      <mesh position={[1.15, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 2.0, 8]} />
        <meshStandardMaterial color={visual.accentColor} emissive={visual.accentColor} emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}
