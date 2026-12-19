import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CELESTIAL_OBJECTS, OBJECT_BY_SLUG } from '@/data';
import { getObjectReferences, getRelatedObjects } from '@/lib/catalogue/relations';
import { SpecimenDetailView } from '@/components/specimen/SpecimenDetailView';
import { Footer } from '@/components/layout/Footer';

export function generateStaticParams() {
  return CELESTIAL_OBJECTS.map((obj) => ({ slug: obj.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const obj = OBJECT_BY_SLUG[slug];
  if (!obj) return { title: 'Not Found — NEBURION' };
  return {
    title: `${obj.name} — NEBURION`,
    description: obj.summary,
  };
}

export default async function SpecimenPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const obj = OBJECT_BY_SLUG[slug];
  if (!obj) notFound();

  const related = getRelatedObjects(obj);
  const references = getObjectReferences(obj);

  return (
    <>
      <Suspense fallback={<div className="p-12 text-center font-mono text-xs text-[var(--text-muted)]">Loading specimen...</div>}>
        <SpecimenDetailView object={obj} related={related} references={references} />
      </Suspense>
      <Footer />
    </>
  );
}
