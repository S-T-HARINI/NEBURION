import { describe, expect, it } from 'vitest';
import { CELESTIAL_OBJECTS, EXPLORATION_JOURNEYS, OBJECT_BY_SLUG } from '@/data';
import { getCategoryCounts, searchCatalogue } from '@/lib/catalogue/search';

describe('Catalogue Search & Curated Journeys', () => {
  it('finds Saturn, Sagittarius A*, and JWST by keyword', () => {
    expect(searchCatalogue(CELESTIAL_OBJECTS, { query: 'saturn' }).some((o) => o.slug === 'saturn')).toBe(true);
    expect(searchCatalogue(CELESTIAL_OBJECTS, { query: 'sagittarius' }).some((o) => o.slug === 'sagittarius-a-star')).toBe(true);
    expect(searchCatalogue(CELESTIAL_OBJECTS, { query: 'JWST' }).some((o) => o.slug === 'jwst')).toBe(true);
  });

  it('filters strictly by category', () => {
    const blackHoles = searchCatalogue(CELESTIAL_OBJECTS, { category: 'black-hole' });
    expect(blackHoles.length).toBeGreaterThanOrEqual(3);
    expect(blackHoles.every((o) => o.category === 'black-hole')).toBe(true);

    const counts = getCategoryCounts(CELESTIAL_OBJECTS);
    expect(counts['black-hole']).toBe(blackHoles.length);
  });

  it('ensures every exploration journey stop links to an existing object slug', () => {
    for (const journey of EXPLORATION_JOURNEYS) {
      expect(journey.stops.length).toBeGreaterThanOrEqual(3);
      for (const stop of journey.stops) {
        expect(OBJECT_BY_SLUG[stop.slug]).toBeDefined();
      }
    }
  });
});
