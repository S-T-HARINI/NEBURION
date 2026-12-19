import type { CelestialObject } from '@/types/celestial';

export const enceladus: CelestialObject = {
  id: 'enceladus',
  slug: 'enceladus',
  name: 'Enceladus',
  designation: 'Saturn II',
  subtitle: 'Bright icy moon venting geysers from a global hidden ocean',
  category: 'moon',
  region: 'solar-system',
  summary:
    'One of the most reflective bodies in the Solar System, Enceladus ejects plumes of water vapor, salts, silica nanoparticles, and organic molecules into Saturn’s E ring.',
  overview:
    'Cassini flew directly through the south polar “tiger stripe” plumes, sampling material originating from a tidally heated subsurface saltwater ocean containing chemical ingredients compatible with hydrothermal vents.',
  structureDescription:
    'Gravity measurements favor a porous silicate core (~190 km radius), a global ocean (~26–31 km deep), and a variable-thickness water-ice shell thinnest (~2–5 km) beneath the south pole.',
  motionDescription:
    'In a 2:1 orbital resonance with Dione, Enceladus circles Saturn every 1.370 days while flexing tidally enough to sustain persistent liquid water.',
  featured: false,
  explorerPosition: [23.3, 1.8, -5.6],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '504.2', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '1.080 × 10²⁰', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    temperature: { label: 'Mean Surface Temp', value: '75', unit: 'K', status: 'estimated', note: 'Tiger-stripe vents reach >145 K.', referenceId: 'jpl-sbdb' },
    gravity: { label: 'Surface Gravity', value: '0.113', unit: 'm/s²', status: 'verified', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '1.370', unit: 'days', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 237948, aDot: 0, e: 0.0047, eDot: 0, i: 0.019, iDot: 0,
    L: 210, LDot: 0, longPeri: 0, longPeriDot: 0, longNode: 0, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 1.37, rotationPeriodHours: 32.88, axialTiltDeg: 0,
    parentId: 'saturn', isPlanetocentric: true, displayOrbitRadius: 2.55,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#e6edf5', secondaryColor: '#a6c2db', accentColor: '#ffffff',
    surfaceStyle: 'ice-cracked', radiusScale: 0.14, radiusKm: 252.1, isArtisticRepresentation: false,
    representationNote: 'Procedural high-albedo water-ice shell with bluish tectonic fractures representing Cassini observations.',
  },
  relatedIds: ['saturn', 'titan', 'europa', 'cassini-huygens'],
  referenceIds: ['jpl-sbdb', 'nasa-interior-models'],
  tags: ['moon', 'saturn', 'ocean-world', 'cryovolcanism', 'astrobiology'],
};
