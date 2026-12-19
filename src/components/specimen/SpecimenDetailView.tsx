'use client';

import React, { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Sparkles, ExternalLink, Layers, Globe } from 'lucide-react';
import type { CelestialObject } from '@/types/celestial';
import type { ScientificReference } from '@/types/scientific';
import type { SpecimenTab } from '@/types/simulation';
import { getInteriorModelForObject } from '@/lib/catalogue/interiors';
import { ROUTES } from '@/lib/routes';
import { SpecimenHeader } from './SpecimenHeader';
import { SpecimenPropertiesGrid } from './SpecimenPropertiesGrid';
import { SpecimenRelatedGraph } from './SpecimenRelatedGraph';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { EpistemicBadge } from '@/components/ui/EpistemicBadge';

const SpecimenStageScene = dynamic(
  () =>
    import('@/components/three/explorer/SpecimenStageScene').then(
      (mod) => mod.SpecimenStageScene,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-[var(--bg-navy)] font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
        Loading 3D Specimen...
      </div>
    ),
  },
);

const PlanetaryInteriorScene = dynamic(
  () =>
    import('@/components/three/labs/PlanetaryInteriorScene').then(
      (mod) => mod.PlanetaryInteriorScene,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-[var(--bg-navy)] font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
        Generating 3D Interior Cutaway...
      </div>
    ),
  },
);

const TABS: Array<{ id: SpecimenTab; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'structure', label: 'Structure' },
  { id: 'motion', label: 'Motion' },
  { id: 'properties', label: 'Scientific Properties' },
  { id: 'related', label: 'Related Objects' },
  { id: 'citations', label: 'Citations' },
];

interface SpecimenDetailViewProps {
  object: CelestialObject;
  related: CelestialObject[];
  references: ScientificReference[];
}

