'use client';

import React, { useMemo } from 'react';
import { Html, Line } from '@react-three/drei';
import type { ThreeEvent } from '@react-three/fiber';
import type { CelestialObject } from '@/types/celestial';
import { SpecimenRenderer } from '../specimens/SpecimenRenderer';

interface MoonSystemProps {
  moons: CelestialObject[];
  jd: number;
  showOrbits: boolean;
  showLabels: boolean;
  selectedId: string | null;
  onSelect: (moon: CelestialObject, worldOffset: [number, number, number]) => void;
}

export function MoonSystem({
  moons,
  jd,
  showOrbits,
  showLabels,
  selectedId,
  onSelect,
}: MoonSystemProps) {
  const moonOrbits = useMemo(() => {
    return moons.map((m) => {
      const r = m.orbitalElements?.displayOrbitRadius ?? 2.2;
      const pts: Array<[number, number, number]> = [];
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        pts.push([Math.cos(a) * r, 0, Math.sin(a) * r]);
      }
      return { moon: m, r, pts };
    });
  }, [moons]);

  return (
    <group>
      {moonOrbits.map(({ moon, r, pts }) => {
        const period = moon.orbitalElements?.orbitalPeriodDays ?? 10;
        const dir = moon.orbitalElements?.isRetrograde ? -1 : 1;
        const angle = ((jd / period) * Math.PI * 2 * dir) + ((moon.orbitalElements?.L ?? 0) * Math.PI) / 180;
        const mx = Math.cos(angle) * r;
        const mz = Math.sin(angle) * r;
        const selected = selectedId === moon.id;

        return (
          <group key={moon.id}>
            {showOrbits && (
              <Line
                points={pts}
                color={selected ? '#22d3ee' : '#64748b'}
                lineWidth={selected ? 1.2 : 0.6}
                transparent
                opacity={selected ? 0.8 : 0.35}
              />
            )}
            <group
              position={[mx, 0, mz]}
              onClick={(e: ThreeEvent<MouseEvent>) => {
                e.stopPropagation();
                onSelect(moon, [mx, 0, mz]);
              }}
            >
              <SpecimenRenderer object={moon} radiusOverride={moon.visualProfile.radiusScale * 0.72} />
              {showLabels && selected && (
                <Html position={[0, 0.55, 0]} center distanceFactor={24} style={{ pointerEvents: 'none' }}>
                  <div className="whitespace-nowrap rounded-full border border-cyan-400/40 bg-[#050914]/85 px-2 py-0.5 font-mono text-[10px] text-cyan-200 backdrop-blur-sm">
                    {moon.name}
                  </div>
                </Html>
              )}
            </group>
          </group>
        );
      })}
    </group>
  );
}
