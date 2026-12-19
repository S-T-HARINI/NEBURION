import type { CelestialObject } from '@/types/celestial';

export const moon: CelestialObject = {
  id: 'moon',
  slug: 'moon',
  name: 'Moon',
  designation: 'Luna · Earth I',
  subtitle: 'Earth’s only natural satellite and tidal anchor',
  category: 'moon',
  region: 'solar-system',
  summary:
    'Formed ~4.5 billion years ago likely from debris of a giant impact with proto-Earth, the Moon drives ocean tides and stabilizes Earth’s axial obliquity.',
  overview:
    'The Moon is the fifth-largest satellite in the Solar System and the largest relative to its host planet. Its dark basaltic maria (flooded impact basins) contrast with ancient, bright anorthositic highlands.',
  structureDescription:
    'Apollo seismic experiments and GRAIL gravity mapping indicate a small metallic core (~330–350 km radius), a thick silicate mantle with a partially molten lower boundary, and an asymmetric crust thicker on the far side.',
  motionDescription:
    'Tidally locked to Earth, the Moon completes one sidereal orbit and one rotation every 27.32 days, keeping the same hemisphere facing Earth. It recedes from Earth by ~3.8 cm per year due to tidal dissipation.',
  featured: true,
  explorerPosition: [12.8, 0.9, 5.2],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '3,474.8', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-moon' },
    mass: { label: 'Mass', value: '7.342 × 10²²', unit: 'kg', status: 'verified', referenceId: 'nasa-nssdc-moon' },
    temperature: { label: 'Surface Temp Range', value: '100 to 390', unit: 'K', status: 'verified', note: 'Shaded polar craters drop below 40 K.', referenceId: 'nasa-nssdc-moon' },
    gravity: { label: 'Surface Gravity', value: '1.62', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-moon' },
    composition: { label: 'Crust Composition', value: 'Anorthosite, basalt, silicate regolith', status: 'verified', referenceId: 'nasa-nssdc-moon' },
    rotation: { label: 'Sidereal Rotation', value: '27.322', unit: 'days', status: 'verified', note: 'Synchronous with orbit.', referenceId: 'nasa-nssdc-moon' },
    orbitalPeriod: { label: 'Orbital Period', value: '27.322', unit: 'days', status: 'verified', referenceId: 'nasa-nssdc-moon' },
    distanceFromEarth: { label: 'Mean Distance', value: '384,400', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-moon' },
  },
  orbitalElements: {
    a: 384400, aDot: 0, e: 0.0549, eDot: 0, i: 5.145, iDot: 0,
    L: 135, LDot: 0, longPeri: 0, longPeriDot: 0, longNode: 0, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 27.32166, rotationPeriodHours: 655.72, axialTiltDeg: 6.68,
    parentId: 'earth', isPlanetocentric: true, displayOrbitRadius: 2.0,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#a8a9ab', secondaryColor: '#636569', accentColor: '#d7d9dc',
    surfaceStyle: 'rocky-cratered', radiusScale: 0.24, radiusKm: 1737.4, isArtisticRepresentation: false,
    representationNote: 'Procedural mare and highland crater pattern representing lunar albedo contrasts.',
  },
  relatedIds: ['earth', 'sun', 'phobos', 'europa'],
  referenceIds: ['nasa-nssdc-moon', 'nasa-interior-models'],
  tags: ['moon', 'satellite', 'solar-system', 'earth', 'tidal'],
};
