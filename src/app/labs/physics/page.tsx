import React from 'react';
import type { Metadata } from 'next';
import { PhysicsLabView } from '@/components/labs/PhysicsLabView';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Cosmic Physics Lab — NEBURION',
  description: 'Interactive simulations of orbital dynamics, eclipses, tidal forces, and gravitational lensing.',
};

export default function PhysicsLabPage() {
  return (
    <>
      <PhysicsLabView />
      <Footer />
    </>
  );
}
