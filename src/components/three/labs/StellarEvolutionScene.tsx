'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { HRPoint, StellarRemnant } from '@/lib/physics/stellar-evolution';
import { UniverseCanvas } from '../core/UniverseCanvas';
import { Starfield } from '../core/Starfield';
import { CameraController } from '../core/CameraController';
import { StarMesh } from '../specimens/StarMesh';
import { BlackHoleMesh } from '../specimens/BlackHoleMesh';
import { NebulaMesh } from '../specimens/NebulaMesh';

interface StellarEvolutionSceneProps {
  currentPoint: HRPoint;
  remnant: StellarRemnant;
}

function RemnantShell({ point, remnant }: { point: HRPoint; remnant: StellarRemnant }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const stage = point.stage.toLowerCase();

  useFrame((_, delta) => {
    if (ringRef.current) ringRef.current.rotation.z += Math.min(delta, 0.05) * 0.2;
  });

  const displayRadius = useMemo(() => {
    const rLog = Math.log10(Math.max(0.01, point.radiusSolar));
    return Math.max(0.45, Math.min(2.85, 1.15 + rLog * 0.65));
  }, [point.radiusSolar]);

  if (stage.includes('black hole')) {
    return (
      <BlackHoleMesh
        visual={{
          rendererType: 'black-hole',
          primaryColor: '#38bdf8',
          secondaryColor: '#6366f1',
          accentColor: '#f8fafc',
          radiusScale: 2.2,
          isArtisticRepresentation: true,
          representationNote: 'Simulated stellar-mass black hole remnant.',
        }}
      />
    );
  }

  if (stage.includes('planetary nebula') || stage.includes('supernova')) {
    const isSN = stage.includes('supernova');
    return (
      <group>
        <NebulaMesh
          visual={{
            rendererType: 'nebula',
            primaryColor: isSN ? '#f97316' : '#22d3ee',
            secondaryColor: isSN ? '#38bdf8' : '#a855f7',
            accentColor: '#fffbeb',
            radiusScale: isSN ? 2.8 : 2.1,
            isArtisticRepresentation: true,
            representationNote: 'Simulated ejected stellar envelope.',
          }}
        />
        <StarMesh
          visual={{
            rendererType: 'star',
            primaryColor: '#e0f2fe',
            secondaryColor: '#60a5fa',
            accentColor: '#ffffff',
            radiusScale: 0.45,
            isArtisticRepresentation: true,
            representationNote: 'Exposed hot stellar core.',
          }}
          radius={0.42}
        />
      </group>
    );
  }

  const isPulsar = stage.includes('neutron star');
  return (
    <group>
      <StarMesh
        visual={{
          rendererType: 'star',
          primaryColor: isPulsar ? '#67e8f9' : point.color,
          secondaryColor: isPulsar ? '#2563eb' : point.color,
          accentColor: '#ffffff',
          radiusScale: isPulsar ? 0.52 : displayRadius,
          spectralClass: isPulsar ? 'Pulsar' : undefined,
          isArtisticRepresentation: true,
          representationNote: 'Simulated evolutionary stage.',
        }}
        radius={isPulsar ? 0.52 : displayRadius}
      />
      {stage.includes('protostar') && (
        <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[displayRadius * 1.35, displayRadius * 2.2, 64]} />
          <meshBasicMaterial
            color="#f59e0b"
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
      {stage.includes('white dwarf') && remnant === 'White Dwarf' && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.1, 1.35, 64]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.18} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

export function StellarEvolutionScene({ currentPoint, remnant }: StellarEvolutionSceneProps) {
  return (
    <UniverseCanvas cameraPosition={[0, 2.2, 7.6]} fov={42}>
      <ambientLight intensity={0.4} />
      <Starfield quality="low" radius={140} />
      <RemnantShell point={currentPoint} remnant={remnant} />
      <CameraController minDistance={3.0} maxDistance={16} />
    </UniverseCanvas>
  );
}
