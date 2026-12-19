'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Sparkles, ExternalLink } from 'lucide-react';
import type { CelestialObject } from '@/types/celestial';
import type { ScientificReference } from '@/types/scientific';
import type { SpecimenTab } from '@/types/simulation';
import { SpecimenHeader } from './SpecimenHeader';
import { SpecimenPropertiesGrid } from './SpecimenPropertiesGrid';
import { SpecimenRelatedGraph } from './SpecimenRelatedGraph';
import { GlassPanel } from '@/components/ui/GlassPanel';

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
  const [activeTab, setActiveTab] = useState<SpecimenTab>('overview');

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 space-y-8">
      <SpecimenHeader object={object} />

      {/* 3D Interactive Specimen Viewport */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="relative h-[400px] lg:h-[460px] lg:col-span-3 overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-void)]">
          <SpecimenStageScene object={object} />
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/10 bg-black/55 px-3 py-1 font-mono text-[10px] text-[var(--text-muted)] backdrop-blur-md">
            Drag to rotate · Scroll to zoom
          </div>
        </div>

        <GlassPanel className="lg:col-span-2 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
              Executive Summary
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">{object.summary}</p>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {object.overview}
            </p>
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
          <GlassPanel className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-white">Structure & Composition</h2>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {object.structureDescription}
            </p>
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
