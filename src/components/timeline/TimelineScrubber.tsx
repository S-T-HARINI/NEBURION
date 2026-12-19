'use client';

import React from 'react';
import type { TimelineEvent } from '@/types/exploration';

interface TimelineScrubberProps {
  events: TimelineEvent[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function TimelineScrubber({ events, activeIndex, onSelect }: TimelineScrubberProps) {
  return (
    <div className="space-y-4">
      <input
        type="range"
        min={0}
        max={events.length - 1}
        step={1}
        value={activeIndex}
        onChange={(e) => onSelect(Number(e.target.value))}
        className="observatory-slider w-full"
        aria-label="Scrub cosmic timeline epoch"
      />
      <div className="flex gap-1.5 overflow-x-auto pb-2">
        {events.map((ev, idx) => (
          <button
            key={ev.id}
            type="button"
            onClick={() => onSelect(idx)}
            className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${
              idx === activeIndex
                ? 'border-[var(--accent-cyan)]/60 bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                : 'border-[var(--glass-border)] bg-white/[0.03] text-[var(--text-muted)] hover:text-white'
            }`}
          >
            {ev.epochLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
