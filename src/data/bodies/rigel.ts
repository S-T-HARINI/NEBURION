import type { CelestialObject } from '@/types/celestial';

export const rigel: CelestialObject = {
  id: 'rigel',
  slug: 'rigel',
  name: 'Rigel',
  designation: 'β Orionis · B8Ia',
  subtitle: 'Blazing blue supergiant illuminating the Witch Head Nebula',
  category: 'star',
  region: 'milky-way',
  summary:
    'Outshining the Sun by roughly 120,000 times, Rigel is the brightest star in Orion and a luminous blue supergiant roughly 863 light-years distant.',
  overview:
    'Despite carrying only ~21 solar masses, Rigel’s rapid nuclear burning pushes intense ultraviolet radiation outward, stripping strong stellar winds and carving reflection nebulae nearby.',
  structureDescription:
    'An evolved massive star with a helium/heavy-element core surrounded by a bloated, hot radiative envelope exceeding 12,000 K.',
  motionDescription:
    'Rigel is the primary member of a quadruple star system and will eventually evolve into a red supergiant or explode directly as a core-collapse supernova.',
  featured: false,
  explorerPosition: [-40, 4, -26],
  metrics: {
    diameter: { label: 'Diameter', value: '~1.1 × 10⁸', unit: 'km', status: 'estimated', note: '~78.9 solar radii.', referenceId: 'simbad-stars' },
    mass: { label: 'Mass', value: '~21', unit: 'M☉', uncertainty: '±3', status: 'estimated', referenceId: 'simbad-stars' },
    temperature: { label: 'Effective Temp', value: '12,100', unit: 'K', uncertainty: '±150', status: 'estimated', referenceId: 'simbad-stars' },
    luminosity: { label: 'Luminosity', value: '~120,000', unit: 'L☉', status: 'estimated', referenceId: 'simbad-stars' },
    spectralType: { label: 'Spectral Class', value: 'B8Ia', status: 'verified', referenceId: 'simbad-stars' },
    distanceFromEarth: { label: 'Distance from Earth', value: '863', unit: 'ly', uncertainty: '±70', status: 'estimated', referenceId: 'simbad-stars' },
  },
  visualProfile: {
    rendererType: 'star', primaryColor: '#88c4ff', secondaryColor: '#3674f5', accentColor: '#f0f7ff',
    radiusScale: 2.55, spectralClass: 'B8Ia', isArtisticRepresentation: true,
    representationNote: 'Procedural blue supergiant photospheric glow approximating 12,100 K blackbody radiation.',
  },
  relatedIds: ['betelgeuse', 'orion-nebula', 'sirius-a'],
  referenceIds: ['simbad-stars'],
  tags: ['star', 'blue-supergiant', 'orion'],
};
