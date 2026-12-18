import React from 'react';
import type { EpistemicStatus } from '@/types/scientific';

interface EpistemicBadgeProps {
  status: EpistemicStatus;
  compact?: boolean;
  className?: string;
}

export const EPISTEMIC_META: Record<
  EpistemicStatus,
  { label: string; shortLabel: string; dot: string; classes: string; description: string }
> = {
  verified: {
    label: 'Verified Measurement',
    shortLabel: 'Verified',
    dot: 'bg-emerald-400',
    classes: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200',
    description: 'Directly measured or authoritatively published by NASA, JPL, ESA, IAU, or peer-reviewed observatories.',
  },
  estimated: {
    label: 'Scientific Estimate',
    shortLabel: 'Estimated',
    dot: 'bg-cyan-400',
    classes: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-200',
    description: 'Constrained value derived from observational data with model-dependent or systematic uncertainties.',
  },
  inferred: {
    label: 'Inferred Model',
    shortLabel: 'Inferred',
    dot: 'bg-amber-400',
    classes: 'border-amber-400/30 bg-amber-400/10 text-amber-200',
    description: 'Deduced indirectly via seismology, spectroscopy, gravity harmonics, or theoretical physics models.',
  },
  unknown: {
    label: 'Unknown / Unmeasured',
    shortLabel: 'Unknown',
    dot: 'bg-slate-400',
    classes: 'border-slate-400/30 bg-slate-400/10 text-slate-200',
    description: 'No reliable measurement exists yet; NEBURION explicitly avoids fabricating values.',
  },
  artistic: {
    label: 'Artistic Representation',
    shortLabel: 'Artistic',
    dot: 'bg-violet-400',
    classes: 'border-violet-400/30 bg-violet-400/10 text-violet-200',
    description: 'Procedural visualization created for educational clarity where resolved imagery is unavailable.',
  },
};

export function EpistemicBadge({ status, compact = false, className = '' }: EpistemicBadgeProps) {
  const meta = EPISTEMIC_META[status];

  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] whitespace-nowrap ${meta.classes} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
      {compact ? meta.shortLabel : meta.label}
    </span>
  );
}
