'use client';

import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORY_LABELS } from '@/data';
import type { CelestialCategory } from '@/types/celestial';

interface CatalogueFiltersProps {
  query: string;
  onQueryChange: (q: string) => void;
  category: CelestialCategory | 'all';
  onCategoryChange: (c: CelestialCategory | 'all') => void;
  sortBy: 'featured' | 'name' | 'category';
  onSortChange: (s: 'featured' | 'name' | 'category') => void;
  counts: Record<string, number>;
  total: number;
}

const CATEGORIES = Object.keys(CATEGORY_LABELS) as CelestialCategory[];

export function CatalogueFilters({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
  counts,
  total,
}: CatalogueFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--accent-cyan)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Filter by name, designation, type, or keyword..."
            className="w-full rounded-xl border border-[var(--glass-border)] bg-white/[0.03] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)]/50 focus:outline-none"
          />
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-white/[0.03] px-3 py-2">
          <SlidersHorizontal className="h-4 w-4 text-[var(--text-muted)]" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as 'featured' | 'name' | 'category')}
            className="bg-transparent text-xs text-[var(--text-primary)] focus:outline-none"
            aria-label="Sort catalogue"
          >
            <option value="featured" className="bg-[#070b18]">Sort: Featured</option>
            <option value="name" className="bg-[#070b18]">Sort: A–Z</option>
            <option value="category" className="bg-[#070b18]">Sort: Category</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => onCategoryChange('all')}
          className={`rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] border transition-colors ${
            category === 'all'
              ? 'border-[var(--accent-cyan)]/50 bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
              : 'border-[var(--glass-border)] bg-white/[0.025] text-[var(--text-secondary)] hover:text-white'
          }`}
        >
          All ({total})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            className={`rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] border transition-colors ${
              category === cat
                ? 'border-[var(--accent-cyan)]/50 bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                : 'border-[var(--glass-border)] bg-white/[0.025] text-[var(--text-secondary)] hover:text-white'
            }`}
          >
            {CATEGORY_LABELS[cat]} ({counts[cat] ?? 0})
          </button>
        ))}
      </div>
    </div>
  );
}
