import type { CelestialObject } from '@/types/celestial';

export const siriusA: CelestialObject = {
  id: 'sirius-a',
  slug: 'sirius-a',
  name: 'Sirius A',
  designation: 'α Canis Majoris A',
  subtitle: 'Brightest star in Earth’s night sky',
  category: 'star',
  region: 'nearby-stars',
  summary:
    'A brilliant blue-white A-type main-sequence star 8.6 light-years from Earth, Sirius A shines 25 times more luminously than the Sun alongside its white dwarf companion Sirius B.',
  overview:
    'Part of a nearby binary system, Sirius A owes its unmatched visual brightness (apparent magnitude −1.46) to both its intrinsic luminosity and proximity.',
  structureDescription:
    'With twice the Sun’s mass, Sirius A fuses hydrogen primarily via the CNO cycle inside a convective core wrapped by a radiative envelope.',
  motionDescription:
    'Sirius A and B orbit their common barycenter every 50.13 years on an eccentric path (e = 0.591).',
  featured: false,
  explorerPosition: [-28, 2, -10],
  metrics: {
    diameter: { label: 'Diameter', value: '2.38 × 10⁶', unit: 'km', status: 'verified', note: '1.711 solar radii.', referenceId: 'simbad-stars' },
    mass: { label: 'Mass', value: '2.063', unit: 'M☉', uncertainty: '±0.023', status: 'verified', referenceId: 'simbad-stars' },
    temperature: { label: 'Effective Temp', value: '9,940', unit: 'K', uncertainty: '±210', status: 'verified', referenceId: 'simbad-stars' },
    luminosity: { label: 'Luminosity', value: '25.4', unit: 'L☉', status: 'verified', referenceId: 'simbad-stars' },
    spectralType: { label: 'Spectral Class', value: 'A1V', status: 'verified', referenceId: 'simbad-stars' },
    distanceFromEarth: { label: 'Distance from Earth', value: '8.60', unit: 'ly', uncertainty: '±0.04', status: 'verified', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'star', primaryColor: '#cfe6ff', secondaryColor: '#6da9ff', accentColor: '#ffffff',
    radiusScale: 2.1, spectralClass: 'A1V', isArtisticRepresentation: true,
    representationNote: 'Procedural A1V blue-white photospheric shader informed by interferometric radius and temperature.',
  },
  relatedIds: ['sirius-b', 'vega', 'proxima-centauri'],
  referenceIds: ['esa-gaia-dr3', 'simbad-stars'],
  tags: ['star', 'binary', 'nearby-stars', 'a-type'],
};
