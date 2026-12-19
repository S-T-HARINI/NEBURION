import type { CelestialObject } from '@/types/celestial';

export const titan: CelestialObject = {
  id: 'titan',
  slug: 'titan',
  name: 'Titan',
  designation: 'Saturn VI',
  subtitle: 'Haze-wrapped moon with liquid methane seas and rain cycles',
  category: 'moon',
  region: 'solar-system',
  summary:
    'The only moon known to possess a dense atmosphere and stable liquid surface lakes—composed not of water, but of liquid methane and ethane.',
  overview:
    'Cassini radar and ESA’s Huygens lander exposed branching river valleys, hydrocarbon dune fields, and polar seas beneath a golden photochemical organic haze roughly 1.45 times Earth’s surface pressure.',
  structureDescription:
    'Inferred to host a silicate core surrounded by high-pressure water ice polymorphs, an internal liquid water–ammonia ocean, and an icy crust coated with organic tholin sediments.',
  motionDescription:
    'Titan orbits Saturn every 15.945 days at 1.22 million km in synchronous rotation, experiencing ~7.5-year seasons driven by Saturn’s axial tilt.',
  featured: true,
  explorerPosition: [25.6, 0.5, -5.8],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '5,149.5', unit: 'km', status: 'verified', note: 'Second-largest moon in the Solar System.', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '1.345 × 10²³', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    temperature: { label: 'Surface Temp', value: '93.7', unit: 'K', status: 'verified', note: '−179.5 °C measured by Huygens.', referenceId: 'jpl-sbdb' },
    gravity: { label: 'Surface Gravity', value: '1.352', unit: 'm/s²', status: 'verified', referenceId: 'jpl-sbdb' },
    composition: { label: 'Atmosphere', value: '94.2% N₂, 5.65% CH₄, organic haze', status: 'verified', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '15.945', unit: 'days', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 1221870, aDot: 0, e: 0.0288, eDot: 0, i: 0.348, iDot: 0,
    L: 90, LDot: 0, longPeri: 0, longPeriDot: 0, longNode: 0, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 15.945, rotationPeriodHours: 382.7, axialTiltDeg: 0.3,
    parentId: 'saturn', isPlanetocentric: true, displayOrbitRadius: 3.35,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#d99e4c', secondaryColor: '#a66d26', accentColor: '#f2c87d',
    surfaceStyle: 'titan', hasAtmosphere: true, atmosphereColor: '#e6aa55', atmosphereOpacity: 0.55,
    radiusScale: 0.22, radiusKm: 2574.7, isArtisticRepresentation: false,
    representationNote: 'Procedural opaque orange nitrogen–methane organic haze simulating Cassini visible-light imagery.',
  },
  relatedIds: ['saturn', 'enceladus', 'cassini-huygens', 'europa'],
  referenceIds: ['jpl-sbdb', 'nasa-science-missions'],
  tags: ['moon', 'saturn', 'atmosphere', 'methane-lakes', 'cassini'],
};
