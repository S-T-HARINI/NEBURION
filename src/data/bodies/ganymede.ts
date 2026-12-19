import type { CelestialObject } from '@/types/celestial';

export const ganymede: CelestialObject = {
  id: 'ganymede',
  slug: 'ganymede',
  name: 'Ganymede',
  designation: 'Jupiter III',
  subtitle: 'Largest moon in the Solar System and only moon with a dipole magnetosphere',
  category: 'moon',
  region: 'solar-system',
  summary:
    'Larger in diameter than the planet Mercury, Ganymede generates its own intrinsic magnetic field and harbors a layered interior containing a deep saline ocean.',
  overview:
    'Ancient dark, heavily cratered terrain contrasts with lighter grooved regions shaped by past tectonic extension. Hubble auroral observations confirmed a subsurface salty ocean beneath the icy shell.',
  structureDescription:
    'Fully differentiated into a liquid iron–iron-sulfide core (driving its dynamo), silicate mantle, and alternating high-pressure ice/liquid-water layers.',
  motionDescription:
    'Completing the outer leg of the 4:2:1 Laplace resonance, Ganymede orbits Jupiter in 7.155 days in synchronous rotation.',
  featured: false,
  explorerPosition: [21.3, -0.9, 6.4],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '5,268.2', unit: 'km', status: 'verified', note: 'Larger than Mercury (4,879 km).', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '1.482 × 10²³', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    temperature: { label: 'Mean Surface Temp', value: '110', unit: 'K', status: 'estimated', referenceId: 'jpl-sbdb' },
    gravity: { label: 'Surface Gravity', value: '1.428', unit: 'm/s²', status: 'verified', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '7.155', unit: 'days', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 1070412, aDot: 0, e: 0.0013, eDot: 0, i: 0.2, iDot: 0,
    L: 240, LDot: 0, longPeri: 0, longPeriDot: 0, longNode: 0, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 7.155, rotationPeriodHours: 171.7, axialTiltDeg: 0.2,
    parentId: 'jupiter', isPlanetocentric: true, displayOrbitRadius: 3.75,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#999289', secondaryColor: '#5c554c', accentColor: '#c9c2b8',
    surfaceStyle: 'rocky-cratered', radiusScale: 0.22, radiusKm: 2634.1, isArtisticRepresentation: false,
    representationNote: 'Procedural mixed dark-cratered and grooved-icy terrain reflecting Galileo/Juno imaging.',
  },
  relatedIds: ['jupiter', 'io', 'europa', 'titan'],
  referenceIds: ['jpl-sbdb'],
  tags: ['moon', 'jupiter', 'galilean', 'magnetosphere'],
};
