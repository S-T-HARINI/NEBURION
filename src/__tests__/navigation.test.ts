import { describe, expect, it } from 'vitest';
import { CELESTIAL_OBJECTS } from '@/data';
import { PRIMARY_NAV_LINKS, ROUTES } from '@/lib/routes';

describe('Navigation & Route Integrity', () => {
  it('defines valid absolute routes for all primary navigation links', () => {
    for (const item of PRIMARY_NAV_LINKS) {
      expect(item.href.startsWith('/')).toBe(true);
    }
    expect(ROUTES.home).toBe('/');
    expect(ROUTES.solarSystem).toBe('/solar-system');
    expect(ROUTES.labPhysics).toBe('/labs/physics');
  });

  it('generates clean URL-safe specimen routes for every celestial object', () => {
    const slugRegex = /^\/object\/[a-z0-9-]+$/;
    for (const obj of CELESTIAL_OBJECTS) {
      expect(ROUTES.object(obj.slug)).toMatch(slugRegex);
    }
  });
});
