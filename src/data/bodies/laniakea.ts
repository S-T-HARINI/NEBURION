import type { CelestialObject } from '@/types/celestial';

export const laniakea: CelestialObject = {
  id: 'laniakea',
  slug: 'laniakea',
  name: 'Laniakea Supercluster',
  designation: 'Cosmic Basin of Attraction',
  subtitle: 'Immense 520-million-light-year supercluster containing the Milky Way',
  category: 'large-scale-structure',
  region: 'cosmic-web',
  summary:
    'Defined in 2014 by peculiar galaxy velocity flows, Laniakea (“immeasurable heaven” in Hawaiian) encompasses roughly 100,000 galaxies flowing toward the Great Attractor.',
  overview:
    'Rather than a static wall, Laniakea is mapped dynamically by mapping where galaxies gravitate once uniform cosmic expansion is subtracted.',
  structureDescription:
    'An intricate web of galaxy filaments draining toward the Norma/Great Attractor region, encompassing the Virgo, Hydra–Centaurus, and Pavo–Indus superclusters.',
  motionDescription:
    'Because dark energy accelerates cosmic expansion, Laniakea is not permanently gravitationally bound and will slowly disperse over tens of billions of years.',
  featured: true,
  explorerPosition: [108, -10, -124],
  metrics: {
    diameter: { label: 'Span', value: '~520 × 10⁶', unit: 'ly', status: 'estimated', referenceId: 'tully-laniakea-2014' },
    mass: { label: 'Estimated Mass', value: '~10¹⁷', unit: 'M☉', status: 'estimated', note: '~100,000 major galaxies.', referenceId: 'tully-laniakea-2014' },
  },
  visualProfile: {
    rendererType: 'galaxy', primaryColor: '#a78bfa', secondaryColor: '#38bdf8', accentColor: '#fef08a',
    galaxyType: 'web', radiusScale: 7.4, isArtisticRepresentation: true,
    representationNote: 'Artistic filamentary network inspired by Cosmicflows velocity-basin visualizations.',
  },
  relatedIds: ['virgo-supercluster', 'milky-way', 'andromeda'],
  referenceIds: ['tully-laniakea-2014', 'neburion-procedural'],
  tags: ['large-scale-structure', 'supercluster', 'cosmic-web', 'laniakea'],
};
