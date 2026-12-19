import type { CelestialObject } from '@/types/celestial';

export const proximaB: CelestialObject = {
  id: 'proxima-b',
  slug: 'proxima-b',
  name: 'Proxima Centauri b',
  designation: 'Proxima b',
  subtitle: 'Closest known exoplanet orbiting inside its star’s habitable zone',
  category: 'exoplanet',
  region: 'nearby-stars',
  summary:
    'Discovered via radial velocity in 2016 just 4.25 light-years away, Proxima b orbits within the conservative habitable zone of Proxima Centauri with a minimum mass slightly above Earth’s.',
  overview:
    'Although it receives roughly 65% of Earth’s total stellar flux, frequent X-ray and UV flares from its red dwarf host raise open questions about whether it retains a substantial atmosphere.',
  structureDescription:
    'Minimum mass (~1.07 M⊕) strongly favors a rocky terrestrial composition, though its radius, density, and atmospheric state remain unmeasured because it does not transit its star.',
  motionDescription:
    'Orbits tightly at 0.04856 AU every 11.186 days and is very likely tidally locked, presenting permanent day and night hemispheres.',
  featured: true,
  explorerPosition: [-20.2, 6.9, -16.8],
  metrics: {
    mass: { label: 'Minimum Mass (m sin i)', value: '1.07', unit: 'M⊕', uncertainty: '±0.06', status: 'estimated', referenceId: 'nasa-exoplanet-archive' },
    diameter: { label: 'Radius / Diameter', value: null, status: 'unknown', note: 'Non-transiting planet; radius unmeasured.', referenceId: 'nasa-exoplanet-archive' },
    temperature: { label: 'Equilibrium Temp', value: '~234', unit: 'K', status: 'inferred', note: 'Assumes zero albedo; surface temp depends on unknown atmosphere.', referenceId: 'nasa-exoplanet-archive' },
    orbitalPeriod: { label: 'Orbital Period', value: '11.186', unit: 'days', status: 'verified', referenceId: 'nasa-exoplanet-archive' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '0.04856', unit: 'AU', status: 'verified', referenceId: 'nasa-exoplanet-archive' },
    distanceFromEarth: { label: 'Distance from Earth', value: '4.2465', unit: 'ly', status: 'verified', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#5c4b4e', secondaryColor: '#9c4c3a', accentColor: '#88c4e8',
    surfaceStyle: 'exoplanet-terrestrial', hasAtmosphere: true, atmosphereColor: '#7fb3d5', atmosphereOpacity: 0.25,
    radiusScale: 0.65, isArtisticRepresentation: true,
    representationNote: 'Artistic tidally locked terrestrial world; no surface imagery or atmospheric spectrum exists.',
  },
  relatedIds: ['proxima-centauri', 'trappist-1e', 'kepler-186f', 'earth'],
  referenceIds: ['nasa-exoplanet-archive', 'esa-gaia-dr3', 'neburion-procedural'],
  tags: ['exoplanet', 'habitable-zone', 'terrestrial', 'nearby-stars'],
};
