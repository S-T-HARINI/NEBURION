import type { CelestialObject } from '@/types/celestial';

export const ceres: CelestialObject = {
  id: 'ceres',
  slug: 'ceres',
  name: 'Ceres',
  designation: '1 Ceres',
  subtitle: 'Largest object and sole dwarf planet in the main asteroid belt',
  category: 'dwarf-planet',
  region: 'solar-system',
  summary:
    'Discovered in 1801, Ceres holds roughly one-third of the main asteroid belt’s mass and preserves hydrated clay minerals, bright sodium-carbonate evaporites, and cryovolcanic features.',
  overview:
    'NASA’s Dawn orbiter revealed bright faculae in Occator Crater interpreted as salty brines emerging from a deep subsurface reservoir. Ahuna Mons rises ~4 km as a likely young cryovolcanic dome.',
  structureDescription:
    'Gravity data from Dawn favors a partially differentiated interior with a rocky core roughly 200 km thick beneath a muddy, ice-rich mantle (~100 km) and a strong clay–salt–ice crust.',
  motionDescription:
    'Ceres orbits the Sun between Mars and Jupiter at 2.77 AU with a modest inclination of 10.6°, completing one orbit every 4.60 Earth years and rotating in 9.07 hours.',
  featured: false,
  explorerPosition: [16.9, 0.9, 2.2],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '939.4', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '9.383 × 10²⁰', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    temperature: { label: 'Mean Surface Temp', value: '168', unit: 'K', status: 'estimated', referenceId: 'jpl-sbdb' },
    gravity: { label: 'Surface Gravity', value: '0.28', unit: 'm/s²', status: 'verified', referenceId: 'jpl-sbdb' },
    composition: { label: 'Surface', value: 'Hydrated clays, carbonates, water ice', status: 'verified', referenceId: 'jpl-sbdb' },
    rotation: { label: 'Sidereal Rotation', value: '9.074', unit: 'hours', status: 'verified', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '4.60', unit: 'years', status: 'verified', referenceId: 'jpl-sbdb' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '2.769', unit: 'AU', status: 'verified', referenceId: 'jpl-sbdb' },
    eccentricity: { label: 'Eccentricity', value: '0.0758', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 2.769165, aDot: 0, e: 0.075823, eDot: 0,
    i: 10.5934, iDot: 0, L: 176.2, LDot: 7824.5,
    longPeri: 153.9, longPeriDot: 0, longNode: 80.3055, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 1681.63, rotationPeriodHours: 9.074, axialTiltDeg: 4.0,
    parentId: 'sun',
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#7c7872', secondaryColor: '#504c47', accentColor: '#cfd3d8',
    surfaceStyle: 'rocky-cratered', radiusScale: 0.24, radiusKm: 469.7, isArtisticRepresentation: false,
    representationNote: 'Procedural cratered regolith inspired by Dawn mission framing camera mosaics.',
  },
  relatedIds: ['mars', 'jupiter', 'vesta', 'pluto'],
  referenceIds: ['jpl-sbdb', 'nasa-science-missions'],
  tags: ['dwarf-planet', 'asteroid-belt', 'solar-system', 'dawn'],
};
