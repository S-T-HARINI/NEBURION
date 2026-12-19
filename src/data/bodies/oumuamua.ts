import type { CelestialObject } from '@/types/celestial';

export const oumuamua: CelestialObject = {
  id: 'oumuamua',
  slug: 'oumuamua',
  name: '1I/ʻOumuamua',
  designation: '1I/2017 U1',
  subtitle: 'First confirmed interstellar object detected passing through our Solar System',
  category: 'small-body',
  region: 'nearby-stars',
  summary:
    'Discovered in October 2017 on an unbound hyperbolic trajectory (e ≈ 1.20), ʻOumuamua swept inside Mercury’s orbit before departing permanently back into interstellar space.',
  overview:
    'Extreme brightness variations indicated a strongly elongated or pancake-like tumbling shape, while subtle non-gravitational acceleration sparked intense ongoing astrophysical debate over outgassing mechanisms (e.g., hydrogen or nitrogen ice).',
  structureDescription:
    'Exact shape, composition, and mass remain unknown because the object was never optically resolved by any telescope or spacecraft.',
  motionDescription:
    'Entered at ~26 km/s excess hyperbolic speed relative to the Sun and reached ~87.7 km/s at perihelion (0.256 AU).',
  featured: false,
  explorerPosition: [-12, 8, 12],
  metrics: {
    diameter: { label: 'Estimated Length', value: '~100–400', unit: 'm', status: 'estimated', note: 'Inferred from light-curve amplitude & assumed albedo.', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: null, status: 'unknown', note: 'Unmeasured due to absence of close flyby.', referenceId: 'jpl-sbdb' },
    eccentricity: { label: 'Eccentricity', value: '1.201', status: 'verified', note: 'Strongly unbound hyperbolic orbit.', referenceId: 'jpl-sbdb' },
    composition: { label: 'Composition', value: null, status: 'unknown', note: 'No coma or spectral absorption lines firmly detected.', referenceId: 'jpl-sbdb' },
  },
  visualProfile: {
    rendererType: 'small-body', primaryColor: '#8d5d50', secondaryColor: '#4c322c', accentColor: '#c48f7c',
    radiusScale: 0.14, isArtisticRepresentation: true,
    representationNote: 'Unresolved interstellar visitor; elongated reddish geometry is an artistic interpretation based on light-curve constraints.',
  },
  relatedIds: ['halleys-comet', 'proxima-centauri', 'voyager-1'],
  referenceIds: ['jpl-sbdb', 'neburion-procedural'],
  tags: ['interstellar', 'hyperbolic', 'small-body', 'mystery'],
};
