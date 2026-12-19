'use client';

import React, { useMemo } from 'react';
import { Line } from '@react-three/drei';
import type { KeplerianElements } from '@/types/orbital';
import type { ScaleMode } from '@/types/simulation';
import { eclipticToSceneVector, sampleOrbitPathAU } from '@/lib/physics/kepler';
import { mapDistanceAU } from '@/lib/physics/scales';

interface OrbitLineProps {
  elements: KeplerianElements;
  jd: number;
  scaleMode: ScaleMode;
  color: string;
  highlighted?: boolean;
}

export function OrbitLine({
  elements,
  jd,
  scaleMode,
  color,
  highlighted = false,
}: OrbitLineProps) {
  const points = useMemo(() => {
    const rawAU = sampleOrbitPathAU(elements, jd, 160);
    return rawAU.map(([x, y, z]) =>
      eclipticToSceneVector({ x, y, z }, (au) => mapDistanceAU(au, scaleMode)),
    );
  }, [elements, jd, scaleMode]);

  return (
    <Line
      points={points}
      color={highlighted ? '#22d3ee' : color}
      lineWidth={highlighted ? 1.8 : 0.9}
      transparent
      opacity={highlighted ? 0.85 : 0.28}
    />
  );
}
