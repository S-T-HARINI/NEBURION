'use client';

import React from 'react';
import {
  RotateCcw,
  Tag,
  Search,
  ChevronRight,
  ChevronLeft,
  Compass,
  X,
} from 'lucide-react';
import { EXPLORATION_JOURNEYS, OBJECT_BY_SLUG, REGION_ANCHORS } from '@/data';
import { useUniverseStore } from '@/store/useUniverseStore';
import { ScaleDisclaimer } from '@/components/ui/ScaleDisclaimer';

export function ExplorerHUD() {
  const activeRegion = useUniverseStore((s) => s.activeRegion);
  const showLabels = useUniverseStore((s) => s.showLabels);
  const setShowLabels = useUniverseStore((s) => s.setShowLabels);
  const focusRegion = useUniverseStore((s) => s.focusRegion);
  const focusObject = useUniverseStore((s) => s.focusObject);
  const resetOverview = useUniverseStore((s) => s.resetOverview);
  const setSearchOpen = useUniverseStore((s) => s.setSearchOpen);
  const activeJourneyId = useUniverseStore((s) => s.activeJourneyId);
  const activeJourneyStep = useUniverseStore((s) => s.activeJourneyStep);
  const startJourney = useUniverseStore((s) => s.startJourney);
  const setJourneyStep = useUniverseStore((s) => s.setJourneyStep);
  const stopJourney = useUniverseStore((s) => s.stopJourney);

  const journey = activeJourneyId
    ? EXPLORATION_JOURNEYS.find((j) => j.id === activeJourneyId)
    : null;

  const goToStop = (jId: string, stepIdx: number) => {
    const j = EXPLORATION_JOURNEYS.find((x) => x.id === jId);
    if (!j) return;
    const stop = j.stops[stepIdx];
    const obj = OBJECT_BY_SLUG[stop.slug];
    setJourneyStep(stepIdx);
    if (obj) {
      const d = Math.max(6, obj.visualProfile.radiusScale * 4.4);
      focusObject(obj.id, obj.explorerPosition, [d * 0.45, d * 0.42, d]);
    }
  };

  return (
    <>
      {/* Left Region Switcher */}
      <div className="pointer-events-auto fixed top-20 left-4 z-20 hidden md:flex flex-col gap-2 w-56">
        <div className="glass-panel rounded-2xl p-2.5 space-y-1">
          <p className="px-2 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Cosmic Regions
          </p>
          <button
            type="button"
            onClick={resetOverview}
            className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs transition-colors ${
              activeRegion === 'all'
                ? 'bg-[var(--accent-blue)]/20 text-[var(--accent-cyan)]'
                : 'text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-white'
            }`}
          >
            <span>Cosmic Overview</span>
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          {REGION_ANCHORS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => focusRegion(r.id)}
              className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                activeRegion === r.id
                  ? 'bg-white/10 text-white'
                  : 'text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: r.accentColor }}
              />
              <span className="truncate">{r.label}</span>
            </button>
          ))}
        </div>

        <ScaleDisclaimer context="explorer" />
      </div>

      {/* Bottom Dock: Controls & Guided Journeys */}
      <div className="pointer-events-auto fixed bottom-5 left-1/2 z-20 flex w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 flex-col gap-2.5">
        {journey ? (
          <div className="glass-panel-strong rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-cyan)]">
                  {journey.title} · {activeJourneyStep + 1}/{journey.stops.length}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-[var(--text-primary)]">
                {journey.stops[activeJourneyStep].caption}: {journey.stops[activeJourneyStep].focusNote}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                disabled={activeJourneyStep === 0}
                onClick={() => goToStop(journey.id, activeJourneyStep - 1)}
                className="rounded-full border border-[var(--glass-border)] p-1.5 text-white hover:bg-white/10 disabled:opacity-35"
                aria-label="Previous journey stop"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={activeJourneyStep >= journey.stops.length - 1}
                onClick={() => goToStop(journey.id, activeJourneyStep + 1)}
                className="rounded-full border border-[var(--glass-border)] p-1.5 text-white hover:bg-white/10 disabled:opacity-35"
                aria-label="Next journey stop"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={stopJourney}
                className="rounded-full border border-[var(--glass-border)] p-1.5 text-[var(--text-muted)] hover:text-white"
                aria-label="Exit journey"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="glass-panel flex flex-wrap items-center justify-between gap-2 rounded-full px-3 py-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={resetOverview}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-[var(--text-primary)] hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                Overview
              </button>
              <button
                type="button"
                onClick={() => setShowLabels(!showLabels)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${
                  showLabels
                    ? 'bg-[var(--accent-blue)]/20 text-[var(--accent-cyan)]'
                    : 'bg-white/[0.04] text-[var(--text-secondary)]'
                }`}
              >
                <Tag className="h-3.5 w-3.5" />
                Labels
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-white/10 hover:text-white"
              >
                <Search className="h-3.5 w-3.5" />
                Find
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                startJourney(EXPLORATION_JOURNEYS[0].id);
                goToStop(EXPLORATION_JOURNEYS[0].id, 0);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-blue)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#3f7df5]"
            >
              <Compass className="h-3.5 w-3.5" />
              Guided Tour
            </button>
          </div>
        )}
      </div>
    </>
  );
}
