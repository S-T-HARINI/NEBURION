import type { CelestialObject } from '@/types/celestial';

export const voyager1: CelestialObject = {
  id: 'voyager-1',
  slug: 'voyager-1',
  name: 'Voyager 1',
  designation: 'NASA Deep Space Probe',
  subtitle: 'Farthest human-made object, sailing through interstellar space',
  category: 'mission',
  region: 'nearby-stars',
  summary:
    'Launched in 1977 to explore Jupiter and Saturn, Voyager 1 crossed the heliopause in August 2012 and continues transmitting plasma and magnetic field data from beyond 165 AU.',
  overview:
    'Famous for the Pale Blue Dot portrait of Earth and carrying the Golden Record, Voyager 1 communicates with Earth across more than 23 hours of one-way light travel time.',
  structureDescription:
    'A 722-kg spacecraft built around a 3.7-m high-gain parabolic dish antenna, magnetometer boom, and three plutonium-238 radioisotope thermoelectric generators (RTGs).',
  motionDescription:
    'Escaping the Solar System on a hyperbolic trajectory at ~17.0 km/s (~3.57 AU/year) toward the constellation Ophiuchus.',
  featured: true,
  explorerPosition: [37, 8, 12],
  metrics: {
    distanceFromEarth: { label: 'Distance from Sun', value: '>165', unit: 'AU', status: 'estimated', note: 'Continuously increasing ~3.57 AU/yr.', referenceId: 'nasa-science-missions' },
    mass: { label: 'Launch Mass', value: '825.5', unit: 'kg', status: 'verified', referenceId: 'nasa-science-missions' },
    extra: [
      { label: 'One-Way Light Time', value: '>22.9', unit: 'hours', status: 'estimated', referenceId: 'nasa-science-missions' },
      { label: 'Launch Date', value: '1977-09-05', status: 'verified', referenceId: 'nasa-science-missions' },
    ],
  },
  visualProfile: {
    rendererType: 'spacecraft', primaryColor: '#e2e8f0', secondaryColor: '#eab308', accentColor: '#22d3ee',
    spacecraftType: 'probe', radiusScale: 0.7, isArtisticRepresentation: false,
    representationNote: 'Simplified 3D spacecraft model depicting the 3.7 m dish, RTG boom, and magnetometer arm.',
  },
  relatedIds: ['voyager-2', 'jupiter', 'saturn', 'titan', 'oumuamua'],
  referenceIds: ['nasa-science-missions'],
  tags: ['mission', 'spacecraft', 'interstellar', 'nasa', 'voyager'],
  missionData: {
    agency: 'NASA / JPL',
    launchDate: 'September 5, 1977',
    status: 'Extended Mission',
    destination: 'Jupiter, Saturn & Interstellar Medium',
    missionType: 'Outer Planet Flyby / Interstellar Probe',
    distanceNote: 'Over 24.7 billion km from Earth',
    discoveries: [
      'First active volcanoes observed beyond Earth (on Jupiter’s moon Io).',
      'Confirmed Titan’s dense nitrogen atmosphere and complex Saturn ring structure.',
      'Captured the iconic “Pale Blue Dot” Solar System Family Portrait (1990).',
      'First direct in-situ measurements beyond the heliopause in interstellar space.',
    ],
    milestones: [
      { date: '1977-09', title: 'Launch from Cape Canaveral', description: 'Titan IIIE launch placing Voyager 1 on a fast outer-planet trajectory.', status: 'verified' },
      { date: '1979-03', title: 'Jupiter Flyby', description: 'Closest approach 349,000 km; mapped Jovian storms and Galilean moons.', status: 'verified' },
      { date: '1980-11', title: 'Saturn & Titan Flyby', description: 'Passed 124,000 km from Saturn and swung up out of the ecliptic.', status: 'verified' },
      { date: '2012-08', title: 'Crossed the Heliopause', description: 'Entered interstellar plasma, marking humanity’s entry into interstellar space.', status: 'verified' },
    ],
  },
};
