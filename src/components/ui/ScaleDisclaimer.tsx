'use client';

import React, { useState } from 'react';
import { Info, ChevronDown, ChevronUp } from 'lucide-react';
import type { ScaleMode } from '@/types/simulation';

interface ScaleDisclaimerProps {
  mode?: ScaleMode;
  context?: 'solar-system' | 'explorer' | 'lab';
  defaultExpanded?: boolean;
  className?: string;
}

const MODE_DESCRIPTIONS: Record<ScaleMode, string> = {
  observatory:
    'Compressed power-law distance scale (r = 10 + 18 × AU^0.42) and non-linear body radii so inner and outer worlds remain simultaneously inspectable. True heliocentric distances and velocities shown in readouts are unscaled.',
  logarithmic:
    'Logarithmic heliocentric distance compression (r = 8 + 26 × ln(1 + 2.2 × AU)) highlighting orbital hierarchy across five orders of magnitude. Planetary sizes remain enlarged relative to orbital spans.',
  proportional:
    'True relative orbital radii (22 scene units per AU) using J2000 Keplerian semi-major axes. Planetary spheres are still minimally inflated so they stay clickable and visible against the vast interplanetary void.',
};

export function ScaleDisclaimer({
  mode = 'observatory',
  context = 'solar-system',
  defaultExpanded = false,
  className = '',
}: ScaleDisclaimerProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const summary =
    context === 'explorer'
      ? 'Not to physical scale · Schematic cosmic map'
      : context === 'lab'
        ? 'Educational simulation · Simplified physical model'
        : `Compressed scale (${mode}) · Not to visual scale`;

  return (
    <div
      className={`rounded-xl border border-amber-400/20 bg-amber-400/[0.05] text-amber-100/90 backdrop-blur-md ${className}`}
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[11px] font-mono tracking-[0.08em] hover:bg-amber-400/[0.04] rounded-xl transition-colors"
        aria-expanded={expanded}
      >
        <span className="inline-flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 shrink-0 text-amber-300" />
          <span>{summary}</span>
        </span>
        {expanded ? (
          <ChevronUp className="h-3.5 w-3.5 shrink-0 text-amber-300/80" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-amber-300/80" />
        )}
      </button>
      {expanded && (
        <div className="border-t border-amber-400/15 px-3 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          {context === 'explorer'
            ? 'In reality, neighboring stars sit tens of thousands of times farther apart than planets, and galaxies span millions of light-years. Cosmic Explorer arranges destinations into a navigable 3D atlas while reporting verified physical distances in every object dossier.'
            : context === 'lab'
              ? 'Interactive labs use documented analytical and numerical approximations so core astrophysical relationships can be explored smoothly in real time. See Methodology for assumptions and limits.'
              : MODE_DESCRIPTIONS[mode]}
        </div>
      )}
    </div>
  );
}
