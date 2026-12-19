import type { CelestialObject } from '@/types/celestial';

export const uranus: CelestialObject = {
  id: 'uranus',
  slug: 'uranus',
  name: 'Uranus',
  designation: 'SOL VII',
  subtitle: 'Sideways-rotating cyan ice giant of the outer Solar System',
  category: 'planet',
  region: 'solar-system',
  summary:
    'Tilted almost completely onto its side, Uranus is an ice giant whose methane-tinted atmosphere conceals a supercritical mantle of water, ammonia, and methane ices.',
  overview:
    'Discovered in 1781 by William Herschel, Uranus experiences 42-year polar summers and winters. Its faint narrow ring system and 28 known moons orbit nearly perpendicular to the ecliptic plane.',
  structureDescription:
    'Unlike gas giants dominated by hydrogen, roughly 80% of Uranus’s mass resides in a dense mantle of high-pressure water, ammonia, and methane “ices” surrounding a small rocky core.',
  motionDescription:
    'With an axial obliquity of 97.77°, Uranus effectively rolls around the Sun over its 84-year orbital period, rotating retrograde relative to its north pole in 17.24 hours.',
  featured: false,
  explorerPosition: [28.4, -1.2, 5.4],
  metrics: {
    diameter: { label: 'Equatorial Diameter', value: '51,118', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    mass: { label: 'Mass', value: '8.681 × 10²⁵', unit: 'kg', status: 'verified', note: '14.5 Earth masses.', referenceId: 'nasa-nssdc-planets' },
    temperature: { label: 'Cloud-top Temp (1 bar)', value: '76', unit: 'K', status: 'estimated', note: 'Coldest planetary atmosphere measured (~49 K minimum).', referenceId: 'nasa-nssdc-planets' },
    gravity: { label: 'Equatorial Gravity (1 bar)', value: '8.69', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    composition: { label: 'Atmosphere', value: '82.5% H₂, 15.2% He, 2.3% CH₄', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    rotation: { label: 'Sidereal Rotation', value: '−17.24', unit: 'hours', status: 'verified', note: 'Retrograde due to 97.8° tilt.', referenceId: 'nasa-nssdc-planets' },
    orbitalPeriod: { label: 'Orbital Period', value: '84.02', unit: 'years', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '19.189', unit: 'AU', status: 'verified', referenceId: 'jpl-standish-1992' },
    eccentricity: { label: 'Eccentricity', value: '0.0473', status: 'verified', referenceId: 'jpl-standish-1992' },
  },
  orbitalElements: {
    a: 19.18916464, aDot: -0.00196176, e: 0.04725744, eDot: -0.00004397,
    i: 0.77263783, iDot: -0.00242939, L: 313.23810451, LDot: 428.48202785,
    longPeri: 170.95427630, longPeriDot: 0.40805281, longNode: 74.01692503, longNodeDot: 0.04240589,
    epochJD: 2451545.0, orbitalPeriodDays: 30688.5, rotationPeriodHours: -17.24, axialTiltDeg: 97.77,
    parentId: 'sun', isRetrograde: true,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#8ad4de', secondaryColor: '#6bb4c2', accentColor: '#c8f0f4',
    surfaceStyle: 'uranus', hasRings: true, ringColors: ['#5b7380', '#7c9aa8', '#42535e'],
    ringInnerFactor: 1.5, ringOuterFactor: 1.95, hasAtmosphere: true, atmosphereColor: '#9ae6ee', atmosphereOpacity: 0.25,
    radiusScale: 0.96, radiusKm: 25362, isArtisticRepresentation: false,
    representationNote: 'Subtle methane-tinted cyan atmosphere and faint vertical ring plane inspired by Voyager 2 and HST imagery.',
  },
  relatedIds: ['sun', 'saturn', 'neptune', 'voyager-2'],
  referenceIds: ['nasa-nssdc-planets', 'jpl-standish-1992'],
  tags: ['planet', 'ice-giant', 'rings', 'solar-system'],
};
