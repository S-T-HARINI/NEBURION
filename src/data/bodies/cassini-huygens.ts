import type { CelestialObject } from '@/types/celestial';

export const cassiniHuygens: CelestialObject = {
  id: 'cassini-huygens',
  slug: 'cassini-huygens',
  name: 'Cassini–Huygens',
  designation: 'Saturn Orbiter & Titan Lander',
  subtitle: 'Landmark 13-year exploration of the Saturnian system',
  category: 'mission',
  region: 'solar-system',
  summary:
    'A joint NASA–ESA–ASI mission that orbited Saturn from 2004 to 2017, landing the Huygens probe on Titan and sampling water-ice plumes erupting from Enceladus.',
  overview:
    'Cassini revolutionized our understanding of ring dynamics, methane hydrology on Titan, and ocean-world habitability before ending with a deliberate Grand Finale plunge into Saturn’s atmosphere.',
  structureDescription:
    'Nuclear-powered orbiter paired with a 4-m high-gain dish and ESA’s detachable atmospheric entry probe Huygens.',
  motionDescription:
    'Executed 294 Saturn orbits including 22 daring dives between the planet and its innermost rings.',
  featured: false,
  explorerPosition: [24.8, 2.2, -3.5],
  metrics: {
    mass: { label: 'Dry Mass (Orbiter)', value: '2,125', unit: 'kg', status: 'verified', referenceId: 'nasa-science-missions' },
  },
  visualProfile: {
    rendererType: 'spacecraft', primaryColor: '#e2e8f0', secondaryColor: '#f59e0b', accentColor: '#94a3b8',
    spacecraftType: 'orbiter', radiusScale: 0.65, isArtisticRepresentation: false,
    representationNote: 'Simplified orbiter geometry with parabolic dish and golden thermal blankets.',
  },
  relatedIds: ['saturn', 'titan', 'enceladus'],
  referenceIds: ['nasa-science-missions'],
  tags: ['mission', 'saturn', 'titan', 'enceladus', 'nasa', 'esa'],
  missionData: {
    agency: 'NASA / ESA / ASI',
    launchDate: 'October 15, 1997',
    status: 'Completed',
    destination: 'Saturn, Titan & Enceladus',
    missionType: 'Flagship Orbiter & Lander',
    discoveries: [
      'First landing in the outer Solar System (Huygens on Titan, Jan 2005).',
      'Discovered active water-vapor & organic plumes from Enceladus’s south pole.',
      'Mapped Saturn’s north polar hexagon and measured ring mass & age clues.',
    ],
    milestones: [
      { date: '2004-07', title: 'Saturn Orbit Insertion', description: 'First spacecraft to enter orbit around Saturn.', status: 'verified' },
      { date: '2005-01', title: 'Huygens Landing on Titan', description: 'Transmitted images of riverbeds and rounded ice pebbles.', status: 'verified' },
      { date: '2017-09', title: 'Grand Finale Plunge', description: 'Burned up cleanly in Saturn’s upper atmosphere to protect Titan and Enceladus.', status: 'verified' },
    ],
  },
};
