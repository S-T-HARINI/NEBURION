import React from 'react';
import type { Metadata } from 'next';
import { LabsHubView } from '@/components/labs/LabsHubView';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Scientific Labs — NEBURION',
  description: 'Interactive astrophysics laboratories for planetary interiors, stellar evolution, and cosmic physics.',
};

export default function LabsPage() {
  return (
    <>
      <LabsHubView />
      <Footer />
    </>
  );
}
