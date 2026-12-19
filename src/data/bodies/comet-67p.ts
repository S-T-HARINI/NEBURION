import type { CelestialObject } from '@/types/celestial';

export const comet67p: CelestialObject = {
  id: 'comet-67p',
  slug: 'comet-67p',
  name: 'Comet 67P',
  designation: '67P/Churyumov–Gerasimenko',
  subtitle: 'Bilobed Jupiter-family comet explored in orbit by Rosetta',
  category: 'small-body',
  region: 'solar-system',
  summary:
    'Famous for its rubber-duck bilobed silhouette, 67P was escorted for two years by ESA’s Rosetta spacecraft, which deployed the Philae lander onto its dark icy cliffs.',
  overview:
    'Rosetta detected molecular oxygen, phosphorus, and the amino acid glycine around 67P—deepening insights into how comets deliver primordial chemistry to young planets.',
  structureDescription:
    'Two fused lobes spanning ~4.3 km across with porous low-density interior (~0.53 g/cm³) and layered rocky terraces.',
  motionDescription:
    'Follows a 6.44-year elliptical orbit between 1.24 and 5.68 AU.',
  featured: false,
  explorerPosition: [18.1, -2.5, 9.2],
  metrics: {
    diameter: { label: 'Max Dimension', value: '~4.3', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '9.98 × 10¹²', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '6.44', unit: 'years', status: 'verified', referenceId: 'jpl-sbdb' },
    eccentricity: { label: 'Eccentricity', value: '0.641', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  visualProfile: {
    rendererType: 'small-body', primaryColor: '#5c5854', secondaryColor: '#302e2b', accentColor: '#90a4ae',
    radiusScale: 0.14, isArtisticRepresentation: false,
    representationNote: 'Procedural low-albedo nucleus reflecting Rosetta OSIRIS observations.',
  },
  relatedIds: ['halleys-comet', 'bennu', 'jupiter'],
  referenceIds: ['jpl-sbdb'],
  tags: ['comet', 'rosetta', 'solar-system'],
};
