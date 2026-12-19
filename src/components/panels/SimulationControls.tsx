'use client';

import React from 'react';
import { Play, Pause, Eye, Tag, RotateCcw } from 'lucide-react';
import { useUniverseStore } from '@/store/useUniverseStore';
import { formatDateISO, formatDisplayDate, julianDateToDate } from '@/lib/physics/julian';
import { getScaleModeLabel } from '@/lib/physics/scales';
import type { ScaleMode } from '@/types/simulation';

const SPEED_PRESETS = [
  { label: '1d/s', value: 1 },
  { label: '12d/s', value: 12 },
  { label: '1mo/s', value: 30 },
  { label: '1yr/s', value: 365.25 },
  { label: 'Rev', value: -30 },
];

const SCALE_MODES: ScaleMode[] = ['observatory', 'logarithmic', 'proportional'];

export function SimulationControls() {
  const simulationJD = useUniverseStore((s) => s.simulationJD);
  const isPlaying = useUniverseStore((s) => s.isPlaying);
  const daysPerSecond = useUniverseStore((s) => s.daysPerSecond);
  const showOrbits = useUniverseStore((s) => s.showOrbits);
  const showLabels = useUniverseStore((s) => s.showLabels);
  const scaleMode = useUniverseStore((s) => s.scaleMode);

  const togglePlay = useUniverseStore((s) => s.togglePlay);
  const setDaysPerSecond = useUniverseStore((s) => s.setDaysPerSecond);
  const setSimulationDate = useUniverseStore((s) => s.setSimulationDate);
  const setShowOrbits = useUniverseStore((s) => s.setShowOrbits);
  const setShowLabels = useUniverseStore((s) => s.setShowLabels);
  const setScaleMode = useUniverseStore((s) => s.setScaleMode);
  const setCameraGoal = useUniverseStore((s) => s.setCameraGoal);

  return (
    <div className="glass-panel-strong fixed bottom-4 left-1/2 z-20 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 rounded-2xl p-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Playback & Date */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-blue)] text-white hover:bg-[#3f7df5] transition-colors"
            aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>

          <div className="flex flex-col">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cyan)] tabular-nums">
              {formatDisplayDate(simulationJD)} UTC
            </span>
            <input
              type="date"
              value={formatDateISO(simulationJD)}
              onChange={(e) => {
                if (e.target.value) setSimulationDate(new Date(`${e.target.value}T12:00:00Z`));
              }}
              className="bg-transparent font-mono text-[10px] text-[var(--text-muted)] focus:outline-none [color-scheme:dark]"
              aria-label="Simulation date"
            />
          </div>
        </div>

        {/* Speed Presets */}
        <div className="flex items-center gap-1 rounded-full border border-[var(--glass-border)] bg-white/[0.03] p-1">
          {SPEED_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setDaysPerSecond(preset.value)}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors ${
                daysPerSecond === preset.value
                  ? 'bg-[var(--accent-blue)]/30 text-[var(--accent-cyan)]'
                  : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Display Toggles */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowOrbits(!showOrbits)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] border transition-colors ${
              showOrbits
                ? 'border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)]'
                : 'border-[var(--glass-border)] text-[var(--text-muted)]'
            }`}
            title="Toggle orbit paths"
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Orbits</span>
          </button>
          <button
            type="button"
            onClick={() => setShowLabels(!showLabels)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] border transition-colors ${
              showLabels
                ? 'border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)]'
                : 'border-[var(--glass-border)] text-[var(--text-muted)]'
            }`}
            title="Toggle object labels"
          >
            <Tag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Labels</span>
          </button>

          <select
            value={scaleMode}
            onChange={(e) => setScaleMode(e.target.value as ScaleMode)}
            className="rounded-full border border-[var(--glass-border)] bg-[#070c1b] px-2.5 py-1.5 font-mono text-[10px] text-[var(--text-primary)] focus:outline-none"
            aria-label="Distance scale mode"
          >
            {SCALE_MODES.map((m) => (
              <option key={m} value={m}>
                {getScaleModeLabel(m)}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setSimulationDate(julianDateToDate(simulationJD));
              setCameraGoal([0, 48, 86], [0, 0, 0]);
            }}
            className="rounded-full border border-[var(--glass-border)] p-1.5 text-[var(--text-secondary)] hover:text-white"
            title="Reset camera overview"
            aria-label="Reset camera overview"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