export function SpecimenDetailView({
  object,
  related,
  references,
}: SpecimenDetailViewProps) {
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('view') === 'interior' ? 'interior' : 'exterior';

  const [viewMode, setViewMode] = useState<'exterior' | 'interior'>(initialMode);
  const [cutawayAngleDeg, setCutawayAngleDeg] = useState(112);
  const [activeTab, setActiveTab] = useState<SpecimenTab>('overview');

  const interiorModel = useMemo(() => getInteriorModelForObject(object), [object]);
  const [selectedLayerId, setSelectedLayerId] = useState<string>(
    interiorModel.layers[0]?.id ?? '',
  );

  const activeLayer =
    interiorModel.layers.find((l) => l.id === selectedLayerId) ??
    interiorModel.layers[0];

  const openInterior = () => {
    setViewMode('interior');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 space-y-8">
      <SpecimenHeader object={object} onOpenInterior={openInterior} />

      {/* 3D Interactive Specimen Viewport + Exterior/Interior Toggle */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="relative h-[430px] lg:h-[490px] lg:col-span-3 overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-void)]">
          {viewMode === 'exterior' ? (
            <SpecimenStageScene object={object} />
          ) : (
            <PlanetaryInteriorScene
              model={interiorModel}
              selectedLayerId={activeLayer.id}
              cutawayAngleDeg={cutawayAngleDeg}
              onSelectLayer={setSelectedLayerId}
            />
          )}

          {/* Floating View Toggle Pill */}
          <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full border border-[var(--glass-border-hover)] bg-[#050914]/85 p-1 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setViewMode('exterior')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'exterior'
                  ? 'bg-[var(--accent-blue)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              Exterior 3D
            </button>
            <button
              type="button"
              onClick={() => setViewMode('interior')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'interior'
                  ? 'bg-[var(--accent-blue)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Interior Cutaway
            </button>
          </div>

          {/* Bottom viewport bar */}
          <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-[10px] text-[var(--text-muted)] backdrop-blur-md">
              {viewMode === 'interior'
                ? 'Click any shell or slice to inspect · Drag to rotate'
                : 'Drag to rotate · Scroll to zoom'}
            </div>

            {viewMode === 'interior' && (
              <label className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[var(--glass-border)] bg-[#050914]/85 px-3.5 py-1.5 backdrop-blur-md">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-cyan)]">
                  Cut {cutawayAngleDeg}°
                </span>
                <input
                  type="range"
                  min={55}
                  max={165}
                  value={cutawayAngleDeg}
                  onChange={(e) => setCutawayAngleDeg(Number(e.target.value))}
                  className="observatory-slider w-24 sm:w-32"
                  aria-label="Cutaway slice angle"
                />
              </label>
            )}
          </div>
        </div>

        {/* Right Side Panel: Executive Summary (Exterior) OR Interactive Layer Inspector (Interior) */}
        {viewMode === 'exterior' ? (
          <GlassPanel className="lg:col-span-2 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                Executive Summary
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">{object.summary}</p>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {object.overview}
              </p>
              <button
                type="button"
                onClick={() => setViewMode('interior')}
                className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--accent-cyan)]/35 bg-[var(--accent-cyan)]/10 px-4 py-2.5 text-xs font-medium text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/20 transition-colors"
              >
                <Layers className="h-4 w-4" />
                Slice Open 3D Interior ({interiorModel.layers.length} layers)
              </button>
            </div>

            <div
              className={`rounded-xl border p-3 text-xs leading-relaxed ${
                object.visualProfile.isArtisticRepresentation
                  ? 'border-violet-400/25 bg-violet-500/10 text-violet-100'
                  : 'border-cyan-400/20 bg-cyan-500/[0.06] text-cyan-100'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                <Sparkles className="h-3 w-3" />
                {object.visualProfile.isArtisticRepresentation
                  ? 'Artistic Representation'
                  : 'Procedural Scientific Visualization'}
              </span>
              <p className="mt-1 text-[11px] opacity-90">{object.visualProfile.representationNote}</p>
            </div>
          </GlassPanel>
        ) : (
          <GlassPanel className="lg:col-span-2 flex flex-col justify-between space-y-4 max-h-[490px] overflow-y-auto">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-cyan)]">
                  Interior Layers ({interiorModel.layers.length})
                </p>
                <Link
                  href={`${ROUTES.labInteriors}?body=${object.slug}`}
                  className="font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                >
                  Open in Lab →
                </Link>
              </div>

              <div className="space-y-1.5">
                {[...interiorModel.layers].reverse().map((layer) => {
                  const selected = layer.id === activeLayer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors ${
                        selected
                          ? 'border-[var(--accent-cyan)]/55 bg-[var(--accent-blue)]/18'
                          : 'border-[var(--glass-border)] bg-white/[0.025] hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="h-3 w-3 shrink-0 rounded-full border border-white/25"
                          style={{ backgroundColor: layer.color }}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-white">{layer.name}</p>
                          <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                            {layer.depthRangeKm}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[9px] uppercase text-[var(--text-muted)] ml-2">
                        {layer.state}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Layer Details */}
              <div className="rounded-xl border border-[var(--glass-border)] bg-white/[0.03] p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-white">{activeLayer.name}</h3>
                  <EpistemicBadge status={activeLayer.status} compact />
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {activeLayer.description}
                </p>
                <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
                  <div className="rounded-lg bg-black/30 px-2 py-1.5">
                    <span className="text-[var(--text-muted)] block">Temp</span>
                    <span className="text-white">{activeLayer.temperatureRange}</span>
                  </div>
                  <div className="rounded-lg bg-black/30 px-2 py-1.5">
                    <span className="text-[var(--text-muted)] block">Pressure</span>
                    <span className="text-white">{activeLayer.pressureRange}</span>
                  </div>
                  <div className="col-span-2 rounded-lg bg-black/30 px-2 py-1.5">
                    <span className="text-[var(--text-muted)] block">Composition</span>
                    <span className="text-white">{activeLayer.composition}</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-amber-200/80 border-t border-[var(--glass-border)] pt-2.5">
              <strong>Note:</strong> {interiorModel.uncertaintyNote}
            </p>
          </GlassPanel>
        )}
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-1.5 border-b border-[var(--glass-border)] pb-3">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-[var(--accent-blue)]/20 text-[var(--accent-cyan)] border border-[var(--accent-cyan)]/35'
                : 'text-[var(--text-secondary)] border border-transparent hover:bg-white/[0.05] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[200px]">
        {activeTab === 'overview' && (
          <GlassPanel className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-white">Scientific Overview</h2>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {object.overview}
            </p>
            {object.missionData && (
              <div className="mt-4 space-y-3 border-t border-[var(--glass-border)] pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                  Key Discoveries ({object.missionData.agency})
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--text-secondary)]">
                  {object.missionData.discoveries.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            )}
          </GlassPanel>
        )}

        {activeTab === 'structure' && (
          <GlassPanel className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-white">
                Structure & Composition
              </h2>
              <button
                type="button"
                onClick={openInterior}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-blue)] px-4 py-2 text-xs font-medium text-white hover:bg-[#3f7df5]"
              >
                <Layers className="h-3.5 w-3.5" />
                View 3D Interior Cutaway
              </button>
            </div>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {object.structureDescription}
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 pt-2">
              {interiorModel.layers.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => {
                    setSelectedLayerId(layer.id);
                    openInterior();
                  }}
                  className="rounded-xl border border-[var(--glass-border)] bg-white/[0.025] p-3 text-left hover:border-[var(--accent-cyan)]/45 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: layer.color }} />
                    <span className="text-xs font-semibold text-white truncate">{layer.name}</span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                    {layer.depthRangeKm}
                  </p>
                  <p className="mt-1 text-[11px] text-[var(--text-secondary)] line-clamp-2">
                    {layer.composition}
                  </p>
                </button>
              ))}
            </div>
          </GlassPanel>
        )}

        {activeTab === 'motion' && (
          <GlassPanel className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-white">Orbital & Rotational Motion</h2>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {object.motionDescription}
            </p>
            {object.orbitalElements && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4 font-mono text-xs tabular-nums">
                <div className="rounded-xl border border-[var(--glass-border)] bg-white/[0.025] p-3">
                  <p className="text-[10px] text-[var(--text-muted)]">Semi-major Axis</p>
                  <p className="mt-1 text-white">
                    {object.orbitalElements.a.toFixed(4)} {object.orbitalElements.isPlanetocentric ? 'km' : 'AU'}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--glass-border)] bg-white/[0.025] p-3">
                  <p className="text-[10px] text-[var(--text-muted)]">Eccentricity</p>
                  <p className="mt-1 text-white">{object.orbitalElements.e.toFixed(4)}</p>
                </div>
                <div className="rounded-xl border border-[var(--glass-border)] bg-white/[0.025] p-3">
                  <p className="text-[10px] text-[var(--text-muted)]">Inclination</p>
                  <p className="mt-1 text-white">{object.orbitalElements.i.toFixed(2)}°</p>
                </div>
                <div className="rounded-xl border border-[var(--glass-border)] bg-white/[0.025] p-3">
                  <p className="text-[10px] text-[var(--text-muted)]">Axial Tilt</p>
                  <p className="mt-1 text-white">{object.orbitalElements.axialTiltDeg.toFixed(2)}°</p>
                </div>
              </div>
            )}
          </GlassPanel>
        )}

        {activeTab === 'properties' && <SpecimenPropertiesGrid metrics={object.metrics} />}

        {activeTab === 'related' && <SpecimenRelatedGraph related={related} />}

        {activeTab === 'citations' && (
          <div className="space-y-3">
            {references.map((ref) => (
              <GlassPanel key={ref.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                    {ref.organization} · {ref.year}
                  </p>
                  <h3 className="text-sm font-medium text-white">{ref.title}</h3>
                  <p className="text-xs text-[var(--text-secondary)]">{ref.citation}</p>
                </div>
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--glass-border-hover)] px-3 py-1.5 text-xs text-[var(--accent-cyan)] hover:bg-white/5"
                  >
                    Source
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </GlassPanel>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
