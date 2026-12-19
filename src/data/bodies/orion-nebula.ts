import type { CelestialObject } from '@/types/celestial';

export const orionNebula: CelestialObject = {
  id: 'orion-nebula',
  slug: 'orion-nebula',
  name: 'Orion Nebula',
  designation: 'M42 · NGC 1976',
  subtitle: 'Nearest massive star-forming nursery visible to the naked eye',
  category: 'nebula',
  region: 'milky-way',
  summary:
    'Spanning ~24 light-years across Orion’s sword, M42 is a turbulent H II region lit from within by the young, blazing O- and B-type stars of the Trapezium Cluster.',
  overview:
    'Hubble and JWST infrared observations have peered through M42’s dusty filaments to resolve hundreds of protoplanetary disks (“proplyds”)—nascent solar systems condensing in real time.',
  structureDescription:
    'An ionized cavity excavated in the giant Orion Molecular Cloud by ultraviolet radiation from θ¹ Orionis C, laced with shocked hydrogen ridges and dark Bok globules.',
  motionDescription:
    'Gas streams outward at tens of km/s as radiation pressure and stellar winds gradually disperse the birth cloud over millions of years.',
  featured: true,
  explorerPosition: [-38, -8, -42],
  metrics: {
    diameter: { label: 'Span', value: '~24', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    mass: { label: 'Gas Mass', value: '~2,000', unit: 'M☉', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    temperature: { label: 'Ionized Gas Temp', value: '~10,000', unit: 'K', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    distanceFromEarth: { label: 'Distance from Earth', value: '1,344', unit: 'ly', uncertainty: '±20', status: 'verified', referenceId: 'esa-hubble-jwst' },
    composition: { label: 'Composition', value: 'Ionized H, He, O III, dust, PAH organics', status: 'verified', referenceId: 'esa-hubble-jwst' },
  },
  visualProfile: {
    rendererType: 'nebula', primaryColor: '#e879f9', secondaryColor: '#38bdf8', accentColor: '#f43f5e',
    nebulaType: 'emission', radiusScale: 3.8, isArtisticRepresentation: true,
    representationNote: 'Procedural volumetric ionized-gas shader inspired by HST/JWST false-color narrowband palettes.',
  },
  relatedIds: ['eagle-nebula', 'betelgeuse', 'rigel', 'jwst'],
  referenceIds: ['esa-hubble-jwst', 'neburion-procedural'],
  tags: ['nebula', 'star-formation', 'hii-region', 'messier', 'jwst'],
};
