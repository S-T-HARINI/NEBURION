'use client';

import React, { useMemo, useState } from 'react';
import { CELESTIAL_OBJECTS, EXPLORATION_JOURNEYS } from '@/data';
import { getCategoryCounts, searchCatalogue } from '@/lib/catalogue/search';
import type { CelestialCategory } from '@/types/celestial';
import { CatalogueFilters } from './CatalogueFilters';
import { ObjectCard } from './ObjectCard';
import { JourneyCard } from './JourneyCard';

export function CatalogueView() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CelestialCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'name' | 'category'>('featured');

  const counts = useMemo(() => getCategoryCounts(CELESTIAL_OBJECTS), []);
  const filtered = useMemo(
    () => searchCatalogue(CELESTIAL_OBJECTS, { query, category, sortBy }),
    [query, category, sortBy],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 space-y-12">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-cyan)]">
          Astronomical Index
        </p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
          Celestial Catalogue
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-[var(--text-secondary)]">
          Search and filter {CELESTIAL_OBJECTS.length} scientifically documented worlds, stars, black holes, nebulae, galaxies, exoplanets, small bodies, and robotic missions.
        </p>
      </header>

      {/* Curated Journeys */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            Curated Exploration Journeys
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {EXPLORATION_JOURNEYS.slice(0, 3).map((j) => (
            <JourneyCard key={j.id} journey={j} />
          ))}
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="space-y-6">
        <CatalogueFilters
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          counts={counts}
          total={CELESTIAL_OBJECTS.length}
        />

        <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
          <span>Showing {filtered.length} of {CELESTIAL_OBJECTS.length} records</span>
          {(query || category !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="text-[var(--accent-cyan)] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl p-12 text-center text-sm text-[var(--text-muted)]">
            No celestial records match your search criteria.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((obj) => (
              <ObjectCard key={obj.id} object={obj} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
