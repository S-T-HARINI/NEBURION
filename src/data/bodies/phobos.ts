import type { CelestialObject } from '@/types/celestial';

export const phobos: CelestialObject = {
  id: 'phobos',
  slug: 'phobos',
  name: 'Phobos',
  designation: 'Mars I',
  subtitle: 'Innermost Martian moon spiraling slowly toward its planet',
  category: 'moon',
  region: 'solar-system',
  summary:
    'An irregular, cratered moon orbiting Mars closer than any other known natural satellite orbits its planet, completing over three revolutions each Martian day.',
  overview:
    'Dominated by the 9-km Stickney Crater and shallow parallel grooves likely caused by tidal stresses or ejecta, Phobos rises in the west and sets in the east as seen from Mars.',
  structureDescription:
    'Its low density (1.876 g/cm³) implies a porous rubble-pile interior of carbonaceous rock and possibly minor ice pockets.',
  motionDescription:
    'Orbiting just 6,000 km above the Martian surface in 7 hours 39 minutes, Phobos sits below Mars’s synchronous orbit. Tidal drag pulls it inward by ~1.8 cm/year toward eventual disruption into a ring or impact within ~30–50 million years.',
  featured: false,
  explorerPosition: [15.4, 1.1, -2.0],
  metrics: {
    diameter: { label: 'Dimensions', value: '27 × 22 × 18', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '1.066 × 10¹⁶', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    temperature: { label: 'Surface Temp', value: '~233', unit: 'K', status: 'estimated', note: 'Peak sunlit side; cold side drops below 160 K.', referenceId: 'jpl-sbdb' },
    gravity: { label: 'Surface Gravity', value: '0.0057', unit: 'm/s²', status: 'estimated', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '0.319', unit: 'days', status: 'verified', note: '7 h 39 m.', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 9376, aDot: 0, e: 0.0151, eDot: 0, i: 1.093, iDot: 0,
    L: 40, LDot: 0, longPeri: 0, longPeriDot: 0, longNode: 0, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 0.3189, rotationPeriodHours: 7.65, axialTiltDeg: 0,
    parentId: 'mars', isPlanetocentric: true, displayOrbitRadius: 1.25,
  },
  visualProfile: {
    rendererType: 'small-body', primaryColor: '#6f655c', secondaryColor: '#48413c', accentColor: '#8d8075',
    radiusScale: 0.12, radiusKm: 11.27, isArtisticRepresentation: false,
    representationNote: 'Irregular procedural rocky body scaled up for visibility around Mars.',
  },
  relatedIds: ['mars', 'bennu', 'vesta'],
  referenceIds: ['jpl-sbdb'],
  tags: ['moon', 'mars', 'solar-system', 'irregular'],
};
