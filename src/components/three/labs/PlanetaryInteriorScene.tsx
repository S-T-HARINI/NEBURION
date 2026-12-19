'use client';

import React from 'react';
import * as THREE from 'three';
import type { ThreeEvent } from '@react-three/fiber';
import type { PlanetaryInteriorModel } from '@/types/exploration';
import { UniverseCanvas } from '../core/UniverseCanvas';
import { Starfield } from '../core/Starfield';
import { CameraController } from '../core/CameraController';

interface PlanetaryInteriorSceneProps {
  model: PlanetaryInteriorModel;
  selectedLayerId: string | null;
  cutawayAngleDeg: number;
  onSelectLayer: (layerId: string) => void;
}

export function PlanetaryInteriorScene({
  model,
  selectedLayerId,
  cutawayAngleDeg,
  onSelectLayer,
}: PlanetaryInteriorSceneProps) {
  const maxR = 2.55;
  const openRad = (Math.min(180, Math.max(45, cutawayAngleDeg)) * Math.PI) / 180;
  const phiLength = Math.PI * 2 - openRad;

  // Render outer to inner with cutaway wedge revealing cross-section
  const layers = [...model.layers].sort(
    (a, b) => b.outerRadiusFraction - a.outerRadiusFraction,
  );

  return (
    <UniverseCanvas cameraPosition={[3.6, 2.4, 5.4]} fov={40}>
      <ambientLight intensity={0.55} color="#cbd5e1" />
      <directionalLight position={[8, 6, 8]} intensity={1.7} color="#fff7ed" />
      <directionalLight position={[-6, -3, -4]} intensity={0.55} color="#60a5fa" />

      <Starfield quality="low" radius={140} />

      <group rotation={[0.12, -0.35, 0]}>
        {layers.map((layer) => {
          const r = layer.outerRadiusFraction * maxR;
          const isSelected = selectedLayerId === layer.id;
          const isInnerCore = layer.innerRadiusFraction === 0;
          const span = isInnerCore ? Math.PI * 2 : phiLength;

          return (
            <group key={layer.id}>
              <mesh
                onClick={(e: ThreeEvent<MouseEvent>) => {
                  e.stopPropagation();
                  onSelectLayer(layer.id);
                }}
              >
                <sphereGeometry
                  args={[
                    r,
                    48,
                    32,
                    isInnerCore ? 0 : openRad / 2,
                    span,
                    0,
                    Math.PI,
                  ]}
                />
                <meshStandardMaterial
                  color={layer.color}
                  emissive={isSelected ? layer.color : '#000000'}
                  emissiveIntensity={isSelected ? 0.38 : 0.06}
                  roughness={layer.state === 'Liquid' || layer.state === 'Plasma' ? 0.35 : 0.72}
                  metalness={layer.state === 'Degenerate / Metallic' ? 0.55 : 0.12}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          );
        })}

        {/* Cross-section glowing rim rings for sharp visual layering */}
        {layers.map((layer) => {
          const r = layer.outerRadiusFraction * maxR;
          if (layer.outerRadiusFraction >= 0.99) return null;
          return (
            <mesh key={`ring-${layer.id}`} rotation={[0, Math.PI / 2 - openRad / 2, 0]}>
              <ringGeometry args={[r - 0.03, r, 64, 1, -Math.PI / 2, Math.PI]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.22} side={THREE.DoubleSide} />
            </mesh>
          );
        })}
      </group>

      <CameraController minDistance={3.2} maxDistance={14} />
    </UniverseCanvas>
  );
}
