import type { CelestialObject } from '@/types/celestial';

export const andromeda: CelestialObject = {
  id: 'andromeda',
  slug: 'andromeda',
  name: 'Andromeda Galaxy',
  designation: 'M31 · NGC 224',
  subtitle: 'Nearest major spiral galaxy and largest member of the Local Group',
  category: 'galaxy',
  region: 'extragalactic',
  summary:
    'Lying 2.537 million light-years away, Andromeda contains roughly one trillion stars and is the most distant object easily visible to the unaided human eye.',
  overview:
    'M31 spans ~152,000 light-years across—wider than the Milky Way—and hosts multiple star-forming dust rings alongside satellite galaxies M32 and M110.',
  structureDescription:
    'An SA(s)b spiral galaxy anchored by a double-peaked nucleus and a central supermassive black hole estimated around 1–2 × 10⁸ solar masses.',
  motionDescription:
    'Blueshifted at ~301 km/s relative to the Sun (~110 km/s radial approach toward the Milky Way), M31 is on course to merge with our galaxy into “Milkomeda” in ~4.5 Gyr.',
  featured: true,
  explorerPosition: [52, 16, -68],
  metrics: {
    diameter: { label: 'Disk Diameter', value: '~152,000', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    mass: { label: 'Total Mass', value: '~1.2 – 1.5 × 10¹²', unit: 'M☉', status: 'estimated', note: 'Uncertain dark-matter halo profile.', referenceId: 'esa-gaia-dr3' },
    distanceFromEarth: { label: 'Distance from Earth', value: '2.537 × 10⁶', unit: 'ly', uncertainty: '±0.07 × 10⁶', status: 'verified', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'galaxy', primaryColor: '#a5b4fc', secondaryColor: '#fde68a', accentColor: '#38bdf8',
    galaxyType: 'spiral', radiusScale: 6.0, isArtisticRepresentation: true,
    representationNote: 'Procedural spiral star-particle representation inspired by deep optical/IR surveys of M31.',
  },
  relatedIds: ['milky-way', 'triangulum', 'virgo-supercluster'],
  referenceIds: ['esa-hubble-jwst', 'esa-gaia-dr3'],
  tags: ['galaxy', 'spiral', 'local-group', 'messier'],
};
