import type { CelestialObject } from '@/types/celestial';

export const whirlpoolGalaxy: CelestialObject = {
  id: 'whirlpool-galaxy',
  slug: 'whirlpool-galaxy',
  name: 'Whirlpool Galaxy',
  designation: 'M51 · NGC 5194',
  subtitle: 'Grand-design spiral galaxy sculpted by tidal interaction',
  category: 'galaxy',
  region: 'extragalactic',
  summary:
    'The first galaxy recognized to display spiral structure (1845), M51’s textbook grand-design arms are amplified by gravitational tugging from its yellow companion galaxy NGC 5195.',
  overview:
    'Tidal waves sweeping through M51’s interstellar gas compress molecular clouds, triggering brilliant pink-magenta chains of newborn stars along its arms.',
  structureDescription:
    'A classic SA(s)bc grand-design spiral ~76,900 light-years across with a Seyfert 2 active galactic nucleus.',
  motionDescription:
    'Situated roughly 23–31 million light-years away (active distance calibration studies continue), interacting over hundreds of millions of years with NGC 5195.',
  featured: false,
  explorerPosition: [66, -18, -68],
  metrics: {
    diameter: { label: 'Disk Diameter', value: '~76,900', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    distanceFromEarth: { label: 'Distance from Earth', value: '~27 × 10⁶', unit: 'ly', uncertainty: '±4 × 10⁶', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    mass: { label: 'Estimated Mass', value: '~1.6 × 10¹¹', unit: 'M☉', status: 'estimated', referenceId: 'esa-hubble-jwst' },
  },
  visualProfile: {
    rendererType: 'galaxy', primaryColor: '#60a5fa', secondaryColor: '#e879f9', accentColor: '#fef3c7',
    galaxyType: 'spiral', radiusScale: 4.8, isArtisticRepresentation: true,
    representationNote: 'Procedural grand-design spiral particle model reflecting M51 optical/infrared structure.',
  },
  relatedIds: ['sombrero-galaxy', 'triangulum', 'andromeda'],
  referenceIds: ['esa-hubble-jwst'],
  tags: ['galaxy', 'spiral', 'messier', 'interacting'],
};
