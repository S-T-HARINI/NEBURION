import { describe, expect, it } from 'vitest';
import {
  CELESTIAL_OBJECTS,
  PLANETARY_INTERIORS,
  SOLAR_SYSTEM_PLANETS,
  validateDataset,
} from '@/data';
import { getInteriorModelForObject } from '@/lib/catalogue/interiors';
import { PlanetaryInteriorModelSchema, TimelineEventSchema } from '@/schemas';
import { COSMIC_TIMELINE } from '@/data/timeline';

describe('Astronomical Dataset Scientific Integrity', () => {
  it('contains at least 55 rich documented specimens', () => {
    expect(CELESTIAL_OBJECTS.length).toBeGreaterThanOrEqual(55);
  });

  it('passes full Zod schema, unique slug/id, relatedIds, and citation validation', () => {
    const result = validateDataset();
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it('includes all eight Solar System planets with J2000 Keplerian elements', () => {
    expect(SOLAR_SYSTEM_PLANETS.length).toBe(8);
    for (const planet of SOLAR_SYSTEM_PLANETS) {
      expect(planet.orbitalElements?.a).toBeGreaterThan(0);
      expect(planet.orbitalElements?.orbitalPeriodDays).toBeGreaterThan(0);
    }
  });

  it('validates all planetary interior models and cosmic timeline events', () => {
    for (const model of PLANETARY_INTERIORS) {
      expect(() => PlanetaryInteriorModelSchema.parse(model)).not.toThrow();
    }
    for (const event of COSMIC_TIMELINE) {
      expect(() => TimelineEventSchema.parse(event)).not.toThrow();
    }
  });

  it('provides a Zod-valid interior cutaway model for every single celestial object', () => {
    for (const obj of CELESTIAL_OBJECTS) {
      const model = getInteriorModelForObject(obj);
      expect(() => PlanetaryInteriorModelSchema.parse(model)).not.toThrow();
      expect(model.layers.length).toBeGreaterThanOrEqual(2);
    }
  });
});
