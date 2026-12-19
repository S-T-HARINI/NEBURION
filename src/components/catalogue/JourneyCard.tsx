import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import type { ExplorationJourney } from '@/types/exploration';
import { ROUTES } from '@/lib/routes';

interface JourneyCardProps {
  journey: ExplorationJourney;
}

export function JourneyCard({ journey }: JourneyCardProps) {
  const firstSlug = journey.stops[0]?.slug ?? 'sun';

  return (
    <Link
      href={ROUTES.object(firstSlug)}
      className="group glass-panel flex flex-col justify-between rounded-2xl p-5 transition-all hover:border-[var(--glass-border-hover)]"
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span
            className="h-2 w-8 rounded-full"
            style={{ backgroundColor: journey.themeColor }}
          />
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
            <Clock className="h-3 w-3" />
            {journey.estimatedMinutes} min · {journey.stops.length} stops
          </span>
        </div>
        <h3 className="font-display text-base font-semibold text-[var(--text-primary)] group-hover:text-white">
          {journey.title}
        </h3>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {journey.description}
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs font-medium text-[var(--accent-cyan)]">
        <span>Begin at {journey.stops[0]?.caption}</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
