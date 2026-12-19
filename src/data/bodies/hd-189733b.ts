import type { CelestialObject } from '@/types/celestial';

export const hd189733b: CelestialObject = {
  id: 'hd-189733b',
  slug: 'hd-189733b',
  name: 'HD 189733b',
  designation: 'HD 189733 b',
  subtitle: 'Deep cobalt-blue hot Jupiter swept by silicate glass winds',
  category: 'exoplanet',
  region: 'nearby-stars',
  summary:
    'One of the best-characterized transiting exoplanets, HD 189733b scatters starlight strongly at blue wavelengths—likely from high-altitude haze droplets of molten silicate glass.',
  overview:
    'Hubble and Spitzer spectroscopy revealed methane, water vapor, carbon dioxide, and east-blowing jet streams exceeding 8,700 km/h across its blazing hemisphere.',
  structureDescription:
    'A hydrogen–helium gas giant slightly larger and heavier than Jupiter inflated by intense irradiation.',
  motionDescription:
    'Orbits its K-type host star every 2.2186 days at just 0.031 AU.',
  featured: false,
  explorerPosition: [-16, 1, -28],
  metrics: {
    mass: { label: 'Mass', value: '1.13', unit: 'M_J', status: 'verified', referenceId: 'nasa-exoplanet-archive' },
    diameter: { label: 'Diameter', value: '~161,000', unit: 'km', status: 'estimated', note: '1.13 Jupiter radii.', referenceId: 'nasa-exoplanet-archive' },
    temperature: { label: 'Equilibrium Temp', value: '~1,200', unit: 'K', status: 'inferred', referenceId: 'nasa-exoplanet-archive' },
    orbitalPeriod: { label: 'Orbital Period', value: '2.2186', unit: 'days', status: 'verified', referenceId: 'nasa-exoplanet-archive' },
    distanceFromEarth: { label: 'Distance from Earth', value: '64.5', unit: 'ly', status: 'verified', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#1d4ed8', secondaryColor: '#0f286e', accentColor: '#60a5fa',
    surfaceStyle: 'exoplanet-gas', hasAtmosphere: true, atmosphereColor: '#3b82f6', atmosphereOpacity: 0.48,
    radiusScale: 1.12, isArtisticRepresentation: true,
    representationNote: 'Artistic cobalt silicate-haze bands guided by HST visible geometric albedo measurements.',
  },
  relatedIds: ['51-pegasi-b', 'jupiter', 'neptune', 'hubble'],
  referenceIds: ['nasa-exoplanet-archive', 'esa-gaia-dr3', 'neburion-procedural'],
  tags: ['exoplanet', 'hot-jupiter', 'silicate-clouds', 'hubble'],
};
