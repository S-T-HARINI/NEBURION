import React from 'react';
import type { CelestialObject } from '@/types/celestial';
import { ObjectCard } from '@/components/catalogue/ObjectCard';

interface SpecimenRelatedGraphProps {
  related: CelestialObject[];
}

export function SpecimenRelatedGraph({ related }: SpecimenRelatedGraphProps) {
  if (related.length === 0) {
    return (
      <p className="text-sm text-[var(--text-muted)]">
        No linked specimens registered yet.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {related.map((obj) => (
        <ObjectCard key={obj.id} object={obj} />
      ))}
    </div>
  );
}
