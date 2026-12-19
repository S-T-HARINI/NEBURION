import type { CelestialObject } from '@/types/celestial';

export const cygnusX1: CelestialObject = {
  id: 'cygnus-x1',
  slug: 'cygnus-x1',
  name: 'Cygnus X-1',
  designation: 'HDE 226868 / Cyg X-1',
  subtitle: 'First widely accepted stellar-mass black hole binary system',
  category: 'black-hole',
  region: 'milky-way',
  summary:
    'A luminous X-ray binary pairing a blue supergiant star with a ~21.2-solar-mass black hole stripping stellar wind plasma into a superheated accretion disk.',
  overview:
    'Discovered as a powerful X-ray source in 1964, Cygnus X-1 helped cement black holes as physical reality in modern astrophysics.',
  structureDescription:
    'The black hole’s event horizon measures roughly 125 km across while orbiting tightly around the ~40-solar-mass companion HDE 226868.',
  motionDescription:
    'The binary completes one mutual orbit every 5.6 days; X-ray spectroscopy reveals an extreme spin parameter approaching the Kerr maximum.',
  featured: false,
  explorerPosition: [-49, 20, -45],
  metrics: {
    diameter: { label: 'Event Horizon (2 rₛ)', value: '~125', unit: 'km', status: 'inferred', referenceId: 'simbad-stars' },
    mass: { label: 'Black Hole Mass', value: '21.2', unit: 'M☉', uncertainty: '±2.2', status: 'verified', note: 'Updated via VLBA parallax (Miller-Jones et al. 2021).', referenceId: 'simbad-stars' },
    distanceFromEarth: { label: 'Distance from Earth', value: '7,200', unit: 'ly', uncertainty: '±600', status: 'verified', referenceId: 'simbad-stars' },
    orbitalPeriod: { label: 'Binary Period', value: '5.60', unit: 'days', status: 'verified', referenceId: 'simbad-stars' },
  },
  visualProfile: {
    rendererType: 'black-hole', primaryColor: '#38bdf8', secondaryColor: '#6366f1', accentColor: '#e0f2fe',
    radiusScale: 1.7, isArtisticRepresentation: true,
    representationNote: 'Artistic visualization highlighting high-energy X-ray accretion disk coloration.',
  },
  relatedIds: ['sagittarius-a-star', 'm87-star', 'crab-pulsar', 'rigel'],
  referenceIds: ['simbad-stars', 'neburion-procedural'],
  tags: ['black-hole', 'stellar-mass', 'x-ray-binary', 'milky-way'],
};
