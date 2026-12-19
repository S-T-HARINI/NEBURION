import type { CelestialObject } from '@/types/celestial';

export const crabPulsar: CelestialObject = {
  id: 'crab-pulsar',
  slug: 'crab-pulsar',
  name: 'Crab Pulsar',
  designation: 'PSR B0531+21',
  subtitle: 'Neutron star spinning 30 times per second inside the Crab Nebula',
  category: 'star',
  region: 'milky-way',
  summary:
    'The collapsed, city-sized remnant of the SN 1054 supernova, the Crab Pulsar sweeps intense beams of radio, optical, X-ray, and gamma radiation across space 30.2 times every second.',
  overview:
    'Born from a core-collapse explosion recorded by astronomers in 1054 CE, its rapidly spinning magnetized wind energizes the entire expanding Crab Nebula filamentary shell.',
  structureDescription:
    'A ~20 km diameter sphere of nuclear-density neutron matter carrying roughly 1.4 solar masses, wrapped in an iron-ion crust and a magnetosphere near 10⁸ tesla (10¹² gauss).',
  motionDescription:
    'Rotation period is 33.7 ms, steadily slowing by ~38 nanoseconds each day as rotational kinetic energy converts into electromagnetic radiation and relativistic particles.',
  featured: true,
  explorerPosition: [-44, 15, -38],
  metrics: {
    diameter: { label: 'Diameter', value: '~20', unit: 'km', status: 'inferred', referenceId: 'simbad-stars' },
    mass: { label: 'Mass', value: '~1.4', unit: 'M☉', status: 'estimated', referenceId: 'simbad-stars' },
    temperature: { label: 'Surface Temp', value: '~1.6 × 10⁶', unit: 'K', status: 'estimated', referenceId: 'simbad-stars' },
    rotation: { label: 'Spin Period', value: '33.7', unit: 'ms', status: 'verified', note: '30.2 rotations per second.', referenceId: 'simbad-stars' },
    distanceFromEarth: { label: 'Distance from Earth', value: '~6,500', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    age: { label: 'Remnant Age', value: '972', unit: 'years', status: 'verified', note: 'Supernova observed July 1054 CE.', referenceId: 'esa-hubble-jwst' },
  },
  visualProfile: {
    rendererType: 'star', primaryColor: '#67e8f9', secondaryColor: '#3b82f6', accentColor: '#f0f9ff',
    radiusScale: 0.85, spectralClass: 'Pulsar', isArtisticRepresentation: true,
    representationNote: 'Conceptual neutron star and relativistic magnetic poles; actual 20-km surface cannot be optically resolved.',
  },
  relatedIds: ['crab-nebula', 'betelgeuse', 'cygnus-x1', 'sirius-b'],
  referenceIds: ['simbad-stars', 'esa-hubble-jwst', 'neburion-procedural'],
  tags: ['neutron-star', 'pulsar', 'stellar-remnant', 'supernova'],
};
