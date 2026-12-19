import type { CelestialObject } from '@/types/celestial';

export const sombreroGalaxy: CelestialObject = {
  id: 'sombrero-galaxy',
  slug: 'sombrero-galaxy',
  name: 'Sombrero Galaxy',
  designation: 'M104 · NGC 4594',
  subtitle: 'Edge-on galaxy ringed by a luminous symmetrical dust lane',
  category: 'galaxy',
  region: 'extragalactic',
  summary:
    'Celebrated for its dazzling central bulge and razor-sharp dark dust ring, M104 sits 31.1 million light-years away hosting ~2,000 globular clusters and a billion-solar-mass black hole.',
  overview:
    'JWST mid-infrared observations revealed clumpy cold dust and PAH molecules threading the outer ring while confirming an unusually massive ancient halo.',
  structureDescription:
    'Unusual hybrid exhibiting traits of both a giant elliptical halo and a crisp spiral dust disk.',
  motionDescription:
    'Receding from the Milky Way near 1,024 km/s as cosmic expansion stretches intergalactic distances.',
  featured: false,
  explorerPosition: [74, -8, -82],
  metrics: {
    diameter: { label: 'Disk Diameter', value: '~50,000', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    distanceFromEarth: { label: 'Distance from Earth', value: '31.1 × 10⁶', unit: 'ly', status: 'verified', referenceId: 'esa-hubble-jwst' },
    mass: { label: 'Central Black Hole', value: '~10⁹', unit: 'M☉', status: 'estimated', referenceId: 'esa-hubble-jwst' },
  },
  visualProfile: {
    rendererType: 'galaxy', primaryColor: '#fde68a', secondaryColor: '#f59e0b', accentColor: '#94a3b8',
    galaxyType: 'elliptical', radiusScale: 4.5, isArtisticRepresentation: true,
    representationNote: 'Procedural bulge-dominated particle galaxy approximating M104’s edge-on silhouette.',
  },
  relatedIds: ['whirlpool-galaxy', 'm87-star', 'virgo-supercluster'],
  referenceIds: ['esa-hubble-jwst'],
  tags: ['galaxy', 'messier', 'extragalactic', 'jwst'],
};
