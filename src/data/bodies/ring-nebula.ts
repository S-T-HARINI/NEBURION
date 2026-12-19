import type { CelestialObject } from '@/types/celestial';

export const ringNebula: CelestialObject = {
  id: 'ring-nebula',
  slug: 'ring-nebula',
  name: 'Ring Nebula',
  designation: 'M57 · NGC 6720',
  subtitle: 'Luminous planetary nebula foreshowing the Sun’s distant fate',
  category: 'nebula',
  region: 'milky-way',
  summary:
    'A glowing barrel of gas ejected by an aging intermediate-mass star roughly 4,000 years ago, viewed almost down its polar axis as an iridescent ring.',
  overview:
    'UV radiation from the hot central white dwarf (~125,000 K) fluoresces concentric shells of doubly ionized oxygen, nitrogen, and sulfur. JWST resolved over 20,000 dense molecular knots inside the ring.',
  structureDescription:
    'Actually a 3D bipolar barrel tilted near our line of sight, surrounded by faint outer halos shed during earlier red-giant pulsations.',
  motionDescription:
    'Expanding radially outward at ~20–30 km/s; will fade into the interstellar medium over the next ~10,000–20,000 years.',
  featured: false,
  explorerPosition: [-15, 16, -34],
  metrics: {
    diameter: { label: 'Main Ring Diameter', value: '~2.6', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    distanceFromEarth: { label: 'Distance from Earth', value: '2,570', unit: 'ly', uncertainty: '±100', status: 'verified', referenceId: 'esa-gaia-dr3' },
    age: { label: 'Expansion Age', value: '~4,000', unit: 'years', status: 'estimated', referenceId: 'esa-hubble-jwst' },
  },
  visualProfile: {
    rendererType: 'nebula', primaryColor: '#22d3ee', secondaryColor: '#f97316', accentColor: '#a855f7',
    nebulaType: 'planetary', radiusScale: 2.35, isArtisticRepresentation: true,
    representationNote: 'Procedural toroidal emission shell reflecting HST/JWST ionized stratification.',
  },
  relatedIds: ['helix-nebula', 'sirius-b', 'vega', 'jwst'],
  referenceIds: ['esa-hubble-jwst', 'esa-gaia-dr3'],
  tags: ['nebula', 'planetary-nebula', 'messier', 'white-dwarf'],
};
