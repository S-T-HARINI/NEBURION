import React from 'react';
import type { Metadata } from 'next';
import { StellarEvolutionView } from '@/components/labs/StellarEvolutionView';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Stellar Evolution Lab — NEBURION',
  description: 'Explore stellar evolution across the Hertzsprung–Russell diagram based on initial stellar mass.',
};

export default function StellarEvolutionPage() {
  return (
    <>
      <StellarEvolutionView />
      <Footer />
    </>
  );
}
