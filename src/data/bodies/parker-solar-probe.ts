import type { CelestialObject } from '@/types/celestial';

export const parkerSolarProbe: CelestialObject = {
  id: 'parker-solar-probe',
  slug: 'parker-solar-probe',
  name: 'Parker Solar Probe',
  designation: 'PSP · Heliospheric Explorer',
  subtitle: 'Fastest human-made object ever, touching the Sun’s corona',
  category: 'mission',
  region: 'solar-system',
  summary:
    'Shielded by an 11.4-cm carbon-composite heat shield, Parker Solar Probe dives repeatedly inside 10 solar radii to sample the solar wind and coronal heating mechanisms directly.',
  overview:
    'Using seven Venus gravity assists to shed orbital angular momentum, PSP achieved peak perihelion speeds exceeding 690,000 km/h (~192 km/s).',
  structureDescription:
    'Carbon-foam Thermal Protection System enduring ~1,400 °C while keeping instruments near room temperature behind its shadow.',
  motionDescription:
    'Highly elliptical solar orbit diving to ~6.1 million km above the photosphere every 88 days.',
  featured: false,
  explorerPosition: [3.2, 0.9, 1.4],
  metrics: {
    mass: { label: 'Launch Mass', value: '685', unit: 'kg', status: 'verified', referenceId: 'nasa-science-missions' },
    extra: [{ label: 'Peak Speed', value: '~192', unit: 'km/s', status: 'verified', note: 'Fastest human-made object ever.', referenceId: 'nasa-science-missions' }],
  },
  visualProfile: {
    rendererType: 'spacecraft', primaryColor: '#94a3b8', secondaryColor: '#f97316', accentColor: '#fef08a',
    spacecraftType: 'solar-probe', radiusScale: 0.56, isArtisticRepresentation: false,
    representationNote: 'Simplified spacecraft with hexagonal forward carbon heat shield.',
  },
  relatedIds: ['sun', 'mercury', 'venus'],
  referenceIds: ['nasa-science-missions'],
  tags: ['mission', 'solar', 'nasa', 'speed-record'],
  missionData: {
    agency: 'NASA / JHU APL',
    launchDate: 'August 12, 2018',
    status: 'Active',
    destination: 'Solar Corona',
    missionType: 'In-Situ Heliophysics Probe',
    discoveries: [
      'First spacecraft to fly inside the Sun’s Alfvén critical surface (“touching the Sun”).',
      'Discovered magnetic “switchbacks” driving solar wind acceleration.',
      'Observed Venus’s faint thermal surface glow piercing clouds at night.',
    ],
    milestones: [
      { date: '2018-08', title: 'Launch', description: 'Lifted off on Delta IV Heavy.', status: 'verified' },
      { date: '2021-04', title: 'Entered Solar Corona', description: 'Crossed Alfvén surface inside 18.8 solar radii.', status: 'verified' },
      { date: '2024-12', title: 'Closest Perihelion', description: 'Dipped within 6.1 million km of the solar surface at 692,000 km/h.', status: 'verified' },
    ],
  },
};
