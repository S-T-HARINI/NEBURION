import type { CelestialObject } from '@/types/celestial';

export const milkyWay: CelestialObject = {
  id: 'milky-way',
  slug: 'milky-way',
  name: 'Milky Way',
  designation: 'SBbc Barred Spiral',
  subtitle: 'Our home barred spiral galaxy housing hundreds of billions of stars',
  category: 'galaxy',
  region: 'milky-way',
  summary:
    'Spanning roughly 105,700 light-years in stellar disk diameter, the Milky Way hosts 100–400 billion stars, vast molecular clouds, and the central black hole Sagittarius A*.',
  overview:
    'ESA’s Gaia mission is mapping the 3D positions and motions of nearly two billion Milky Way stars, revealing past mergers like Gaia–Enceladus and the subtle warp of our outer galactic disk.',
  structureDescription:
    'Composed of a central bar and bulge, thin and thick spiral disks (Orion, Perseus, Scutum–Centaurus, Sagittarius arms), a spherical stellar halo, and an extended dark-matter halo dominating total mass.',
  motionDescription:
    'The Sun orbits the Galactic Center ~26,670 ly out every 225–250 million years. The Milky Way and Andromeda are approaching one another at ~110 km/s toward a merger in ~4.5 billion years.',
  featured: true,
  explorerPosition: [0, -24, -62],
  metrics: {
    diameter: { label: 'Stellar Disk Diameter', value: '~105,700', unit: 'ly', status: 'estimated', note: 'Warped outer halo extends much farther.', referenceId: 'esa-gaia-dr3' },
    mass: { label: 'Total Virial Mass', value: '~1.15 × 10¹²', unit: 'M☉', status: 'estimated', note: 'Dominated by dark matter; stellar mass ~5–6 × 10¹⁰ M☉.', referenceId: 'esa-gaia-dr3' },
    distanceFromEarth: { label: 'To Galactic Center', value: '26,670', unit: 'ly', status: 'verified', referenceId: 'eht-sgra-2022' },
    age: { label: 'Estimated Age', value: '13.6', unit: 'Gyr', status: 'estimated', note: 'Oldest halo stars formed shortly after the Big Bang.', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'galaxy', primaryColor: '#93c5fd', secondaryColor: '#fef3c7', accentColor: '#8b5cf6',
    galaxyType: 'barred-spiral', radiusScale: 5.5, isArtisticRepresentation: true,
    representationNote: 'Conceptual barred-spiral particle model; we cannot photograph the Milky Way from outside.',
  },
  relatedIds: ['sagittarius-a-star', 'andromeda', 'triangulum', 'sun', 'laniakea'],
  referenceIds: ['esa-gaia-dr3', 'eht-sgra-2022', 'neburion-procedural'],
  tags: ['galaxy', 'barred-spiral', 'local-group', 'home-galaxy'],
};
