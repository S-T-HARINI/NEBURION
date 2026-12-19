'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { INTERIOR_BY_SLUG, PLANETARY_INTERIORS } from '@/data/interiors';
import { useLabStore } from '@/store/useLabStore';
import { ROUTES } from '@/lib/routes';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { EpistemicBadge } from '@/components/ui/EpistemicBadge';
import { ScaleDisclaimer } from '@/components/ui/ScaleDisclaimer';

const PlanetaryInteriorScene = dynamic(
  () =>
    import('@/components/three/labs/PlanetaryInteriorScene').then(
      (mod) => mod.PlanetaryInteriorScene,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-[var(--bg-navy)] font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
        Loading 3D Cutaway Model...
      </div>
    ),
  },
);

export function InteriorExplorerView() {
  const params = useSearchParams();
  const bodyParam = params.get('body');

  const bodySlug = useLabStore((s) => s.interiorBodySlug);
  const selectedLayerId = useLabStore((s) => s.selectedLayerId);
  const cutawayAngleDeg = useLabStore((s) => s.cutawayAngleDeg);
  const setBodySlug = useLabStore((s) => s.setInteriorBodySlug);
  const setSelectedLayerId = useLabStore((s) => s.setSelectedLayerId);
  const setCutawayAngleDeg = useLabStore((s) => s.setCutawayAngleDeg);

  useEffect(() => {
    if (bodyParam && INTERIOR_BY_SLUG[bodyParam]) {
      setBodySlug(bodyParam);
    }
  }, [bodyParam, setBodySlug]);

  const model = INTERIOR_BY_SLUG[bodySlug] ?? PLANETARY_INTERIORS[0];
  const activeLayer =
    model.layers.find((l) => l.id === selectedLayerId) ?? model.layers[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 space-y-8">
      <header className="space-y-3">
        <Link
          href={ROUTES.labs}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Labs
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-white">
            Planetary Interior Explorer
          </h1>
          <EpistemicBadge status="inferred" />
        </div>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
          Inspect cross-sectional internal structures derived from seismology, gravity harmonics, and magnetic induction.
        </p>
      </header>

      {/* Body selector pills */}
      <div className="flex flex-wrap gap-2">
        {PLANETARY_INTERIORS.map((m) => (
          <button
            key={m.objectSlug}
            type="button"
            onClick={() => setBodySlug(m.objectSlug)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
              model.objectSlug === m.objectSlug
                ? 'border-[var(--accent-cyan)]/50 bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                : 'border-[var(--glass-border)] bg-white/[0.03] text-[var(--text-secondary)] hover:text-white'
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* 3D Cross-section */}
        <div className="lg:col-span-3 space-y-3">
          <div className="relative h-[420px] overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-void)]">
            <PlanetaryInteriorScene
              model={model}
              selectedLayerId={activeLayer.id}
              cutawayAngleDeg={cutawayAngleDeg}
              onSelectLayer={setSelectedLayerId}
            />
          </div>

          <GlassPanel className="flex flex-wrap items-center justify-between gap-4 py-3.5">
            <label className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
              <span className="font-mono uppercase tracking-[0.14em] text-[10px]">
                Cutaway Angle: {cutawayAngleDeg}°
              </span>
              <input
                type="range"
                min={55}
                max={165}
                value={cutawayAngleDeg}
                onChange={(e) => setCutawayAngleDeg(Number(e.target.value))}
                className="observatory-slider w-40"
              />
            </label>
            <ScaleDisclaimer context="lab" />
          </GlassPanel>
        </div>

        {/* Layer Inspector */}
        <div className="lg:col-span-2 space-y-4">
          <GlassPanel className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Internal Layers · R = {model.radiusKm.toLocaleString()} km
              </p>
              <Link
                href={ROUTES.object(model.objectSlug)}
                className="font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
              >
                Open Dossier →
              </Link>
            </div>
            <div className="space-y-1.5">
              {[...model.layers].reverse().map((layer) => {
                const selected = activeLayer.id === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedLayerId(layer.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-colors ${
                      selected
                        ? 'border-[var(--accent-cyan)]/50 bg-[var(--accent-blue)]/15'
                        : 'border-[var(--glass-border)] bg-white/[0.02] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-3 w-3 rounded-full shrink-0 border border-white/25"
                        style={{ backgroundColor: layer.color }}
                      />
                      <div>
                        <p className="text-xs font-medium text-white">{layer.name}</p>
                        <p className="font-mono text-[10px] text-[var(--text-muted)]">
                          {layer.depthRangeKm}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      {layer.state}
                    </span>
                  </button>
                );
              })}
            </div>
          </GlassPanel>

          <GlassPanel className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-semibold text-white">
                {activeLayer.name}
              </h2>
              <EpistemicBadge status={activeLayer.status} compact />
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {activeLayer.description}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="rounded-lg border border-[var(--glass-border)] bg-white/[0.02] p-2.5">
                <p className="text-[9px] uppercase text-[var(--text-muted)]">Temperature</p>
                <p className="mt-0.5 text-white">{activeLayer.temperatureRange}</p>
              </div>
              <div className="rounded-lg border border-[var(--glass-border)] bg-white/[0.02] p-2.5">
                <p className="text-[9px] uppercase text-[var(--text-muted)]">Pressure</p>
                <p className="mt-0.5 text-white">{activeLayer.pressureRange}</p>
              </div>
              <div className="col-span-2 rounded-lg border border-[var(--glass-border)] bg-white/[0.02] p-2.5">
                <p className="text-[9px] uppercase text-[var(--text-muted)]">Composition</p>
                <p className="mt-0.5 text-white">{activeLayer.composition}</p>
              </div>
            </div>
            <p className="text-[11px] leading-relaxed text-amber-200/80 border-t border-[var(--glass-border)] pt-2.5">
              <strong>Model Uncertainty:</strong> {model.uncertaintyNote}
            </p>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
