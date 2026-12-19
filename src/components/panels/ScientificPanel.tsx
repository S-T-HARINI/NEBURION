'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { CATEGORY_LABELS, OBJECT_BY_ID } from '@/data';
import { getRelatedObjects } from '@/lib/catalogue/relations';
import { getInteriorModelForObject } from '@/lib/catalogue/interiors';
import { ROUTES } from '@/lib/routes';
import { useUniverseStore } from '@/store/useUniverseStore';
import { EpistemicBadge } from '@/components/ui/EpistemicBadge';
import { MetricReadout } from '@/components/ui/MetricReadout';

export function ScientificPanel() {
  const selectedId = useUniverseStore((s) => s.selectedObjectId);
  const inspectorOpen = useUniverseStore((s) => s.inspectorOpen);
  const setInspectorOpen = useUniverseStore((s) => s.setInspectorOpen);
  const focusObject = useUniverseStore((s) => s.focusObject);

  const [panelTab, setPanelTab] = useState<'overview' | 'interior'>('overview');
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);

  const object = selectedId ? OBJECT_BY_ID[selectedId] : null;
  const related = object ? getRelatedObjects(object) : [];
  const interior = useMemo(
    () => (object ? getInteriorModelForObject(object) : null),
    [object],
  );
  const activeLayer = interior
    ? interior.layers.find((l) => l.id === selectedLayerId) ?? interior.layers[0]
    : null;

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
          <div className="border-b border-[var(--glass-border)] p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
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

            {/* Panel Tab Toggle */}
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--glass-border)] bg-white/[0.03] p-1">
              <button
                type="button"
                onClick={() => setPanelTab('overview')}
                className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  panelTab === 'overview'
                    ? 'bg-[var(--accent-blue)]/25 text-[var(--accent-cyan)]'
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => setPanelTab('interior')}
                className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  panelTab === 'interior'
                    ? 'bg-[var(--accent-blue)]/25 text-[var(--accent-cyan)]'
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                <Layers className="h-3 w-3" />
                Interior ({interior?.layers.length ?? 0})
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {panelTab === 'overview' ? (
              <>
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
              </>
            ) : (
              interior &&
              activeLayer && (
                <div className="space-y-3">
                  {/* Interactive Concentric SVG Cross-Section */}
                  <div className="flex justify-center py-1">
                    <svg
                      viewBox="0 0 180 180"
                      className="h-40 w-40"
                      aria-label={`${object.name} concentric interior diagram`}
                    >
                      {[...interior.layers]
                        .sort((a, b) => b.outerRadiusFraction - a.outerRadiusFraction)
                        .map((layer) => {
                          const selected = layer.id === activeLayer.id;
                          return (
                            <circle
                              key={layer.id}
                              cx="90"
                              cy="90"
                              r={Math.max(8, layer.outerRadiusFraction * 78)}
                              fill={layer.color}
                              stroke={selected ? '#ffffff' : 'rgba(255,255,255,0.2)'}
                              strokeWidth={selected ? 2.5 : 0.8}
                              className="cursor-pointer transition-opacity"
                              opacity={selected ? 1 : 0.82}
                              onClick={() => setSelectedLayerId(layer.id)}
                            />
                          );
                        })}
                      {/* Clean quadrant cutaway shading cue */}
                      <path
                        d="M 90 90 L 90 12 A 78 78 0 0 1 168 90 Z"
                        fill="rgba(3,5,10,0.42)"
                        pointerEvents="none"
                      />
                    </svg>
                  </div>

                  {/* Clickable Layer Chips */}
                  <div className="space-y-1.5">
                    {[...interior.layers].reverse().map((layer) => {
                      const selected = layer.id === activeLayer.id;
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          onClick={() => setSelectedLayerId(layer.id)}
                          className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-2 text-left transition-colors ${
                            selected
                              ? 'border-[var(--accent-cyan)]/55 bg-[var(--accent-blue)]/18'
                              : 'border-[var(--glass-border)] bg-white/[0.025] hover:bg-white/[0.06]'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/25"
                              style={{ backgroundColor: layer.color }}
                            />
                            <span className="truncate text-[11px] font-medium text-white">
                              {layer.name}
                            </span>
                          </div>
                          <span className="shrink-0 font-mono text-[9px] text-[var(--text-muted)] ml-2">
                            {layer.state}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border border-[var(--glass-border)] bg-white/[0.03] p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">{activeLayer.name}</span>
                      <EpistemicBadge status={activeLayer.status} compact />
                    </div>
                    <p className="font-mono text-[10px] text-[var(--accent-cyan)]">
                      {activeLayer.depthRangeKm} · {activeLayer.temperatureRange}
                    </p>
                    <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                      {activeLayer.description}
                    </p>
                  </div>

                  <p className="text-[10px] leading-relaxed text-amber-200/80">
                    {interior.uncertaintyNote}
                  </p>
                </div>
              )
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t border-[var(--glass-border)] p-3 flex items-center gap-2">
            <Link
              href={ROUTES.object(object.slug)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-blue)] px-3 py-2 text-xs font-medium text-white hover:bg-[#3f7df5] transition-colors"
            >
              Specimen Dossier
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`${ROUTES.object(object.slug)}?view=interior`}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan)]/10 px-3 py-2 text-xs font-medium text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/20 transition-colors"
              title="Open full interactive 3D interior cutaway"
            >
              <Layers className="h-3.5 w-3.5" />
              3D Cutaway
            </Link>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
