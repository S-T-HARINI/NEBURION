import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Orbit, Layers } from 'lucide-react';
import { CATEGORY_LABELS } from '@/data';
import { ROUTES } from '@/lib/routes';
import type { CelestialObject } from '@/types/celestial';
import { EpistemicBadge } from '@/components/ui/EpistemicBadge';

interface SpecimenHeaderProps {
  object: CelestialObject;
  onOpenInterior?: () => void;
}

export function SpecimenHeader({ object, onOpenInterior }: SpecimenHeaderProps) {
  const inSolarSystem = Boolean(object.orbitalElements && object.orbitalElements.parentId === 'sun');

  return (
    <div className="flex flex-col gap-4 border-b border-[var(--glass-border)] pb-6 md:flex-row md:items-end md:justify-between">
      <div className="space-y-2.5">
        <Link
          href={ROUTES.catalogue}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Catalogue
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[var(--accent-cyan)]/30 bg-[var(--accent-cyan)]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
            {CATEGORY_LABELS[object.category]}
          </span>
          {object.designation && (
            <span className="font-mono text-xs text-[var(--text-muted)]">{object.designation}</span>
          )}
          <EpistemicBadge
            status={object.visualProfile.isArtisticRepresentation ? 'artistic' : 'verified'}
            compact
          />
        </div>

        <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
          {object.name}
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-[var(--text-secondary)]">
          {object.subtitle}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {(inSolarSystem || object.id === 'sun') && (
          <Link
            href={ROUTES.solarSystem}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border-hover)] bg-white/5 px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-white/10"
          >
            <Orbit className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            View in Solar System
          </Link>
        )}
        {onOpenInterior ? (
          <button
            type="button"
            onClick={onOpenInterior}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-blue)] px-4 py-2 text-xs font-medium text-white hover:bg-[#3f7df5] transition-colors"
          >
            <Layers className="h-3.5 w-3.5" />
            Explore Interior Cutaway
          </button>
        ) : (
          <Link
            href={`${ROUTES.labInteriors}?body=${object.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-blue)] px-4 py-2 text-xs font-medium text-white hover:bg-[#3f7df5] transition-colors"
          >
            <Layers className="h-3.5 w-3.5" />
            Explore Interior Cutaway
          </Link>
        )}
      </div>
    </div>
  );
}
