import type { CelestialObject } from '@/types/celestial';

export const jwst: CelestialObject = {
  id: 'jwst',
  slug: 'jwst',
  name: 'James Webb Space Telescope',
  designation: 'JWST · Sun–Earth L2',
  subtitle: 'Premier infrared observatory peering back to cosmic dawn',
  category: 'mission',
  region: 'solar-system',
  summary:
    'With a 6.5-meter gold-coated beryllium segmented primary mirror shielded by a five-layer tennis-court-sized sunshield, JWST captures faint infrared light from the earliest galaxies and exoplanet atmospheres.',
  overview:
    'A joint NASA–ESA–CSA mission orbiting the Sun–Earth L2 Lagrange point 1.5 million km from Earth, JWST observes wavelengths from 0.6 to 28.5 micrometers to pierce cosmic dust clouds.',
  structureDescription:
    '18 hexagonal gold-plated beryllium mirror segments kept below 50 K passively by the Kapton sunshield, with MIRI cooled actively to ~6.7 K.',
  motionDescription:
    'Executes a wide halo orbit around the Sun–Earth L2 point, keeping Sun, Earth, and Moon perpetually behind its sunshield.',
  featured: true,
  explorerPosition: [13.9, 1.8, 6.4],
  metrics: {
    distanceFromEarth: { label: 'Orbital Location', value: '~1.5 × 10⁶', unit: 'km', status: 'verified', note: 'Sun–Earth L2 halo orbit.', referenceId: 'nasa-science-missions' },
    diameter: { label: 'Primary Mirror', value: '6.5', unit: 'm', status: 'verified', referenceId: 'nasa-science-missions' },
    mass: { label: 'Launch Mass', value: '6,161', unit: 'kg', status: 'verified', referenceId: 'nasa-science-missions' },
  },
  visualProfile: {
    rendererType: 'spacecraft', primaryColor: '#eab308', secondaryColor: '#94a3b8', accentColor: '#22d3ee',
    spacecraftType: 'telescope', radiusScale: 0.78, isArtisticRepresentation: false,
    representationNote: 'Simplified geometry depicting the segmented golden mirror and layered sunshield.',
  },
  relatedIds: ['hubble', 'earth', 'orion-nebula', 'eagle-nebula', 'trappist-1e', 'ring-nebula'],
  referenceIds: ['nasa-science-missions', 'esa-hubble-jwst'],
  tags: ['mission', 'telescope', 'infrared', 'jwst', 'nasa', 'esa'],
  missionData: {
    agency: 'NASA / ESA / CSA',
    launchDate: 'December 25, 2021',
    status: 'Active',
    destination: 'Sun–Earth L2 Halo Orbit',
    missionType: 'Infrared Space Observatory',
    discoveries: [
      'Identified luminous galaxies formed less than 300 million years after the Big Bang.',
      'Detected CO₂, CH₄, and H₂O vapor in transiting exoplanet atmospheres.',
      'Resolved intricate protoplanetary disks inside the Orion Nebula and Pillars of Creation.',
      'Provided new mid-IR clarity on the Ring Nebula and Sombrero Galaxy dust rings.',
    ],
    milestones: [
      { date: '2021-12', title: 'Ariane 5 Launch', description: 'Flawless launch from Kourou conserving over 20 years of station-keeping propellant.', status: 'verified' },
      { date: '2022-01', title: 'L2 Arrival & Sunshield Deployment', description: 'Completed 344 single-point deployments across space.', status: 'verified' },
      { date: '2022-07', title: 'First Deep Field Released', description: 'Delivered sharpest infrared view of the distant universe to date.', status: 'verified' },
    ],
  },
};
