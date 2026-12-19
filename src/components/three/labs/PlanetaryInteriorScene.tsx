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

/**
 * Renders concentric 3D cutaway shells plus planar meridian cross-section cap faces
 * so every internal layer reads cleanly as a solid sliced band.
 *
 * Three.js SphereGeometry azimuth convention:
 *   x = -r * cos(phi) * sin(theta),  z = r * sin(phi) * sin(theta)
 * So a meridian cut plane at azimuth `phi` lies in the XY plane rotated around Y by:
 *   rotationY = phi - Math.PI / 2  (for a RingGeometry spanning [-pi/2, +pi/2]).
 * Wait: RingGeometry starts at angle 0 along +X (thetaStart = -pi/2 -> +X semicircle).
 * Rotating a semicircle on +X around Y by -phi gives:
 *   x' = +r * cos(-phi) = +r * cos(phi) -> flip by Math.PI around Y: rotationY = Math.PI - phi.
 */
export function PlanetaryInteriorScene({
  model,
  selectedLayerId,
  cutawayAngleDeg,
  onSelectLayer,
}: PlanetaryInteriorSceneProps) {
  const maxR = 2.55;
  const openRad = (Math.min(180, Math.max(45, cutawayAngleDeg)) * Math.PI) / 180;
  const phiStart = openRad / 2;
  const phiLength = Math.PI * 2 - openRad;
  const phiEnd = phiStart + phiLength;

  // Render outer to inner with cutaway wedge revealing cross-section
  const layers = [...model.layers].sort(
    (a, b) => b.outerRadiusFraction - a.outerRadiusFraction,
  );

  // Align the wedge opening directly toward the viewer camera
  const cutPlaneRotationY = (phi: number) => Math.PI - phi;

  return (
    <UniverseCanvas cameraPosition={[-4.2, 2.3, 4.4]} fov={40}>
      <ambientLight intensity={0.62} color="#cbd5e1" />
      <directionalLight position={[6, 8, 8]} intensity={1.65} color="#fff7ed" />
      <directionalLight position={[-8, -2, 6]} intensity={0.9} color="#93c5fd" />
      <pointLight position={[-3, 1.5, 2.5]} intensity={1.2} color="#ffffff" />

      <Starfield quality="low" radius={140} />

      <group rotation={[0.08, -Math.PI * 0.25, 0]}>
        {layers.map((layer) => {
          const innerR = Math.max(0.001, layer.innerRadiusFraction * maxR);
          const outerR = layer.outerRadiusFraction * maxR;
          const isSelected = selectedLayerId === layer.id;
          const isInnerCore = layer.innerRadiusFraction === 0;
          const emissiveIntensity = isSelected ? 0.42 : 0.08;
          const roughness =
            layer.state === 'Liquid' ||
            layer.state === 'Plasma' ||
            layer.state === 'Ionized Gas'
              ? 0.35
              : 0.72;
          const metalness =
            layer.state === 'Degenerate / Metallic' ||
            layer.state === 'Hardware Subsystem'
              ? 0.52
              : 0.1;

          const handleClick = (e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            onSelectLayer(layer.id);
          };

          return (
            <group key={layer.id}>
              {/* Curved outer shell surface */}
              <mesh onClick={handleClick}>
                <sphereGeometry
                  args={[
                    outerR,
                    56,
                    36,
                    isInnerCore ? 0 : phiStart,
                    isInnerCore ? Math.PI * 2 : phiLength,
                    0,
                    Math.PI,
                  ]}
                />
                <meshStandardMaterial
                  color={layer.color}
                  emissive={isSelected ? layer.color : '#000000'}
                  emissiveIntensity={emissiveIntensity}
                  roughness={roughness}
                  metalness={metalness}
                  side={THREE.DoubleSide}
                />
              </mesh>

              {/* Solid cross-section wedge cap faces for both cut meridians */}
              {!isInnerCore && (
                <>
                  <mesh
                    rotation={[0, cutPlaneRotationY(phiStart), 0]}
                    onClick={handleClick}
                  >
                    <ringGeometry
                      args={[innerR, outerR, 56, 1, -Math.PI / 2, Math.PI]}
                    />
                    <meshStandardMaterial
                      color={layer.color}
                      emissive={layer.color}
                      emissiveIntensity={isSelected ? 0.45 : 0.14}
                      roughness={0.55}
                      metalness={0.08}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                  <mesh
                    rotation={[0, cutPlaneRotationY(phiEnd), 0]}
                    onClick={handleClick}
                  >
                    <ringGeometry
                      args={[innerR, outerR, 56, 1, -Math.PI / 2, Math.PI]}
                    />
                    <meshStandardMaterial
                      color={layer.color}
                      emissive={layer.color}
                      emissiveIntensity={isSelected ? 0.45 : 0.14}
                      roughness={0.55}
                      metalness={0.08}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                </>
              )}

              {/* Subtle crisp boundary rim highlight along both cut edges */}
              {layer.outerRadiusFraction < 0.995 && (
                <>
                  <mesh rotation={[0, cutPlaneRotationY(phiStart), 0]}>
                    <ringGeometry
                      args={[outerR - 0.018, outerR + 0.008, 64, 1, -Math.PI / 2, Math.PI]}
                    />
                    <meshBasicMaterial
                      color={isSelected ? '#ffffff' : '#cbd5e1'}
                      transparent
                      opacity={isSelected ? 0.78 : 0.28}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                  <mesh rotation={[0, cutPlaneRotationY(phiEnd), 0]}>
                    <ringGeometry
                      args={[outerR - 0.018, outerR + 0.008, 64, 1, -Math.PI / 2, Math.PI]}
                    />
                    <meshBasicMaterial
                      color={isSelected ? '#ffffff' : '#cbd5e1'}
                      transparent
                      opacity={isSelected ? 0.78 : 0.28}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                </>
              )}
            </group>
          );
        })}
      </group>

      <CameraController minDistance={3.0} maxDistance={14} />
    </UniverseCanvas>
  );
}
