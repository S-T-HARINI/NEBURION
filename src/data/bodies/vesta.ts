import type { CelestialObject } from '@/types/celestial';

export const vesta: CelestialObject = {
  id: 'vesta',
  slug: 'vesta',
  name: 'Vesta',
  designation: '4 Vesta',
  subtitle: 'Brightest asteroid and surviving differentiated protoplanet',
  category: 'small-body',
  region: 'solar-system',
  summary:
    'Second-most-massive body in the asteroid belt, Vesta is a differentiated rocky protoplanet that preserved a metallic core, silicate mantle, and basaltic crust from the Solar System’s birth.',
  overview:
    'NASA’s Dawn orbiter mapped the gigantic Rheasilvia impact basin at Vesta’s south pole—source of HED meteorites discovered on Earth.',
  structureDescription:
    'A metallic iron–nickel core (~220 km diameter) beneath an olivine mantle and basaltic volcanic crust.',
  motionDescription:
    'Orbits the Sun at 2.36 AU every 3.63 Earth years and spins rapidly every 5.34 hours.',
  featured: false,
  explorerPosition: [16.0, -1.2, 2.8],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '525.4', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '2.59 × 10²⁰', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '3.63', unit: 'years', status: 'verified', referenceId: 'jpl-sbdb' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '2.362', unit: 'AU', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  visualProfile: {
    rendererType: 'small-body', primaryColor: '#9c9690', secondaryColor: '#635e59', accentColor: '#c9c2ba',
    radiusScale: 0.19, isArtisticRepresentation: false,
    representationNote: 'Irregular procedural silicate body reflecting Vesta’s battered ellipsoidal shape.',
  },
  relatedIds: ['ceres', 'bennu', 'mars'],
  referenceIds: ['jpl-sbdb'],
  tags: ['asteroid', 'protoplanet', 'asteroid-belt', 'solar-system'],
};
