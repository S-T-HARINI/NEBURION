import type { CelestialObject } from '@/types/celestial';

export const triton: CelestialObject = {
  id: 'triton',
  slug: 'triton',
  name: 'Triton',
  designation: 'Neptune I',
  subtitle: 'Captured Kuiper-like moon orbiting Neptune backwards',
  category: 'moon',
  region: 'solar-system',
  summary:
    'Neptune’s largest moon moves in a retrograde orbit, betraying its origin as a captured Kuiper Belt world akin to Pluto, complete with active nitrogen geysers.',
  overview:
    'Voyager 2 photographed dark streaks across Triton’s cantaloupe-textured icy plains produced by cryovolcanic plumes rising up to 8 km into its ultra-thin nitrogen atmosphere.',
  structureDescription:
    'Its high density (2.06 g/cm³) points to a large rocky core beneath a water-ice mantle and a possible thin internal ammonia–water ocean.',
  motionDescription:
    'Triton orbits Neptune every 5.877 days in a retrograde, highly inclined orbit (~157° to Neptune’s equator). Tidal drag is gradually spiraling it inward toward Neptune’s Roche limit over billions of years.',
  featured: false,
  explorerPosition: [33.1, 1.0, -3.5],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '2,706.8', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '2.14 × 10²²', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    temperature: { label: 'Surface Temp', value: '38', unit: 'K', status: 'verified', note: '−235 °C — among the coldest measured surfaces.', referenceId: 'jpl-sbdb' },
    gravity: { label: 'Surface Gravity', value: '0.779', unit: 'm/s²', status: 'verified', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '−5.877', unit: 'days', status: 'verified', note: 'Retrograde orbit.', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 354759, aDot: 0, e: 0.000016, eDot: 0, i: 156.885, iDot: 0,
    L: 310, LDot: 0, longPeri: 0, longPeriDot: 0, longNode: 0, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 5.877, rotationPeriodHours: -141.04, axialTiltDeg: 0,
    parentId: 'neptune', isRetrograde: true, isPlanetocentric: true, displayOrbitRadius: 2.35,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#cfc5bd', secondaryColor: '#918781', accentColor: '#e8e0d8',
    surfaceStyle: 'pluto', radiusScale: 0.17, radiusKm: 1353.4, isArtisticRepresentation: false,
    representationNote: 'Procedural nitrogen-frost terrain inspired by Voyager 2 southern-hemisphere imaging.',
  },
  relatedIds: ['neptune', 'pluto', 'voyager-2'],
  referenceIds: ['jpl-sbdb'],
  tags: ['moon', 'neptune', 'retrograde', 'kuiper-belt', 'cryovolcanism'],
};
