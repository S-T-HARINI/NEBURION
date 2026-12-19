import React from 'react';
import type { MissionMilestone } from '@/types/celestial';
import { EpistemicBadge } from '@/components/ui/EpistemicBadge';

interface MissionTimelineProps {
  milestones: MissionMilestone[];
}

export function MissionTimeline({ milestones }: MissionTimelineProps) {
  return (
    <ol className="relative border-l border-[var(--glass-border-hover)] pl-5 space-y-4">
      {milestones.map((m) => (
        <li key={`${m.date}-${m.title}`} className="relative space-y-1">
          <span
            className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_8px_rgba(34,211,238,0.6)]"
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] text-[var(--accent-cyan)]">{m.date}</span>
            <h4 className="text-xs font-semibold text-white">{m.title}</h4>
            <EpistemicBadge status={m.status} compact />
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{m.description}</p>
        </li>
      ))}
    </ol>
  );
}
