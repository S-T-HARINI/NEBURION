import type { CelestialObject } from '@/types/celestial';

export const eagleNebula: CelestialObject = {
  id: 'eagle-nebula',
  slug: 'eagle-nebula',
  name: 'Eagle Nebula',
  designation: 'M16 · NGC 6611',
  subtitle: 'Towering Pillars of Creation sculpted by newborn stars',
  category: 'nebula',
  region: 'milky-way',
  summary:
    'Home to the iconic Pillars of Creation, M16 is an active star-forming region in Serpens whose towering columns of cold molecular hydrogen rise up to 5 light-years tall.',
  overview:
    'Intense ultraviolet light from nearby young O-type stars erodes the outer gas while denser evaporating gaseous globules (EGGs) shield embedded protostars.',
  structureDescription:
    'A vast H II emission shell roughly 70 × 55 light-years across enclosing a young open cluster (~1–2 Myr old) and dense dusty pillars.',
  motionDescription:
    'Photoevaporative winds continuously sculpt and slowly ablate the pillar crests over hundreds of thousands of years.',
  featured: true,
  explorerPosition: [-28, -14, -52],
  metrics: {
    diameter: { label: 'Span', value: '70 × 55', unit: 'ly', status: 'estimated', referenceId: 'esa-hubble-jwst' },
    distanceFromEarth: { label: 'Distance from Earth', value: '~5,700', unit: 'ly', status: 'estimated', note: 'Recent Gaia estimates place NGC 6611 near 5,700 ly.', referenceId: 'esa-gaia-dr3' },
    composition: { label: 'Composition', value: 'H₂, He, ionized O/S/N, silicate dust', status: 'verified', referenceId: 'esa-hubble-jwst' },
  },
  visualProfile: {
    rendererType: 'nebula', primaryColor: '#f59e0b', secondaryColor: '#06b6d4', accentColor: '#fde68a',
    nebulaType: 'emission', radiusScale: 3.4, isArtisticRepresentation: true,
    representationNote: 'Procedural nebula cloud echoing the classic HST SHO narrowband palette (gold/cyan).',
  },
  relatedIds: ['orion-nebula', 'hubble', 'jwst'],
  referenceIds: ['esa-hubble-jwst', 'esa-gaia-dr3'],
  tags: ['nebula', 'pillars-of-creation', 'star-formation', 'messier', 'hubble', 'jwst'],
};
