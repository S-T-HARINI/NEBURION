import type { CelestialObject } from '@/types/celestial';

export const crabNebula: CelestialObject = {
  id: 'crab-nebula',
  slug: 'crab-nebula',
  name: 'Crab Nebula',
  designation: 'M1 · NGC 1952',
  subtitle: 'Expanding supernova remnant powered by a central pulsar',
  category: 'nebula',
  region: 'milky-way',
  summary:
    'The shattered stellar envelope of a supernova witnessed on Earth in 1054 CE, expanding outward at roughly 1,500 km/s across 11 light-years of Taurus.',
  overview:
    'At the nebula’s heart beats the Crab Pulsar, injecting relativistic electrons that generate eerie blue synchrotron emission threading inside crimson filaments of hydrogen, sulfur, and oxygen.',
  structureDescription:
    'A complex cage of Rayleigh–Taylor ionized filaments enriched with heavy elements synthesized inside the progenitor star and during core collapse.',
  motionDescription:
    'Continues to expand radially and slightly accelerate due to outward pressure from the central pulsar wind nebula.',
  featured: false,
  explorerPosition: [-46, 17, -40],
  metrics: {
    diameter: { label: 'Span', value: '~11', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    mass: { label: 'Ejecta Mass', value: '~4.6', unit: 'M☉', uncertainty: '±1.8', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    distanceFromEarth: { label: 'Distance from Earth', value: '~6,500', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    age: { label: 'Age Since SN 1054', value: '972', unit: 'years', status: 'verified', referenceId: 'esa-hubble-jwst' },
  },
  visualProfile: {
    rendererType: 'nebula', primaryColor: '#38bdf8', secondaryColor: '#f97316', accentColor: '#e0f2fe',
    nebulaType: 'supernova-remnant', radiusScale: 3.1, isArtisticRepresentation: true,
    representationNote: 'Procedural synchrotron-and-filament shader reflecting multi-wavelength HST/Chandra/JWST observations.',
  },
  relatedIds: ['crab-pulsar', 'betelgeuse', 'ring-nebula'],
  referenceIds: ['esa-hubble-jwst', 'neburion-procedural'],
  tags: ['nebula', 'supernova-remnant', 'messier', 'pulsar'],
};
