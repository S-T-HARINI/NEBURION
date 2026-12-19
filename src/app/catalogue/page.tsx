import React from 'react';
import type { Metadata } from 'next';
import { CatalogueView } from '@/components/catalogue/CatalogueView';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Celestial Catalogue — NEBURION',
  description: 'Search and filter planets, moons, stars, black holes, nebulae, galaxies, exoplanets, small bodies, and missions.',
};

export default function CataloguePage() {
  return (
    <>
      <CatalogueView />
      <Footer />
    </>
  );
}
