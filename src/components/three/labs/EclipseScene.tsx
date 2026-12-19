'use client';

import React from 'react';
import * as THREE from 'three';
import { UniverseCanvas } from '../core/UniverseCanvas';
import { Starfield } from '../core/Starfield';
import { CameraController } from '../core/CameraController';

interface EclipseSceneProps {
  earthMoonDistanceKm: number;
  alignmentOffsetDeg: number;
}

export function EclipseScene({ earthMoonDistanceKm, alignmentOffsetDeg }: EclipseSceneProps) {
  const moonX = -2.2 + ((earthMoonDistanceKm - 356000) / (406000 - 356000)) * 1.4;
  const moonY = (alignmentOffsetDeg / 1.5) * 0.9;

  return (
    <UniverseCanvas cameraPosition={[0, 3.6, 11.5]} fov={40}>
      <ambientLight intensity={0.28} />
      <pointLight position={[-10, 0, 0]} intensity={4.5} color="#fff7d6" />
      <Starfield quality="low" radius={140} />

      {/* Sun (left, schematic scale) */}
      <mesh position={[-6.8, 0, 0]}>
        <sphereGeometry args={[2.1, 32, 24]} />
        <meshBasicMaterial color="#fbbf24" />
      </mesh>

      {/* Moon */}
      <mesh position={[moonX, moonY, 0]}>
        <sphereGeometry args={[0.36, 28, 20]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
      </mesh>

      {/* Schematic Umbra cone */}
      <mesh position={[moonX + 2.4, moonY, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.36, 4.8, 24, 1, true]} />
        <meshBasicMaterial
          color="#020617"
          transparent
          opacity={0.45}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Penumbra translucent cone */}
      <mesh position={[moonX + 2.6, moonY, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[1.05, 5.2, 24, 1, true]} />
        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Earth */}
      <mesh position={[3.2, 0, 0]}>
        <sphereGeometry args={[1.15, 36, 28]} />
        <meshStandardMaterial color="#2563eb" roughness={0.7} />
      </mesh>

      <CameraController minDistance={4} maxDistance={22} />
    </UniverseCanvas>
  );
}
