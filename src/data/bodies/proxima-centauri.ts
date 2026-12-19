import type { CelestialObject } from '@/types/celestial';

export const proximaCentauri: CelestialObject = {
  id: 'proxima-centauri',
  slug: 'proxima-centauri',
  name: 'Proxima Centauri',
  designation: 'α Centauri C · M5.5Ve',
  subtitle: 'Closest known star to the Sun, hosting terrestrial exoplanets',
  category: 'star',
  region: 'nearby-stars',
  summary:
    'A low-mass red dwarf 4.2465 light-years away, Proxima Centauri is gravitationally bound to the Alpha Centauri binary and experiences frequent energetic stellar flares.',
  overview:
    'Only about 12% of the Sun’s mass and 15% of its radius, Proxima Centauri radiates mostly in the infrared. Its fully convective interior can sustain hydrogen fusion for trillions of years—far longer than the current age of the universe.',
  structureDescription:
    'Because its mass sits below the ~0.35 M☉ threshold, energy is transported entirely by convection from core to photosphere, preventing helium ash from settling out of the fusion region.',
  motionDescription:
    'Proxima Centauri orbits the Alpha Centauri A/B pair at roughly 13,000 AU with a period near 550,000 years, and rotates once every ~83.5 days.',
  featured: true,
  explorerPosition: [-22, 6, -18],
  metrics: {
    diameter: { label: 'Diameter', value: '214,550', unit: 'km', uncertainty: '±3,300', status: 'verified', note: '0.1542 solar radii.', referenceId: 'simbad-stars' },
    mass: { label: 'Mass', value: '0.1221', unit: 'M☉', uncertainty: '±0.0022', status: 'verified', referenceId: 'simbad-stars' },
    temperature: { label: 'Effective Temp', value: '3,042', unit: 'K', uncertainty: '±117', status: 'verified', referenceId: 'simbad-stars' },
    luminosity: { label: 'Bolometric Luminosity', value: '0.00155', unit: 'L☉', status: 'estimated', referenceId: 'simbad-stars' },
    spectralType: { label: 'Spectral Class', value: 'M5.5Ve', status: 'verified', referenceId: 'simbad-stars' },
    distanceFromEarth: { label: 'Distance from Earth', value: '4.2465', unit: 'ly', uncertainty: '±0.0003', status: 'verified', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'star', primaryColor: '#ff7043', secondaryColor: '#b72b15', accentColor: '#ffd2a6',
    radiusScale: 1.45, spectralClass: 'M5.5Ve', isArtisticRepresentation: true,
    representationNote: 'Unresolved star represented via procedural convective M-dwarf shader reflecting its 3,042 K color temperature.',
  },
  relatedIds: ['proxima-b', 'sun', 'sirius-a'],
  referenceIds: ['esa-gaia-dr3', 'simbad-stars', 'neburion-procedural'],
  tags: ['star', 'red-dwarf', 'nearby-stars', 'flare-star'],
};
