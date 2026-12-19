import React from 'react';
import type { Metadata } from 'next';
import { TimelineView } from '@/components/timeline/TimelineView';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Cosmic Timeline — NEBURION',
  description: 'Interactive 13.787-billion-year history of the universe based on Planck 2018 cosmological parameters.',
};

export default function TimelinePage() {
  return (
    <>
      <TimelineView />
      <Footer />
    </>
  );
}
