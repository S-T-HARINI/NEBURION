import type { CelestialObject } from '@/types/celestial';

export const triangulum: CelestialObject = {
  id: 'triangulum',
  slug: 'triangulum',
  name: 'Triangulum Galaxy',
  designation: 'M33 · NGC 598',
  subtitle: 'Face-on spiral galaxy brimming with active star nurseries',
  category: 'galaxy',
  region: 'extragalactic',
  summary:
    'The third-largest member of the Local Group, M33 lacks a central bar or massive black hole yet produces new stars at a much higher rate per unit area than Andromeda.',
  overview:
    'Its prominent H II region NGC 604 spans nearly 1,500 light-years—dozens of times wider than the Orion Nebula.',
  structureDescription:
    'A loosely wound SA(s)cd spiral disk containing roughly 40 billion stars.',
  motionDescription:
    'Located ~2.73 million light-years away, M33 may be gravitationally bound to or approaching the Andromeda system.',
  featured: false,
  explorerPosition: [60, 8, -56],
  metrics: {
    diameter: { label: 'Disk Diameter', value: '~61,000', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    mass: { label: 'Estimated Mass', value: '~5 × 10¹⁰', unit: 'M☉', status: 'estimated', referenceId: 'esa-gaia-dr3' },
    distanceFromEarth: { label: 'Distance from Earth', value: '2.73 × 10⁶', unit: 'ly', status: 'estimated', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'galaxy', primaryColor: '#67e8f9', secondaryColor: '#e0f2fe', accentColor: '#f472b6',
    galaxyType: 'spiral', radiusScale: 4.1, isArtisticRepresentation: true,
    representationNote: 'Procedural loosely wound spiral disk highlighting blue star-forming arms.',
  },
  relatedIds: ['andromeda', 'milky-way', 'whirlpool-galaxy'],
  referenceIds: ['esa-hubble-jwst', 'esa-gaia-dr3'],
  tags: ['galaxy', 'spiral', 'local-group', 'messier'],
};
