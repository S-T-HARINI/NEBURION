'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { CATEGORY_LABELS, INTERIOR_BY_SLUG, OBJECT_BY_ID } from '@/data';
import { getRelatedObjects } from '@/lib/catalogue/relations';
import { ROUTES } from '@/lib/routes';
import { useUniverseStore } from '@/store/useUniverseStore';
import { EpistemicBadge } from '@/components/ui/EpistemicBadge';
import { MetricReadout } from '@/components/ui/MetricReadout';

export function ScientificPanel() {
  const selectedId = useUniverseStore((s) => s.selectedObjectId);
  const inspectorOpen = useUniverseStore((s) => s.inspectorOpen);
  const setInspectorOpen = useUniverseStore((s) => s.setInspectorOpen);
  const focusObject = useUniverseStore((s) => s.focusObject);

  const object = selectedId ? OBJECT_BY_ID[selectedId] : null;
  const related = object ? getRelatedObjects(object) : [];
  const hasInterior = object ? Boolean(INTERIOR_BY_SLUG[object.slug]) : false;

  return (
    <AnimatePresence>
      {inspectorOpen && object && (
        <motion.aside
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 32 }}
          transition={{ duration: 0.24 }}
          className="glass-panel-strong fixed top-20 right-4 bottom-20 z-30 flex w-[calc(100%-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl"
          aria-label={`${object.name} scientific dossier`}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[var(--glass-border)] p-4">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                  {CATEGORY_LABELS[object.category]}
                </span>
                {object.visualProfile.isArtisticRepresentation && (
                  <EpistemicBadge status="artistic" compact />
                )}
              </div>
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)] leading-tight">
                {object.name}
              </h2>
              {object.designation && (
                <p className="font-mono text-[11px] text-[var(--text-muted)]">{object.designation}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setInspectorOpen(false)}
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-white/10 hover:text-white"
              aria-label="Close scientific panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{object.summary}</p>

            {object.visualProfile.isArtisticRepresentation && (
              <div className="rounded-xl border border-violet-400/25 bg-violet-500/10 p-3 text-[11px] leading-relaxed text-violet-100">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-violet-300">
                  <Sparkles className="h-3 w-3" />
                  Visualization Notice
                </span>
                <p className="mt-1">{object.visualProfile.representationNote}</p>
              </div>
            )}

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-2">
              {object.metrics.diameter && <MetricReadout metric={object.metrics.diameter} compact />}
              {object.metrics.mass && <MetricReadout metric={object.metrics.mass} compact />}
              {object.metrics.temperature && <MetricReadout metric={object.metrics.temperature} compact />}
              {object.metrics.gravity && <MetricReadout metric={object.metrics.gravity} compact />}
              {object.metrics.orbitalPeriod && <MetricReadout metric={object.metrics.orbitalPeriod} compact />}
              {object.metrics.distanceFromEarth && (
                <MetricReadout metric={object.metrics.distanceFromEarth} compact />
              )}
            </div>

            {/* Related Bodies */}
            {related.length > 0 && (
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Related Destinations
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {related.slice(0, 6).map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => {
                        const d = Math.max(6, rel.visualProfile.radiusScale * 4.4);
                        focusObject(rel.id, rel.explorerPosition, [d * 0.45, d * 0.42, d]);
                      }}
                      className="rounded-full border border-[var(--glass-border)] bg-white/[0.04] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-cyan)]/50 hover:text-white transition-colors"
                    >
                      {rel.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t border-[var(--glass-border)] p-3 flex items-center gap-2">
            <Link
              href={ROUTES.object(object.slug)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-blue)] px-3 py-2 text-xs font-medium text-white hover:bg-[#3f7df5] transition-colors"
            >
              Full Specimen Dossier
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {hasInterior && (
              <Link
                href={`${ROUTES.labInteriors}?body=${object.slug}`}
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--glass-border-hover)] bg-white/5 px-3 py-2 text-xs text-[var(--text-primary)] hover:bg-white/10"
                title="Open Planetary Interior Explorer"
              >
                <Layers className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                Interior
              </Link>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
