'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowUpRight, Rocket } from 'lucide-react';
import { MISSIONS } from '@/data';
import { ROUTES } from '@/lib/routes';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { MissionTimeline } from './MissionTimeline';

const SpecimenStageScene = dynamic(
  () =>
    import('@/components/three/explorer/SpecimenStageScene').then(
      (mod) => mod.SpecimenStageScene,
    ),
  { ssr: false },
);

export function MissionsView() {
  const [selectedSlug, setSelectedSlug] = useState(MISSIONS[0]?.slug ?? 'voyager-1');
  const active = MISSIONS.find((m) => m.slug === selectedSlug) ?? MISSIONS[0];

  if (!active || !active.missionData) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 space-y-8">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-cyan)]">
          Phase 3 · Exploration Fleet
        </p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-white">
          Mission Explorer
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-[var(--text-secondary)]">
          Inspect the spacecraft extending human perception from the Sun’s corona into interstellar space.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {MISSIONS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedSlug(m.slug)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
              selectedSlug === m.slug
                ? 'border-[var(--accent-cyan)]/50 bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                : 'border-[var(--glass-border)] bg-white/[0.03] text-[var(--text-secondary)] hover:text-white'
            }`}
          >
            <Rocket className="h-3 w-3" />
            {m.name}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="relative h-[400px] lg:col-span-2 overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-void)]">
          <SpecimenStageScene object={active} />
        </div>

        <GlassPanel className="lg:col-span-3 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                {active.missionData.agency} · {active.missionData.status}
              </p>
              <h2 className="font-display text-2xl font-semibold text-white">{active.name}</h2>
              <p className="text-xs text-[var(--text-muted)]">
                Launched {active.missionData.launchDate} · Target: {active.missionData.destination}
              </p>
            </div>

            <Link
              href={ROUTES.object(active.slug)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-blue)] px-4 py-2 text-xs font-medium text-white hover:bg-[#3f7df5]"
            >
              Full Dossier
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{active.summary}</p>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
              Headline Scientific Discoveries
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {active.missionData.discoveries.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--glass-border)] pt-4 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Mission Timeline
            </p>
            <MissionTimeline milestones={active.missionData.milestones} />
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
