import type { CelestialObject } from '@/types/celestial';

export const io: CelestialObject = {
  id: 'io',
  slug: 'io',
  name: 'Io',
  designation: 'Jupiter I',
  subtitle: 'Most volcanically active world in the Solar System',
  category: 'moon',
  region: 'solar-system',
  summary:
    'Tidal flexing driven by Jupiter and orbital resonance with Europa and Ganymede constantly heats Io’s interior, powering hundreds of active silicate volcanoes and sulfur plumes.',
  overview:
    'First imaged close-up by Voyager 1 in 1979, Io resurfaces itself rapidly with lava lakes and sulfurous frost deposits, erasing impact craters almost as soon as they form.',
  structureDescription:
    'Galileo gravity data indicates a dense iron–iron-sulfide core wrapped in a silicate mantle containing a partial magma ocean roughly 50 km below the crust.',
  motionDescription:
    'Locked in a 4:2:1 Laplace mean-motion resonance with Europa and Ganymede, Io orbits Jupiter every 1.769 days with forced eccentricity sustaining intense tidal dissipation.',
  featured: false,
  explorerPosition: [18.5, -0.2, 7.6],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '3,643.2', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '8.932 × 10²²', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    temperature: { label: 'Mean Surface Temp', value: '~110', unit: 'K', status: 'estimated', note: 'Active lava vents exceed 1,600 K.', referenceId: 'jpl-sbdb' },
    gravity: { label: 'Surface Gravity', value: '1.796', unit: 'm/s²', status: 'verified', referenceId: 'jpl-sbdb' },
    composition: { label: 'Surface', value: 'Sulfur allotropes, SO₂ frost, silicate lavas', status: 'verified', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '1.769', unit: 'days', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 421700, aDot: 0, e: 0.0041, eDot: 0, i: 0.05, iDot: 0,
    L: 10, LDot: 0, longPeri: 0, longPeriDot: 0, longNode: 0, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 1.769, rotationPeriodHours: 42.46, axialTiltDeg: 0,
    parentId: 'jupiter', isPlanetocentric: true, displayOrbitRadius: 2.55,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#d9c24c', secondaryColor: '#9c5124', accentColor: '#f5e88b',
    surfaceStyle: 'io', radiusScale: 0.19, radiusKm: 1821.6, isArtisticRepresentation: false,
    representationNote: 'Procedural sulfur-and-caldera albedo inspired by Galileo and JunoCam observations.',
  },
  relatedIds: ['jupiter', 'europa', 'ganymede'],
  referenceIds: ['jpl-sbdb'],
  tags: ['moon', 'jupiter', 'volcanic', 'galilean', 'tidal'],
};
