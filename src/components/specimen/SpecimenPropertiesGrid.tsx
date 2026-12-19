import React from 'react';
import type { CelestialMetrics } from '@/types/celestial';
import type { ScientificMetric } from '@/types/scientific';
import { MetricReadout } from '@/components/ui/MetricReadout';

interface SpecimenPropertiesGridProps {
  metrics: CelestialMetrics;
}

export function SpecimenPropertiesGrid({ metrics }: SpecimenPropertiesGridProps) {
  const list: ScientificMetric[] = [];
  if (metrics.diameter) list.push(metrics.diameter);
  if (metrics.mass) list.push(metrics.mass);
  if (metrics.temperature) list.push(metrics.temperature);
  if (metrics.gravity) list.push(metrics.gravity);
  if (metrics.composition) list.push(metrics.composition);
  if (metrics.rotation) list.push(metrics.rotation);
  if (metrics.orbitalPeriod) list.push(metrics.orbitalPeriod);
  if (metrics.semiMajorAxis) list.push(metrics.semiMajorAxis);
  if (metrics.eccentricity) list.push(metrics.eccentricity);
  if (metrics.distanceFromEarth) list.push(metrics.distanceFromEarth);
  if (metrics.luminosity) list.push(metrics.luminosity);
  if (metrics.spectralType) list.push(metrics.spectralType);
  if (metrics.age) list.push(metrics.age);
  if (metrics.extra) list.push(...metrics.extra);

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((metric, idx) => (
        <MetricReadout key={`${metric.label}-${idx}`} metric={metric} showCitation />
      ))}
    </div>
  );
}
