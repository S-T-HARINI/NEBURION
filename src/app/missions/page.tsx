import React from 'react';
import type { Metadata } from 'next';
import { MissionsView } from '@/components/missions/MissionsView';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Mission Explorer — NEBURION',
  description: 'Spacecraft, timelines, discoveries, and 3D models for Voyager, JWST, Hubble, Cassini, New Horizons, Parker, and Perseverance.',
};

export default function MissionsPage() {
  return (
    <>
      <MissionsView />
      <Footer />
    </>
  );
}
