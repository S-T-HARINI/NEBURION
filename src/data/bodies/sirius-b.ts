import type { CelestialObject } from '@/types/celestial';

export const siriusB: CelestialObject = {
  id: 'sirius-b',
  slug: 'sirius-b',
  name: 'Sirius B',
  designation: 'α Canis Majoris B · DA2',
  subtitle: 'Earth-sized white dwarf carrying the mass of the Sun',
  category: 'star',
  region: 'nearby-stars',
  summary:
    'The closest known white dwarf to Earth, Sirius B is the extraordinarily dense crystalline core left behind after a 5-solar-mass progenitor exhausted its fuel ~120 million years ago.',
  overview:
    'Compressing 1.018 solar masses into a sphere slightly smaller than Earth yields a surface gravity roughly 350,000 times stronger than Earth’s and a gravitational redshift predicted by General Relativity.',
  structureDescription:
    'Supported by electron degeneracy pressure, Sirius B comprises a carbon–oxygen interior surrounded by a thin pure-hydrogen atmosphere.',
  motionDescription:
    'Completes a 50.13-year eccentric binary orbit around Sirius A.',
  featured: false,
  explorerPosition: [-26.5, 3.2, -9.2],
  metrics: {
    diameter: { label: 'Diameter', value: '11,680', unit: 'km', status: 'estimated', note: '~0.0084 solar radii (smaller than Earth).', referenceId: 'simbad-stars' },
    mass: { label: 'Mass', value: '1.018', unit: 'M☉', uncertainty: '±0.011', status: 'verified', referenceId: 'simbad-stars' },
    temperature: { label: 'Effective Temp', value: '25,200', unit: 'K', status: 'verified', referenceId: 'simbad-stars' },
    luminosity: { label: 'Luminosity', value: '0.056', unit: 'L☉', status: 'estimated', referenceId: 'simbad-stars' },
    spectralType: { label: 'Spectral Class', value: 'DA2', status: 'verified', referenceId: 'simbad-stars' },
    distanceFromEarth: { label: 'Distance from Earth', value: '8.60', unit: 'ly', status: 'verified', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'star', primaryColor: '#e0f2fe', secondaryColor: '#7dd3fc', accentColor: '#ffffff',
    radiusScale: 0.72, spectralClass: 'DA2', isArtisticRepresentation: true,
    representationNote: 'Compact high-temperature white dwarf shader enlarged relative to Sirius A for legibility.',
  },
  relatedIds: ['sirius-a', 'crab-pulsar', 'ring-nebula'],
  referenceIds: ['esa-gaia-dr3', 'simbad-stars'],
  tags: ['star', 'white-dwarf', 'stellar-remnant', 'binary'],
};
