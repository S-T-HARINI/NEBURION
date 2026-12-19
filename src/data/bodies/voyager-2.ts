import type { CelestialObject } from '@/types/celestial';

export const voyager2: CelestialObject = {
  id: 'voyager-2',
  slug: 'voyager-2',
  name: 'Voyager 2',
  designation: 'NASA Grand Tour Probe',
  subtitle: 'Only spacecraft ever to visit all four giant planets',
  category: 'mission',
  region: 'nearby-stars',
  summary:
    'Taking advantage of a rare 176-year planetary alignment, Voyager 2 completed the historic Grand Tour of Jupiter, Saturn, Uranus, and Neptune before entering interstellar space in 2018.',
  overview:
    'Voyager 2 remains our sole close-up visitor to the ice giants Uranus and Neptune, revealing Triton’s nitrogen geysers, Neptune’s Great Dark Spot, and tilted magnetic fields.',
  structureDescription:
    'Twin sister probe to Voyager 1 with identical high-gain dish, RTG power assembly, and working plasma science instrument.',
  motionDescription:
    'Heading south of the ecliptic plane at ~15.4 km/s beyond 138 AU.',
  featured: false,
  explorerPosition: [35, -7, 14],
  metrics: {
    distanceFromEarth: { label: 'Distance from Sun', value: '>138', unit: 'AU', status: 'estimated', referenceId: 'nasa-science-missions' },
    mass: { label: 'Launch Mass', value: '825.5', unit: 'kg', status: 'verified', referenceId: 'nasa-science-missions' },
  },
  visualProfile: {
    rendererType: 'spacecraft', primaryColor: '#cbd5e1', secondaryColor: '#eab308', accentColor: '#38bdf8',
    spacecraftType: 'probe', radiusScale: 0.68, isArtisticRepresentation: false,
    representationNote: 'Simplified 3D model of the Voyager twin bus and parabolic dish.',
  },
  relatedIds: ['voyager-1', 'jupiter', 'saturn', 'uranus', 'neptune', 'triton'],
  referenceIds: ['nasa-science-missions'],
  tags: ['mission', 'spacecraft', 'grand-tour', 'interstellar', 'nasa'],
  missionData: {
    agency: 'NASA / JPL',
    launchDate: 'August 20, 1977',
    status: 'Extended Mission',
    destination: 'Jupiter, Saturn, Uranus, Neptune & Interstellar Space',
    missionType: 'Outer Planet Grand Tour',
    discoveries: [
      'Discovered 11 moons around Uranus and 6 around Neptune.',
      'Revealed active cryovolcanic nitrogen plumes on Neptune’s moon Triton.',
      'Measured unexpectedly large magnetic-field tilts at both ice giants.',
      'Confirmed sharp heliopause crossing in November 2018.',
    ],
    milestones: [
      { date: '1977-08', title: 'Launch', description: 'Launched 16 days before Voyager 1 on a slightly slower trajectory.', status: 'verified' },
      { date: '1986-01', title: 'Uranus Encounter', description: 'First and only close-up visit to Uranus.', status: 'verified' },
      { date: '1989-08', title: 'Neptune & Triton Encounter', description: 'Only spacecraft flyby of Neptune and its captured moon Triton.', status: 'verified' },
      { date: '2018-11', title: 'Interstellar Transition', description: 'Exited the heliosphere 119 AU from the Sun.', status: 'verified' },
    ],
  },
};
