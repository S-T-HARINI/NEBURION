import type { CelestialObject } from '@/types/celestial';

export const betelgeuse: CelestialObject = {
  id: 'betelgeuse',
  slug: 'betelgeuse',
  name: 'Betelgeuse',
  designation: 'α Orionis · M1-2 Ia-ab',
  subtitle: 'Evolved red supergiant nearing the end of its nuclear life',
  category: 'star',
  region: 'milky-way',
  summary:
    'So vast that its photosphere would engulf Mars and possibly reach Jupiter’s orbit if placed at the center of our Solar System, Betelgeuse is a pulsating red supergiant in Orion.',
  overview:
    'Its 2019–2020 “Great Dimming” was traced via Hubble and ground-based interferometry to a massive surface mass ejection that condensed into an obscuring cloud of silicate dust.',
  structureDescription:
    'An enormous, tenuous convective envelope hosts giant boiling plasma cells spanning substantial fractions of the star’s radius above a dense fusing core.',
  motionDescription:
    'Betelgeuse is a semiregular variable star exhibiting primary pulsation cycles near 400 days and a longer secondary period around 2,100 days. It will end its life in a core-collapse Type II supernova, likely within the next 100,000 years (exact timing uncertain).',
  featured: true,
  explorerPosition: [-35, 11, -30],
  metrics: {
    diameter: { label: 'Diameter', value: '~1.06 × 10⁹', unit: 'km', status: 'estimated', note: '~764 solar radii (varies with pulsation).', referenceId: 'simbad-stars' },
    mass: { label: 'Mass', value: '16.5 – 19', unit: 'M☉', status: 'estimated', referenceId: 'simbad-stars' },
    temperature: { label: 'Effective Temp', value: '3,600', unit: 'K', uncertainty: '±200', status: 'estimated', referenceId: 'simbad-stars' },
    luminosity: { label: 'Luminosity', value: '~126,000', unit: 'L☉', status: 'estimated', referenceId: 'simbad-stars' },
    spectralType: { label: 'Spectral Class', value: 'M1-2 Ia-ab', status: 'verified', referenceId: 'simbad-stars' },
    distanceFromEarth: { label: 'Distance from Earth', value: '~548', unit: 'ly', uncertainty: '±90', status: 'estimated', note: 'Active debate ranges roughly 500–650 ly.', referenceId: 'simbad-stars' },
  },
  visualProfile: {
    rendererType: 'star', primaryColor: '#ff6b35', secondaryColor: '#b3280a', accentColor: '#ffcf99',
    radiusScale: 3.3, spectralClass: 'M1-2Ia', isArtisticRepresentation: true,
    representationNote: 'Artistic convective supergiant surface inspired by VLT/SPHERE and ALMA disk observations.',
  },
  relatedIds: ['rigel', 'orion-nebula', 'crab-nebula', 'crab-pulsar'],
  referenceIds: ['simbad-stars', 'neburion-procedural'],
  tags: ['star', 'red-supergiant', 'orion', 'supernova-progenitor'],
};
