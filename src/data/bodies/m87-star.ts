import type { CelestialObject } from '@/types/celestial';

export const m87Star: CelestialObject = {
  id: 'm87-star',
  slug: 'm87-star',
  name: 'M87*',
  designation: 'Messier 87 Core · Pōwehi',
  subtitle: 'Colossal 6.5-billion-solar-mass black hole first imaged by humanity',
  category: 'black-hole',
  region: 'extragalactic',
  summary:
    'Residing at the core of the giant elliptical galaxy Messier 87, M87* became the first black hole directly imaged by the Event Horizon Telescope in April 2019.',
  overview:
    'Roughly 1,500 times more massive than Sagittarius A*, M87* launches a blazing relativistic plasma jet extending over 5,000 light-years out of its host galaxy.',
  structureDescription:
    'Its Schwarzschild diameter spans ~38.4 billion km (~256 AU)—far larger than Neptune’s entire orbital diameter—with a bright asymmetric photon ring produced by relativistic Doppler beaming.',
  motionDescription:
    'Observations of polarized emission and jet precession indicate rapid rotation interacting with a magnetically arrested accretion disk.',
  featured: true,
  explorerPosition: [68, 22, -74],
  metrics: {
    diameter: { label: 'Event Horizon (2 rₛ)', value: '~3.84 × 10¹⁰', unit: 'km', status: 'inferred', note: 'Approx. 256 AU across.', referenceId: 'eht-m87-2019' },
    mass: { label: 'Mass', value: '6.5 × 10⁹', unit: 'M☉', uncertainty: '±0.7 × 10⁹', status: 'verified', referenceId: 'eht-m87-2019' },
    distanceFromEarth: { label: 'Distance from Earth', value: '53.5 × 10⁶', unit: 'ly', uncertainty: '±1.6 × 10⁶', status: 'verified', referenceId: 'eht-m87-2019' },
    rotation: { label: 'Spin Orientation', value: 'Clockwise (prograde)', status: 'inferred', note: 'Derived from brightness asymmetry in EHT ring.', referenceId: 'eht-m87-2019' },
  },
  visualProfile: {
    rendererType: 'black-hole', primaryColor: '#ff7b29', secondaryColor: '#c92f0f', accentColor: '#ffe0a3',
    radiusScale: 2.9, isArtisticRepresentation: true,
    representationNote: 'Simplified relativistic disk shader informed by EHT (2019) asymmetry; jet scale compressed.',
  },
  relatedIds: ['sagittarius-a-star', 'cygnus-x1', 'virgo-supercluster'],
  referenceIds: ['eht-m87-2019', 'neburion-procedural'],
  tags: ['black-hole', 'supermassive', 'eht', 'relativistic-jet', 'extragalactic'],
};
