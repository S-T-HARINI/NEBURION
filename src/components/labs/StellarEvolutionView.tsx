'use client';

import React, { useMemo } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLabStore } from '@/store/useLabStore';
import { computeStellarEvolution } from '@/lib/physics/stellar-evolution';
import { formatDurationYears, formatScientific } from '@/lib/physics/units';
import { ROUTES } from '@/lib/routes';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { EpistemicBadge } from '@/components/ui/EpistemicBadge';
import { ScaleDisclaimer } from '@/components/ui/ScaleDisclaimer';
import { HRDiagramChart } from './HRDiagramChart';

const StellarEvolutionScene = dynamic(
  () =>
    import('@/components/three/labs/StellarEvolutionScene').then(
      (mod) => mod.StellarEvolutionScene,
    ),
  { ssr: false },
);

const MASS_PRESETS = [
  { label: '0.2 M☉ (Red Dwarf)', value: 0.2 },
  { label: '1.0 M☉ (Sun-like)', value: 1.0 },
  { label: '3.0 M☉ (A/B Star)', value: 3.0 },
  { label: '12 M☉ (Neutron Star)', value: 12 },
  { label: '28 M☉ (Black Hole)', value: 28 },
];

export function StellarEvolutionView() {
  const mass = useLabStore((s) => s.stellarMassSolar);
  const ageFraction = useLabStore((s) => s.stellarAgeFraction);
  const setMass = useLabStore((s) => s.setStellarMassSolar);
  const setAgeFraction = useLabStore((s) => s.setStellarAgeFraction);

  const model = useMemo(() => computeStellarEvolution(mass), [mass]);

  const currentPoint = useMemo(() => {
    let best = model.track[0];
    let minDiff = Math.abs(best.ageFraction - ageFraction);
    for (const pt of model.track) {
      const d = Math.abs(pt.ageFraction - ageFraction);
      if (d <= minDiff) {
        minDiff = d;
        best = pt;
      }
    }
    return best;
  }, [model, ageFraction]);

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
            Stellar Evolution Lab
          </h1>
          <EpistemicBadge status="inferred" />
        </div>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
          Initial mass determines how fast a star burns nuclear fuel and whether it ends as a white dwarf, neutron star, or black hole.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {MASS_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setMass(p.value)}
            className={`rounded-full px-3.5 py-1.5 text-xs border transition-colors ${
              Math.abs(mass - p.value) < 0.05
                ? 'border-[var(--accent-gold)]/60 bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]'
                : 'border-[var(--glass-border)] bg-white/[0.03] text-[var(--text-secondary)] hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="relative h-[360px] overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-void)]">
            <StellarEvolutionScene currentPoint={currentPoint} remnant={model.remnant} />
            <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cyan)] backdrop-blur-md">
              {currentPoint.stage}
            </div>
          </div>

          <GlassPanel className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[var(--text-muted)]">INITIAL MASS</span>
                <span className="text-[var(--accent-gold)]">{mass.toFixed(1)} M☉ ({model.spectralClass})</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={40}
                step={0.1}
                value={mass}
                onChange={(e) => setMass(Number(e.target.value))}
                className="observatory-slider w-full"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[var(--text-muted)]">EVOLUTIONARY STAGE</span>
                <span className="text-[var(--accent-cyan)]">{Math.round(ageFraction * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={ageFraction}
                onChange={(e) => setAgeFraction(Number(e.target.value))}
                className="observatory-slider w-full"
              />
            </div>

            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {currentPoint.description}
            </p>
          </GlassPanel>
        </div>

        <div className="space-y-4">
          <GlassPanel className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-white">
                Hertzsprung–Russell Track
              </h2>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                End state: {model.remnant}
              </span>
            </div>
            <HRDiagramChart track={model.track} currentPoint={currentPoint} />
          </GlassPanel>

          <div className="grid grid-cols-2 gap-3 font-mono text-xs tabular-nums">
            <GlassPanel padded={false} className="p-3.5">
              <p className="text-[10px] uppercase text-[var(--text-muted)]">MS Lifetime</p>
              <p className="mt-1 text-base text-white">
                {formatDurationYears(model.mainSequenceLifetimeYears)}
              </p>
            </GlassPanel>
            <GlassPanel padded={false} className="p-3.5">
              <p className="text-[10px] uppercase text-[var(--text-muted)]">Effective Temp</p>
              <p className="mt-1 text-base text-white">
                {Math.round(currentPoint.tempK).toLocaleString()} K
              </p>
            </GlassPanel>
            <GlassPanel padded={false} className="p-3.5">
              <p className="text-[10px] uppercase text-[var(--text-muted)]">Luminosity</p>
              <p className="mt-1 text-base text-white">
                {formatScientific(currentPoint.luminositySolar)} L☉
              </p>
            </GlassPanel>
            <GlassPanel padded={false} className="p-3.5">
              <p className="text-[10px] uppercase text-[var(--text-muted)]">Radius</p>
              <p className="mt-1 text-base text-white">
                {formatScientific(currentPoint.radiusSolar)} R☉
              </p>
            </GlassPanel>
          </div>

          <ScaleDisclaimer context="lab" />
        </div>
      </div>
    </div>
  );
}
