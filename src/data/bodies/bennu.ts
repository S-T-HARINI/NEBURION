import type { CelestialObject } from '@/types/celestial';

export const bennu: CelestialObject = {
  id: 'bennu',
  slug: 'bennu',
  name: 'Bennu',
  designation: '101955 Bennu',
  subtitle: 'Carbon-rich near-Earth rubble-pile asteroid sampled by OSIRIS-REx',
  category: 'small-body',
  region: 'solar-system',
  summary:
    'A spinning-top-shaped carbonaceous asteroid whose pristine regolith samples returned by OSIRIS-REx in 2023 revealed water-bearing clays, carbon, and organic building blocks.',
  overview:
    'Bennu preserves material from the earliest epochs of planetesimal accretion over 4.5 billion years ago and has a low but closely monitored impact probability late in the 22nd century.',
  structureDescription:
    'Loosely bound rubble pile of boulders and regolith with ~40% interior porosity.',
  motionDescription:
    'Orbits the Sun every 1.20 years between 0.90 and 1.36 AU, rotating every 4.296 hours.',
  featured: false,
  explorerPosition: [13.5, -1.6, 5.1],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '0.49', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '7.329 × 10¹⁰', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '436.6', unit: 'days', status: 'verified', referenceId: 'jpl-sbdb' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '1.126', unit: 'AU', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  visualProfile: {
    rendererType: 'small-body', primaryColor: '#4a4744', secondaryColor: '#292725', accentColor: '#75706a',
    radiusScale: 0.14, isArtisticRepresentation: false,
    representationNote: 'Dark carbonaceous irregular geometry inspired by OSIRIS-REx laser altimetry.',
  },
  relatedIds: ['vesta', 'earth', 'comet-67p'],
  referenceIds: ['jpl-sbdb', 'nasa-science-missions'],
  tags: ['asteroid', 'near-earth', 'sample-return', 'solar-system'],
};
