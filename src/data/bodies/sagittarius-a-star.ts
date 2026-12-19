import type { CelestialObject } from '@/types/celestial';

export const sagittariusAStar: CelestialObject = {
  id: 'sagittarius-a-star',
  slug: 'sagittarius-a-star',
  name: 'Sagittarius A*',
  designation: 'Sgr A*',
  subtitle: 'Supermassive black hole at the dynamical center of the Milky Way',
  category: 'black-hole',
  region: 'milky-way',
  summary:
    'Packing ~4.3 million solar masses inside an event horizon smaller than Mercury’s orbit, Sagittarius A* anchors the Galactic Center ~26,670 light-years away.',
  overview:
    'Confirmed by decades of infrared tracking of orbiting S-stars (earning the 2020 Nobel Prize in Physics) and directly imaged by the Event Horizon Telescope in 2022, Sgr A* displays a glowing ring of bent light roughly 52 microarcseconds across.',
  structureDescription:
    'Its Schwarzschild radius is ~12.7 million km (0.085 AU), surrounded by a photon sphere at 1.5 rₛ and a faintly accreting hot magnetized plasma ring radiating primarily at millimeter radio wavelengths.',
  motionDescription:
    'Stars such as S2 whip past Sgr A* at over 7,600 km/s (~2.5% the speed of light), displaying measurable gravitational redshift and Schwarzschild precession.',
  featured: true,
  explorerPosition: [-58, 12, -55],
  metrics: {
    diameter: { label: 'Event Horizon (2 rₛ)', value: '~2.54 × 10⁷', unit: 'km', status: 'inferred', note: 'Assuming Schwarzschild metric for 4.297 × 10⁶ M☉.', referenceId: 'eht-sgra-2022' },
    mass: { label: 'Mass', value: '4.297 × 10⁶', unit: 'M☉', uncertainty: '±0.012 × 10⁶', status: 'verified', referenceId: 'eht-sgra-2022' },
    distanceFromEarth: { label: 'Distance from Earth', value: '26,670', unit: 'ly', uncertainty: '±100', status: 'verified', note: '~8,178 pc (VLTI Gravity).', referenceId: 'eht-sgra-2022' },
    temperature: { label: 'Plasma Electron Temp', value: '~10¹⁰', unit: 'K', status: 'estimated', note: 'Inner accretion flow (not a solid surface).', referenceId: 'eht-sgra-2022' },
    rotation: { label: 'Dimensionless Spin', value: null, status: 'unknown', note: 'EHT favors prograde spin, but exact magnitude remains unconstrained.', referenceId: 'eht-sgra-2022' },
  },
  visualProfile: {
    rendererType: 'black-hole', primaryColor: '#ff9e3d', secondaryColor: '#ff521b', accentColor: '#fff1cc',
    radiusScale: 2.3, isArtisticRepresentation: true,
    representationNote: 'Relativistic accretion disk & photon ring visualization inspired by EHT (2022) modeling; optical disk emission is artistically enhanced.',
  },
  relatedIds: ['m87-star', 'cygnus-x1', 'milky-way', 'crab-pulsar'],
  referenceIds: ['eht-sgra-2022', 'neburion-procedural'],
  tags: ['black-hole', 'supermassive', 'milky-way', 'eht', 'relativity'],
};
