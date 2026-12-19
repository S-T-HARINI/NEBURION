import React from 'react';
import type { Metadata } from 'next';
import { MethodologyView } from '@/components/methodology/MethodologyView';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Methodology & Citations — NEBURION',
  description: 'Scientific integrity standards, physical models, assumptions, limitations, and authoritative citations.',
};

export default function MethodologyPage() {
  return (
    <>
      <MethodologyView />
      <Footer />
    </>
  );
}
