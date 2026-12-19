import type { CelestialObject } from '@/types/celestial';

export const vega: CelestialObject = {
  id: 'vega',
  slug: 'vega',
  name: 'Vega',
  designation: 'α Lyrae · A0Va',
  subtitle: 'Rapidly spinning photometric benchmark surrounded by a debris disc',
  category: 'star',
  region: 'nearby-stars',
  summary:
    'One of the most studied stars beyond the Sun, Vega served for decades as the zero-point anchor of the astronomical magnitude scale and spins so fast that its equator bulges noticeably.',
  overview:
    'Situated 25 light-years away, Vega rotates once every ~12.5 hours—close to its breakup speed—making its poles thousands of kelvins hotter than its equator (gravity darkening).',
  structureDescription:
    'Viewed nearly pole-on from Earth, Vega is encircled by a dusty infrared-bright debris disc analogous to our Kuiper Belt.',
  motionDescription:
    'Because of Earth’s axial precession, Vega will serve as the northern pole star around the year 13,727 CE.',
  featured: false,
  explorerPosition: [-18, 12, -16],
  metrics: {
    diameter: { label: 'Equatorial Diameter', value: '3.9 × 10⁶', unit: 'km', status: 'verified', note: 'Oblate spheroid (2.36 R☉ polar, 2.82 R☉ equatorial).', referenceId: 'simbad-stars' },
    mass: { label: 'Mass', value: '2.135', unit: 'M☉', status: 'verified', referenceId: 'simbad-stars' },
    temperature: { label: 'Effective Temp', value: '9,602', unit: 'K', status: 'verified', note: 'Pole-to-equator gradient >2,000 K.', referenceId: 'simbad-stars' },
    luminosity: { label: 'Luminosity', value: '40.1', unit: 'L☉', status: 'verified', referenceId: 'simbad-stars' },
    spectralType: { label: 'Spectral Class', value: 'A0Va', status: 'verified', referenceId: 'simbad-stars' },
    distanceFromEarth: { label: 'Distance from Earth', value: '25.04', unit: 'ly', uncertainty: '±0.07', status: 'verified', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'star', primaryColor: '#a6d5ff', secondaryColor: '#569eff', accentColor: '#ffffff',
    radiusScale: 2.0, spectralClass: 'A0Va', isArtisticRepresentation: true,
    representationNote: 'Procedural A0V photospheric shader; visual oblateness simplified to spherical geometry.',
  },
  relatedIds: ['sirius-a', 'ring-nebula', 'sun'],
  referenceIds: ['esa-gaia-dr3', 'simbad-stars'],
  tags: ['star', 'a-type', 'nearby-stars', 'debris-disc'],
};
