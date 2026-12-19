import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CATEGORY_LABELS } from '@/data';
import { ROUTES } from '@/lib/routes';
import type { CelestialObject } from '@/types/celestial';
import { EpistemicBadge } from '@/components/ui/EpistemicBadge';

interface ObjectCardProps {
  object: CelestialObject;
}

export function ObjectCard({ object }: ObjectCardProps) {
  const keyMetric =
    object.metrics.distanceFromEarth ??
    object.metrics.semiMajorAxis ??
    object.metrics.diameter ??
    object.metrics.mass;

  return (
    <Link
      href={ROUTES.object(object.slug)}
      className="group glass-panel flex flex-col justify-between rounded-2xl p-5 transition-all hover:border-[var(--glass-border-hover)] hover:-translate-y-0.5"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className="h-9 w-9 shrink-0 rounded-full border border-white/15 shadow-lg"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${object.visualProfile.accentColor}, ${object.visualProfile.primaryColor} 55%, ${object.visualProfile.secondaryColor})`,
              }}
              aria-hidden="true"
            />
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                {CATEGORY_LABELS[object.category]}
              </p>
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] leading-tight group-hover:text-white">
                {object.name}
              </h3>
            </div>
          </div>

          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-cyan)]" />
        </div>

        <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
          {object.summary}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--glass-border)] pt-3">
        {keyMetric && keyMetric.value !== null ? (
          <div className="font-mono text-[10px] text-[var(--text-muted)] tabular-nums">
            <span className="uppercase tracking-[0.1em]">{keyMetric.label}: </span>
            <span className="text-[var(--text-primary)]">
              {keyMetric.value} {keyMetric.unit ?? ''}
            </span>
          </div>
        ) : (
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            {object.designation ?? 'Specimen'}
          </span>
        )}

        <div className="flex items-center gap-1.5">
          {object.featured && (
            <Sparkles className="h-3 w-3 text-[var(--accent-gold)]" aria-label="Featured object" />
          )}
          {object.visualProfile.isArtisticRepresentation && (
            <EpistemicBadge status="artistic" compact />
          )}
        </div>
      </div>
    </Link>
  );
}
