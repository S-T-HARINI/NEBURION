'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useUniverseStore } from '@/store/useUniverseStore';
import { HeroOverlay } from '@/components/panels/HeroOverlay';
import { ExplorerHUD } from '@/components/panels/ExplorerHUD';
import { ScientificPanel } from '@/components/panels/ScientificPanel';

const CosmicExplorerScene = dynamic(
  () =>
    import('@/components/three/explorer/CosmicExplorerScene').then(
      (mod) => mod.CosmicExplorerScene,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[var(--bg-void)] font-mono text-xs uppercase tracking-[0.24em] text-[var(--text-muted)]">
        Initializing Universe...
      </div>
    ),
  },
);

export default function HomePage() {
  const explorerEntered = useUniverseStore((s) => s.explorerEntered);
  const setExplorerEntered = useUniverseStore((s) => s.setExplorerEntered);
  const resetOverview = useUniverseStore((s) => s.resetOverview);

  const handleEnter = () => {
    setExplorerEntered(true);
    resetOverview();
  };

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-[var(--bg-void)]">
      <CosmicExplorerScene autoRotate={!explorerEntered} />
      <HeroOverlay visible={!explorerEntered} onEnter={handleEnter} />
      {explorerEntered && (
        <>
          <ExplorerHUD />
          <ScientificPanel />
        </>
      )}
    </div>
  );
}
