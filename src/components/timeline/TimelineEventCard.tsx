import React from 'react';
import Link from 'next/link';
import { OBJECT_BY_SLUG } from '@/data';
import { ROUTES } from '@/lib/routes';
import type { TimelineEvent } from '@/types/exploration';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { EpistemicBadge } from '@/components/ui/EpistemicBadge';

interface TimelineEventCardProps {
  event: TimelineEvent;
}

export function TimelineEventCard({ event }: TimelineEventCardProps) {
  const related = event.relatedSlugs
    .map((slug) => OBJECT_BY_SLUG[slug])
    .filter(Boolean);

  return (
    <GlassPanel variant="strong" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: event.accentColor }}
          />
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
            {event.epochLabel} · {event.timeAgoLabel}
          </span>
        </div>
        <EpistemicBadge status={event.status} compact />
      </div>

      <div className="space-y-2">
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-white">
          {event.title}
        </h2>
        <p className="text-sm font-medium text-[var(--text-primary)]">{event.summary}</p>
        <p className="text-xs md:text-sm leading-relaxed text-[var(--text-secondary)]">
          {event.details}
        </p>
      </div>

      {(event.redshiftLabel || event.temperatureLabel) && (
        <div className="flex flex-wrap gap-3 font-mono text-xs">
          {event.redshiftLabel && (
            <div className="rounded-lg border border-[var(--glass-border)] bg-white/[0.03] px-3 py-1.5">
              <span className="text-[var(--text-muted)]">Redshift: </span>
              <span className="text-white">{event.redshiftLabel}</span>
            </div>
          )}
          {event.temperatureLabel && (
            <div className="rounded-lg border border-[var(--glass-border)] bg-white/[0.03] px-3 py-1.5">
              <span className="text-[var(--text-muted)]">Cosmic Temp: </span>
              <span className="text-white">{event.temperatureLabel}</span>
            </div>
          )}
        </div>
      )}

      {related.length > 0 && (
        <div className="border-t border-[var(--glass-border)] pt-4 space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Related Specimens
          </p>
          <div className="flex flex-wrap gap-2">
            {related.map((obj) => (
              <Link
                key={obj.id}
                href={ROUTES.object(obj.slug)}
                className="rounded-full border border-[var(--glass-border-hover)] bg-white/[0.04] px-3 py-1 text-xs text-[var(--text-primary)] hover:border-[var(--accent-cyan)]/50 hover:bg-white/[0.08]"
              >
                {obj.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </GlassPanel>
  );
}
