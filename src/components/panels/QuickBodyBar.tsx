'use client';

import React from 'react';
import { SOLAR_SYSTEM_SIM_BODIES } from '@/data';
import { useUniverseStore } from '@/store/useUniverseStore';
import {
  computeHeliocentricPositionAU,
  eclipticToSceneVector,
} from '@/lib/physics/kepler';
import { mapBodyRadius, mapDistanceAU } from '@/lib/physics/scales';

export function QuickBodyBar() {
  const simulationJD = useUniverseStore((s) => s.simulationJD);
  const scaleMode = useUniverseStore((s) => s.scaleMode);
  const selectedId = useUniverseStore((s) => s.selectedObjectId);
  const focusObject = useUniverseStore((s) => s.focusObject);

  return (
    <div className="fixed top-20 left-1/2 z-20 flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-[var(--glass-border)] bg-[rgba(5,9,20,0.78)] px-2 py-1.5 backdrop-blur-xl">
      {SOLAR_SYSTEM_SIM_BODIES.map((body) => {
        const selected = selectedId === body.id;
        return (
          <button
            key={body.id}
            type="button"
            onClick={() => {
              const pos: [number, number, number] =
                body.id === 'sun' || !body.orbitalElements
                  ? [0, 0, 0]
                  : eclipticToSceneVector(
                      computeHeliocentricPositionAU(body.orbitalElements, simulationJD),
                      (au) => mapDistanceAU(au, scaleMode),
                    );
              const r = mapBodyRadius(body.visualProfile.radiusKm, body.category, scaleMode);
              const d = body.id === 'sun' ? 16 : Math.max(5.5, r * 5.2);
              focusObject(body.id, pos, [d * 0.45, d * 0.48, d]);
            }}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
              selected
                ? 'bg-[var(--accent-blue)]/25 text-[var(--accent-cyan)] border border-[var(--accent-cyan)]/40'
                : 'text-[var(--text-secondary)] border border-transparent hover:bg-white/[0.06] hover:text-white'
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: body.visualProfile.primaryColor }}
            />
            {body.name}
          </button>
        );
      })}
    </div>
  );
}
