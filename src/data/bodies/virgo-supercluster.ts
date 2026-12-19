import type { CelestialObject } from '@/types/celestial';

export const virgoSupercluster: CelestialObject = {
  id: 'virgo-supercluster',
  slug: 'virgo-supercluster',
  name: 'Virgo Supercluster',
  designation: 'Local Supercluster',
  subtitle: 'Vast galactic filament containing over 100 galaxy groups and clusters',
  category: 'large-scale-structure',
  region: 'cosmic-web',
  summary:
    'Spanning roughly 110 million light-years, the Virgo Supercluster encompasses the Virgo Cluster near its heart alongside our own Local Group on its outskirts.',
  overview:
    'Now understood as a major lobe of the even larger Laniakea Supercluster, it links tens of thousands of galaxies—including M87—via gravity and dark-matter filaments.',
  structureDescription:
    'A flattened disk component containing ~60% of bright galaxies paired with a sparse spherical halo of filaments.',
  motionDescription:
    'Members exhibit peculiar infall velocities toward the Virgo Cluster center overlaid on the Hubble–Lemaître cosmic expansion.',
  featured: false,
  explorerPosition: [92, 18, -108],
  metrics: {
    diameter: { label: 'Span', value: '~110 × 10⁶', unit: 'ly', status: 'estimated', referenceId: 'tully-laniakea-2014' },
    mass: { label: 'Estimated Mass', value: '~1.5 × 10¹⁵', unit: 'M☉', status: 'estimated', referenceId: 'tully-laniakea-2014' },
  },
  visualProfile: {
    rendererType: 'galaxy', primaryColor: '#818cf8', secondaryColor: '#22d3ee', accentColor: '#e0e7ff',
    galaxyType: 'web', radiusScale: 6.2, isArtisticRepresentation: true,
    representationNote: 'Schematic cosmic-web node cluster representing thousands of unresolved galaxies.',
  },
  relatedIds: ['laniakea', 'm87-star', 'milky-way', 'andromeda'],
  referenceIds: ['tully-laniakea-2014', 'neburion-procedural'],
  tags: ['large-scale-structure', 'supercluster', 'cosmic-web', 'virgo'],
};
