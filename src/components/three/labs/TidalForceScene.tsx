'use client';

import React from 'react';
import { UniverseCanvas } from '../core/UniverseCanvas';
import { Starfield } from '../core/Starfield';
import { CameraController } from '../core/CameraController';

interface TidalForceSceneProps {
  distanceRatio: number; // in primary radii
  fluidRocheRatio: number;
}

export function TidalForceScene({ distanceRatio, fluidRocheRatio }: TidalForceSceneProps) {
  const xPos = Math.min(6.4, Math.max(1.9, distanceRatio * 1.45));
  const disrupted = distanceRatio <= fluidRocheRatio;
  const stretch = Math.min(1.85, 1 + Math.pow(fluidRocheRatio / Math.max(distanceRatio, 1.1), 2.5) * 0.45);

  return (
    <UniverseCanvas cameraPosition={[1.5, 4.4, 9.8]} fov={40}>
      <ambientLight intensity={0.42} />
      <directionalLight position={[8, 6, 8]} intensity={1.6} color="#fff7ed" />
      <Starfield quality="low" radius={140} />

      {/* Primary Planet */}
      <mesh position={[-2.2, 0, 0]}>
        <sphereGeometry args={[1.45, 36, 28]} />
        <meshStandardMaterial color="#d4b38b" roughness={0.75} />
      </mesh>

      {/* Fluid Roche Limit ring */}
      <mesh position={[-2.2, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[fluidRocheRatio * 1.45 - 0.04, fluidRocheRatio * 1.45 + 0.04, 72]} />
        <meshBasicMaterial color="#fb7185" side={2} transparent opacity={0.8} />
      </mesh>

      {/* Satellite (either stretching spheroid or disrupted ring fragments) */}
      {!disrupted ? (
        <mesh position={[-2.2 + xPos, 0, 0]} scale={[stretch, 1 / Math.sqrt(stretch), 1 / Math.sqrt(stretch)]}>
          <sphereGeometry args={[0.45, 28, 20]} />
          <meshStandardMaterial color="#7dd3fc" roughness={0.6} />
        </mesh>
      ) : (
        <group position={[-2.2, 0, 0]}>
          {Array.from({ length: 28 }).map((_, i) => {
            const angle = (i / 28) * Math.PI * 2;
            const r = xPos + (i % 3 - 1) * 0.22;
            return (
              <mesh key={i} position={[Math.cos(angle) * r, (i % 2 - 0.5) * 0.08, Math.sin(angle) * r]}>
                <icosahedronGeometry args={[0.09 + (i % 3) * 0.03, 0]} />
                <meshStandardMaterial color="#bae6fd" roughness={0.75} />
              </mesh>
            );
          })}
        </group>
      )}

      <CameraController minDistance={4} maxDistance={20} />
    </UniverseCanvas>
  );
}
