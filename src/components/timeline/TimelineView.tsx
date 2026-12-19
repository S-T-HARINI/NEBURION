'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { COSMIC_TIMELINE } from '@/data/timeline';
import { useLabStore } from '@/store/useLabStore';
import { TimelineScrubber } from './TimelineScrubber';
import { TimelineEventCard } from './TimelineEventCard';

export function TimelineView() {
  const index = useLabStore((s) => s.timelineIndex);
  const setIndex = useLabStore((s) => s.setTimelineIndex);
  const active = COSMIC_TIMELINE[index] ?? COSMIC_TIMELINE[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 space-y-8">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-cyan)]">
          13.787 Billion Years · Planck 2018 Baseline
        </p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-white">
          Cosmic Timeline
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-[var(--text-secondary)]">
          Trace major epochs from the earliest extrapolated moments of spacetime through galaxy assembly, planetary birth, and humanity’s space age.
        </p>
      </header>

      <TimelineScrubber
        events={COSMIC_TIMELINE}
        activeIndex={index}
        onSelect={setIndex}
      />

      <TimelineEventCard event={active} />

      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex(Math.max(0, index - 1))}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] px-4 py-2 text-xs text-white hover:bg-white/10 disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous Epoch
        </button>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {index + 1} / {COSMIC_TIMELINE.length}
        </span>
        <button
          type="button"
          disabled={index >= COSMIC_TIMELINE.length - 1}
          onClick={() => setIndex(Math.min(COSMIC_TIMELINE.length - 1, index + 1))}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] px-4 py-2 text-xs text-white hover:bg-white/10 disabled:opacity-35"
        >
          Next Epoch
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
