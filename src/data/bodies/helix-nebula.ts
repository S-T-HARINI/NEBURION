import type { CelestialObject } from '@/types/celestial';

export const helixNebula: CelestialObject = {
  id: 'helix-nebula',
  slug: 'helix-nebula',
  name: 'Helix Nebula',
  designation: 'NGC 7293 · Caldwell 63',
  subtitle: 'One of the nearest and largest bright planetary nebulae',
  category: 'nebula',
  region: 'milky-way',
  summary:
    'Spanning nearly half the angular width of the full Moon in Aquarius, the Helix Nebula reveals tens of thousands of comet-shaped gas knots sculpted by its central white dwarf.',
  overview:
    'Positioned only ~655 light-years from Earth, NGC 7293 offers a detailed close-up of the final graceful shedding of an aging Sun-like star’s envelope.',
  structureDescription:
    'Two intersecting toroidal rings of ionized gas enclose a hot central cavity containing a 120,000 K white dwarf and a surrounding dusty debris disk.',
  motionDescription:
    'Expanding outward at ~31 km/s since ejection roughly 10,600 years ago.',
  featured: false,
  explorerPosition: [-12, -11, -24],
  metrics: {
    diameter: { label: 'Inner Ring Diameter', value: '~5.74', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    distanceFromEarth: { label: 'Distance from Earth', value: '655', unit: 'ly', uncertainty: '±13', status: 'verified', referenceId: 'esa-gaia-dr3' },
    age: { label: 'Expansion Age', value: '~10,600', unit: 'years', status: 'estimated', referenceId: 'esa-hubble-jwst' },
  },
  visualProfile: {
    rendererType: 'nebula', primaryColor: '#38bdf8', secondaryColor: '#fb7185', accentColor: '#fef08a',
    nebulaType: 'planetary', radiusScale: 2.5, isArtisticRepresentation: true,
    representationNote: 'Procedural shell visualizing the Helix Nebula’s concentric ionized rings.',
  },
  relatedIds: ['ring-nebula', 'sirius-b', 'sun'],
  referenceIds: ['esa-hubble-jwst', 'esa-gaia-dr3'],
  tags: ['nebula', 'planetary-nebula', 'ngc'],
};
