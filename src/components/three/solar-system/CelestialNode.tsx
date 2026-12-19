'use client';

import React, { useState } from 'react';
import { Html } from '@react-three/drei';
import type { ThreeEvent } from '@react-three/fiber';
import type { CelestialObject } from '@/types/celestial';
import { SpecimenRenderer } from '../specimens/SpecimenRenderer';
import { MoonSystem } from './MoonSystem';

interface CelestialNodeProps {
  object: CelestialObject;
  position: [number, number, number];
  radius: number;
  moons: CelestialObject[];
  jd: number;
  showOrbits: boolean;
  showLabels: boolean;
  selectedId: string | null;
  onSelect: (obj: CelestialObject, pos: [number, number, number]) => void;
}

export function CelestialNode({
  object,
  position,
  radius,
  moons,
  jd,
  showOrbits,
  showLabels,
  selectedId,
  onSelect,
}: CelestialNodeProps) {
  const [hovered, setHovered] = useState(false);
  const isSelected = selectedId === object.id;

  return (
    <group position={position}>
      <group
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          onSelect(object, position);
        }}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <SpecimenRenderer object={object} radiusOverride={radius} />

        {(isSelected || hovered) && (
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[radius * 1.48, radius * 1.62, 48]} />
            <meshBasicMaterial
              color={isSelected ? '#22d3ee' : '#93c5fd'}
              transparent
              opacity={isSelected ? 0.85 : 0.45}
              side={THREE_DOUBLE_SIDE}
            />
          </mesh>
        )}
      </group>

      {moons.length > 0 && (
        <MoonSystem
          moons={moons}
          jd={jd}
          showOrbits={showOrbits}
          showLabels={showLabels}
          selectedId={selectedId}
          onSelect={(moon, offset) =>
            onSelect(moon, [
              position[0] + offset[0],
              position[1] + offset[1],
              position[2] + offset[2],
            ])
          }
        />
      )}

      {(showLabels || isSelected || hovered) && (
        <Html
          position={[0, radius + 0.9, 0]}
          center
          distanceFactor={58}
          style={{ pointerEvents: 'none' }}
        >
          <button
            type="button"
            className={`whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] backdrop-blur-md transition-all ${
              isSelected
                ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                : hovered
                  ? 'border-blue-300/60 bg-[#080d1c]/90 text-white'
                  : 'border-white/15 bg-[#050914]/70 text-slate-200'
            }`}
          >
            {object.name}
          </button>
        </Html>
      )}
    </group>
  );
}

const THREE_DOUBLE_SIDE = 2;
