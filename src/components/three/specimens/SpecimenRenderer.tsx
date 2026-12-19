'use client';

import React from 'react';
import type { CelestialObject } from '@/types/celestial';
import { PlanetMesh } from './PlanetMesh';
import { StarMesh } from './StarMesh';
import { BlackHoleMesh } from './BlackHoleMesh';
import { NebulaMesh } from './NebulaMesh';
import { GalaxyMesh } from './GalaxyMesh';
import { SmallBodyMesh } from './SmallBodyMesh';
import { SpacecraftMesh } from './SpacecraftMesh';

interface SpecimenRendererProps {
  object: CelestialObject;
  radiusOverride?: number;
  spinSpeed?: number;
}

function hashSlug(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h % 10000);
}

export function SpecimenRenderer({
  object,
  radiusOverride,
  spinSpeed = 0.09,
}: SpecimenRendererProps) {
  const seed = hashSlug(object.slug);
  const vp = object.visualProfile;

  switch (vp.rendererType) {
    case 'star':
      return <StarMesh visual={vp} radius={radiusOverride} />;
    case 'black-hole':
      return <BlackHoleMesh visual={vp} radius={radiusOverride} />;
    case 'nebula':
      return <NebulaMesh visual={vp} radius={radiusOverride} />;
    case 'galaxy':
      return <GalaxyMesh visual={vp} radius={radiusOverride} seed={seed} />;
    case 'small-body':
      return <SmallBodyMesh visual={vp} radius={radiusOverride} seed={seed} />;
    case 'spacecraft':
      return <SpacecraftMesh visual={vp} scale={radiusOverride ? radiusOverride * 0.9 : 1} />;
    case 'planet':
    default:
      return (
        <PlanetMesh
          visual={vp}
          radius={radiusOverride}
          seed={seed}
          axialTiltDeg={object.orbitalElements?.axialTiltDeg ?? 0}
          spinSpeed={object.orbitalElements?.isRetrograde ? -spinSpeed : spinSpeed}
        />
      );
  }
}
