import type { CelestialObject } from '@/types/celestial';

export const trappist1e: CelestialObject = {
  id: 'trappist-1e',
  slug: 'trappist-1e',
  name: 'TRAPPIST-1e',
  designation: 'TRAPPIST-1 e',
  subtitle: 'Earth-sized rocky exoplanet in the heart of a seven-planet resonant system',
  category: 'exoplanet',
  region: 'nearby-stars',
  summary:
    'Among the most promising rocky worlds for habitability studies, TRAPPIST-1e closely mirrors Earth in both size and iron-rich density around an ultracool M8V dwarf 40.7 light-years away.',
  overview:
    'Part of a compact system where all seven Earth-sized planets fit inside Mercury’s orbit, TRAPPIST-1e receives ~66% of Earth’s stellar irradiance and is a priority transmission-spectroscopy target for JWST.',
  structureDescription:
    'Transit timing variations yield a bulk density near 4.9 g/cm³—consistent with a dense rocky silicate mantle and metallic iron core.',
  motionDescription:
    'Circles its star every 6.10 days in a tightly packed chain of Laplace orbital resonances with neighboring planets.',
  featured: true,
  explorerPosition: [-26, -6, -24],
  metrics: {
    diameter: { label: 'Diameter', value: '~11,720', unit: 'km', status: 'estimated', note: '0.920 Earth radii.', referenceId: 'nasa-exoplanet-archive' },
    mass: { label: 'Mass', value: '0.692', unit: 'M⊕', uncertainty: '±0.022', status: 'estimated', referenceId: 'nasa-exoplanet-archive' },
    temperature: { label: 'Equilibrium Temp', value: '251', unit: 'K', status: 'inferred', referenceId: 'nasa-exoplanet-archive' },
    gravity: { label: 'Surface Gravity', value: '8.02', unit: 'm/s²', status: 'inferred', referenceId: 'nasa-exoplanet-archive' },
    orbitalPeriod: { label: 'Orbital Period', value: '6.101', unit: 'days', status: 'verified', referenceId: 'nasa-exoplanet-archive' },
    distanceFromEarth: { label: 'Distance from Earth', value: '40.66', unit: 'ly', status: 'verified', referenceId: 'esa-gaia-dr3' },
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#3b6a8c', secondaryColor: '#6b4f4a', accentColor: '#c7e3f5',
    surfaceStyle: 'exoplanet-terrestrial', hasAtmosphere: true, atmosphereColor: '#63b3ed', atmosphereOpacity: 0.35,
    radiusScale: 0.62, isArtisticRepresentation: true,
    representationNote: 'Artistic ocean-and-rock visualization; atmospheric composition remains under active JWST investigation.',
  },
  relatedIds: ['proxima-b', 'kepler-186f', 'jwst', 'earth'],
  referenceIds: ['nasa-exoplanet-archive', 'esa-gaia-dr3', 'neburion-procedural'],
  tags: ['exoplanet', 'habitable-zone', 'trappist-1', 'jwst'],
};
