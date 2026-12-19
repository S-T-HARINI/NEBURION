'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useUniverseStore } from '@/store/useUniverseStore';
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
        Loading Cosmic Explorer...
      </div>
    ),
  },
);

export default function ExplorePage() {
  const setExplorerEntered = useUniverseStore((s) => s.setExplorerEntered);

  useEffect(() => {
    setExplorerEntered(true);
  }, [setExplorerEntered]);

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-[var(--bg-void)]">
      <CosmicExplorerScene />
      <ExplorerHUD />
      <ScientificPanel />
    </div>
  );
}
