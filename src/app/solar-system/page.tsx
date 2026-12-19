'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useUniverseStore } from '@/store/useUniverseStore';
import { QuickBodyBar } from '@/components/panels/QuickBodyBar';
import { SimulationControls } from '@/components/panels/SimulationControls';
import { ScientificPanel } from '@/components/panels/ScientificPanel';
import { ScaleDisclaimer } from '@/components/ui/ScaleDisclaimer';

const SolarSystemScene = dynamic(
  () =>
    import('@/components/three/solar-system/SolarSystemScene').then(
      (mod) => mod.SolarSystemScene,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[var(--bg-void)] font-mono text-xs uppercase tracking-[0.24em] text-[var(--text-muted)]">
        Computing J2000 Ephemerides...
      </div>
    ),
  },
);

export default function SolarSystemPage() {
  const scaleMode = useUniverseStore((s) => s.scaleMode);

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-[var(--bg-void)]">
      <SolarSystemScene />
      <QuickBodyBar />
      <div className="fixed top-32 left-4 z-20 hidden lg:block w-72">
        <ScaleDisclaimer mode={scaleMode} context="solar-system" />
      </div>
      <ScientificPanel />
      <SimulationControls />
    </div>
  );
}
