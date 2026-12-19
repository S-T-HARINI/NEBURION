import type { CelestialObject } from '@/types/celestial';

export const europa: CelestialObject = {
  id: 'europa',
  slug: 'europa',
  name: 'Europa',
  designation: 'Jupiter II',
  subtitle: 'Icy Galilean moon concealing a global subsurface saltwater ocean',
  category: 'moon',
  region: 'solar-system',
  summary:
    'Beneath Europa’s smooth, fracture-crossed water-ice shell lies a global liquid ocean estimated to contain roughly twice the water volume of all Earth’s oceans combined.',
  overview:
    'Magnetic induction signatures measured by Galileo strongly support a conductive, salty subsurface ocean in direct contact with a rocky seafloor—making Europa a prime target for astrobiology.',
  structureDescription:
    'Modeled with a metallic core, rocky silicate mantle, a ~60–150 km deep global liquid ocean, and an outer icy crust roughly 15–25 km thick.',
  motionDescription:
    'Europa participates in the Laplace resonance with Io and Ganymede, completing one tidally locked orbit around Jupiter every 3.551 days.',
  featured: true,
  explorerPosition: [20.6, 0.2, 7.2],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '3,121.6', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '4.800 × 10²²', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    temperature: { label: 'Mean Surface Temp', value: '102', unit: 'K', status: 'estimated', note: '−171 °C at the icy surface.', referenceId: 'jpl-sbdb' },
    gravity: { label: 'Surface Gravity', value: '1.314', unit: 'm/s²', status: 'verified', referenceId: 'jpl-sbdb' },
    composition: { label: 'Outer Shell', value: 'Water ice with hydrated salts; subsurface brine ocean', status: 'inferred', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '3.551', unit: 'days', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 671034, aDot: 0, e: 0.009, eDot: 0, i: 0.47, iDot: 0,
    L: 120, LDot: 0, longPeri: 0, longPeriDot: 0, longNode: 0, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 3.551, rotationPeriodHours: 85.23, axialTiltDeg: 0.1,
    parentId: 'jupiter', isPlanetocentric: true, displayOrbitRadius: 3.1,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#c9d2dc', secondaryColor: '#8d6e56', accentColor: '#eef4fa',
    surfaceStyle: 'ice-cracked', radiusScale: 0.18, radiusKm: 1560.8, isArtisticRepresentation: false,
    representationNote: 'Procedural fractured ice lineae patterned after Galileo global mosaics.',
  },
  relatedIds: ['jupiter', 'io', 'ganymede', 'enceladus'],
  referenceIds: ['jpl-sbdb', 'nasa-interior-models'],
  tags: ['moon', 'jupiter', 'ocean-world', 'galilean', 'astrobiology'],
};
