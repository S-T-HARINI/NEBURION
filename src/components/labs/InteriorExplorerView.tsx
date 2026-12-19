'use client';

import React, { useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { CATEGORY_LABELS, CELESTIAL_OBJECTS, OBJECT_BY_SLUG } from '@/data';
import { PLANETARY_INTERIORS } from '@/data/interiors';
import { getInteriorModelForObject } from '@/lib/catalogue/interiors';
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

const QUICK_SLUGS = [
  'earth',
  'mars',
  'moon',
  'jupiter',
  'saturn',
  'europa',
  'sun',
  'sagittarius-a-star',
  'orion-nebula',
  'milky-way',
  'jwst',
];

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
    if (bodyParam && OBJECT_BY_SLUG[bodyParam]) {
      setBodySlug(bodyParam);
    }
  }, [bodyParam, setBodySlug]);

  const activeObject = OBJECT_BY_SLUG[bodySlug] ?? OBJECT_BY_SLUG['earth'];
  const model = useMemo(
    () => (activeObject ? getInteriorModelForObject(activeObject) : PLANETARY_INTERIORS[0]),
    [activeObject],
  );
  const activeLayer =
    model.layers.find((l) => l.id === selectedLayerId) ?? model.layers[0];

  const sortedObjects = useMemo(
    () => [...CELESTIAL_OBJECTS].sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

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
            Interior Cutaway Explorer
          </h1>
          <EpistemicBadge status="inferred" />
        </div>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
          Inspect cross-sectional internal structures for all {CELESTIAL_OBJECTS.length} NEBURION objects—planets, moons, stars, black holes, nebulae, galaxies, and spacecraft.
        </p>
      </header>

      {/* Selector Bar: Quick Pills + All 60 Objects Dropdown */}
      <div className="flex flex-wrap items-center gap-2">
        {QUICK_SLUGS.map((slug) => {
          const obj = OBJECT_BY_SLUG[slug];
          if (!obj) return null;
          return (
            <button
              key={slug}
              type="button"
              onClick={() => setBodySlug(slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                model.objectSlug === slug
                  ? 'border-[var(--accent-cyan)]/50 bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                  : 'border-[var(--glass-border)] bg-white/[0.03] text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              {obj.name}
            </button>
          );
        })}

        <select
          value={model.objectSlug}
          onChange={(e) => setBodySlug(e.target.value)}
          className="rounded-full border border-[var(--glass-border-hover)] bg-[#070c1b] px-4 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none"
          aria-label="Select any celestial object interior"
        >
          {sortedObjects.map((obj) => (
            <option key={obj.id} value={obj.slug}>
              {obj.name} ({CATEGORY_LABELS[obj.category]})
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* 3D Cross-section */}
        <div className="lg:col-span-3 space-y-3">
          <div className="relative h-[430px] overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-void)]">
            <PlanetaryInteriorScene
              model={model}
              selectedLayerId={activeLayer.id}
              cutawayAngleDeg={cutawayAngleDeg}
              onSelectLayer={setSelectedLayerId}
            />
            <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-cyan)] backdrop-blur-md">
              {model.name} · {model.layers.length} layers
            </div>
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
                Layers · R = {model.radiusKm.toLocaleString()} {model.radiusUnit ?? 'km'}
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
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-3 w-3 rounded-full shrink-0 border border-white/25"
                        style={{ backgroundColor: layer.color }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-white">{layer.name}</p>
                        <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                          {layer.depthRangeKm}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 ml-2 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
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
