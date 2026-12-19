import type { CelestialObject } from '@/types/celestial';

export const venus: CelestialObject = {
  id: 'venus',
  slug: 'venus',
  name: 'Venus',
  designation: 'SOL II',
  subtitle: 'Super-greenhouse terrestrial world shrouded in sulfuric clouds',
  category: 'planet',
  region: 'solar-system',
  summary:
    'Similar to Earth in size and bulk mass, Venus possesses a crushing carbon-dioxide atmosphere that drives the hottest planetary surface in the Solar System.',
  overview:
    'Venus’s thick CO₂ atmosphere traps outgoing thermal radiation at ~92 bar surface pressure, maintaining roughly 737 K (464 °C) day and night. Radar mapping by Magellan uncovered vast volcanic plains, shield volcanoes, and highland tesserae beneath opaque clouds of sulfuric acid droplets.',
  structureDescription:
    'Venus is inferred to hold an iron-nickel core surrounded by a rocky silicate mantle and basaltic crust, similar to Earth, though lacking a strong intrinsic dipole magnetic field.',
  motionDescription:
    'Venus has the lowest orbital eccentricity of any planet (0.0068). It rotates slowly and retrograde (axial tilt 177.4°), making a sidereal day (243 Earth days) longer than its orbital year (224.7 days). Upper cloud decks super-rotate around the globe in ~4 days.',
  featured: false,
  explorerPosition: [8.8, -0.6, -3.5],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '12,103.6', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    mass: { label: 'Mass', value: '4.867 × 10²⁴', unit: 'kg', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    temperature: { label: 'Mean Surface Temp', value: '737', unit: 'K', status: 'verified', note: '464 °C — hotter than Mercury due to runaway greenhouse effect.', referenceId: 'nasa-nssdc-planets' },
    gravity: { label: 'Surface Gravity', value: '8.87', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    composition: { label: 'Atmosphere', value: '96.5% CO₂, 3.5% N₂, H₂SO₄ clouds', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    rotation: { label: 'Sidereal Rotation', value: '−243.02', unit: 'days', status: 'verified', note: 'Negative indicates retrograde spin.', referenceId: 'nasa-nssdc-planets' },
    orbitalPeriod: { label: 'Orbital Period', value: '224.70', unit: 'days', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '0.7233', unit: 'AU', status: 'verified', referenceId: 'jpl-standish-1992' },
    eccentricity: { label: 'Eccentricity', value: '0.0068', status: 'verified', referenceId: 'jpl-standish-1992' },
  },
  orbitalElements: {
    a: 0.72333566, aDot: 0.00000390, e: 0.00677672, eDot: -0.00004107,
    i: 3.39467605, iDot: -0.00078890, L: 181.97909950, LDot: 58517.81538729,
    longPeri: 131.60246718, longPeriDot: 0.00268329, longNode: 76.67984255, longNodeDot: -0.27769418,
    epochJD: 2451545.0, orbitalPeriodDays: 224.701, rotationPeriodHours: -5832.5, axialTiltDeg: 177.36,
    parentId: 'sun', isRetrograde: true,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#d9b97e', secondaryColor: '#a67f45', accentColor: '#f3dfb4',
    surfaceStyle: 'venus-cloud', hasAtmosphere: true, atmosphereColor: '#e9c88a', atmosphereOpacity: 0.42,
    radiusScale: 0.68, radiusKm: 6051.8, isArtisticRepresentation: false,
    representationNote: 'Procedural banded sulfuric acid cloud deck approximating Mariner 10 / Akatsuki UV-visible appearance.',
  },
  relatedIds: ['sun', 'mercury', 'earth', 'mars'],
  referenceIds: ['nasa-nssdc-planets', 'jpl-standish-1992'],
  tags: ['planet', 'terrestrial', 'greenhouse', 'solar-system'],
};
