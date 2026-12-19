import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { InteriorExplorerView } from '@/components/labs/InteriorExplorerView';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Planetary Interior Explorer — NEBURION',
  description: 'Interactive 3D cross-sections of Earth, Mars, Moon, Jupiter, Saturn, Europa, and the Sun.',
};

export default function InteriorsPage() {
  return (
    <>
      <Suspense fallback={<div className="p-12 text-center font-mono text-xs text-[var(--text-muted)]">Loading interior models...</div>}>
        <InteriorExplorerView />
      </Suspense>
      <Footer />
    </>
  );
}
