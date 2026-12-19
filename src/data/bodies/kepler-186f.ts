import type { CelestialObject } from '@/types/celestial';

export const kepler186f: CelestialObject = {
  id: 'kepler-186f',
  slug: 'kepler-186f',
  name: 'Kepler-186f',
  designation: 'KOI-571.05',
  subtitle: 'First validated Earth-sized planet discovered in a star’s habitable zone',
  category: 'exoplanet',
  region: 'milky-way',
  summary:
    'Announced in 2014 by NASA’s Kepler mission, Kepler-186f orbits near the outer edge of a dim M1 dwarf’s habitable zone roughly 582 light-years away in Cygnus.',
  overview:
    'At 1.17 Earth radii, its small size strongly suggests a rocky composition, though its mass and atmosphere have not yet been directly measured.',
  structureDescription:
    'Mass and internal layering are unknown; theoretical models span iron–silicate cores to water-rich super-Earth variants.',
  motionDescription:
    'Completes one orbit every 129.9 days at 0.432 AU from Kepler-186.',
  featured: false,
  explorerPosition: [-33, -12, -32],
  metrics: {
    diameter: { label: 'Diameter', value: '~14,900', unit: 'km', status: 'estimated', note: '1.17 Earth radii.', referenceId: 'nasa-exoplanet-archive' },
    mass: { label: 'Mass', value: null, status: 'unknown', note: 'Too faint for precise radial-velocity mass measurement.', referenceId: 'nasa-exoplanet-archive' },
    orbitalPeriod: { label: 'Orbital Period', value: '129.94', unit: 'days', status: 'verified', referenceId: 'nasa-exoplanet-archive' },
    distanceFromEarth: { label: 'Distance from Earth', value: '~582', unit: 'ly', status: 'estimated', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#7a4a42', secondaryColor: '#3e2729', accentColor: '#d98f6c',
    surfaceStyle: 'exoplanet-terrestrial', hasAtmosphere: true, atmosphereColor: '#e09a78', atmosphereOpacity: 0.28,
    radiusScale: 0.68, isArtisticRepresentation: true,
    representationNote: 'Artistic representation; surface colors under red-dwarf illumination are speculative.',
  },
  relatedIds: ['trappist-1e', 'proxima-b', 'earth'],
  referenceIds: ['nasa-exoplanet-archive', 'esa-gaia-dr3', 'neburion-procedural'],
  tags: ['exoplanet', 'habitable-zone', 'kepler'],
};
