import type { CelestialObject } from '@/types/celestial';

export const fiftyOnePegasiB: CelestialObject = {
  id: '51-pegasi-b',
  slug: '51-pegasi-b',
  name: '51 Pegasi b',
  designation: 'Dimidium',
  subtitle: 'Historic first exoplanet discovered orbiting a Sun-like star',
  category: 'exoplanet',
  region: 'nearby-stars',
  summary:
    'Discovered in 1995 (recognized with the 2019 Nobel Prize in Physics), this blistering “hot Jupiter” whipped around its solar-type host in just 4.23 days—reshaping planetary formation theory.',
  overview:
    'Orbits roughly 19 times closer to its star than Earth does to the Sun, heating its upper atmosphere past 1,250 K and inflating its radius.',
  structureDescription:
    'A hydrogen–helium gas giant likely tidally locked with powerful equatorial jet streams redistributing dayside heat.',
  motionDescription:
    'Completes one orbit every 4.2308 days at 0.0527 AU.',
  featured: false,
  explorerPosition: [-14, -5, -20],
  metrics: {
    mass: { label: 'Minimum Mass', value: '0.46', unit: 'M_J', status: 'estimated', note: '~146 Earth masses.', referenceId: 'nasa-exoplanet-archive' },
    temperature: { label: 'Equilibrium Temp', value: '~1,284', unit: 'K', status: 'inferred', referenceId: 'nasa-exoplanet-archive' },
    orbitalPeriod: { label: 'Orbital Period', value: '4.2308', unit: 'days', status: 'verified', referenceId: 'nasa-exoplanet-archive' },
    distanceFromEarth: { label: 'Distance from Earth', value: '50.6', unit: 'ly', status: 'verified', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#e07a3d', secondaryColor: '#7a2715', accentColor: '#ffcf99',
    surfaceStyle: 'exoplanet-gas', hasAtmosphere: true, atmosphereColor: '#ff8a4d', atmosphereOpacity: 0.38,
    radiusScale: 1.05, isArtisticRepresentation: true,
    representationNote: 'Artistic hot-Jupiter cloud banding illustrating extreme stellar irradiation.',
  },
  relatedIds: ['hd-189733b', 'jupiter', 'sun'],
  referenceIds: ['nasa-exoplanet-archive', 'esa-gaia-dr3', 'neburion-procedural'],
  tags: ['exoplanet', 'hot-jupiter', 'nobel', 'historic'],
};
