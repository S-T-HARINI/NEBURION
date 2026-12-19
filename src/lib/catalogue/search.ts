import type { CelestialCategory, CelestialObject, CosmicRegion } from '@/types/celestial';

export interface CatalogueFilterOptions {
  query?: string;
  category?: CelestialCategory | 'all';
  region?: CosmicRegion | 'all';
  featuredOnly?: boolean;
  sortBy?: 'name' | 'category' | 'featured';
}

export function searchCatalogue(
  objects: CelestialObject[],
  options: CatalogueFilterOptions = {},
): CelestialObject[] {
  const {
    query = '',
    category = 'all',
    region = 'all',
    featuredOnly = false,
    sortBy = 'featured',
  } = options;

  const q = query.trim().toLowerCase();

  const filtered = objects.filter((obj) => {
    if (category !== 'all' && obj.category !== category) return false;
    if (region !== 'all' && obj.region !== region) return false;
    if (featuredOnly && !obj.featured) return false;
    if (!q) return true;

    const haystack = [
      obj.name,
      obj.designation ?? '',
      obj.subtitle,
      obj.category.replace(/-/g, ' '),
      obj.region.replace(/-/g, ' '),
      obj.summary,
      ...obj.tags,
    ]
      .join(' ')
      .toLowerCase();

    return q.split(/\s+/).every((term) => haystack.includes(term));
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === 'featured') {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'category') {
      const catCmp = a.category.localeCompare(b.category);
      if (catCmp !== 0) return catCmp;
      return a.name.localeCompare(b.name);
    }
    return a.name.localeCompare(b.name);
  });
}

export function getCategoryCounts(objects: CelestialObject[]): Record<string, number> {
  return objects.reduce(
    (acc, obj) => {
      acc[obj.category] = (acc[obj.category] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );
}
