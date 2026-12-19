import type { CelestialObject } from '@/types/celestial';

export const saturn: CelestialObject = {
  id: 'saturn',
  slug: 'saturn',
  name: 'Saturn',
  designation: 'SOL VI',
  subtitle: 'Ringed gas giant with water-ice rings and ocean moons',
  category: 'planet',
  region: 'solar-system',
  summary:
    'Distinguished by the most extensive and bright ring system in the Solar System, Saturn is a low-density gas giant whose average density is less than liquid water.',
  overview:
    'Saturn’s rings span roughly 282,000 km across yet are often only tens of meters thick, composed overwhelmingly of pure water-ice particles sculpted by orbital resonances and shepherd moons. Cassini revealed a persistent hexagonal jet stream circling its north pole.',
  structureDescription:
    'Ring seismology analyzed from Cassini measurements points to an extended, fuzzy rock–ice core spanning up to 60% of Saturn’s radius, wrapped in liquid metallic hydrogen and molecular hydrogen–helium layers.',
  motionDescription:
    'Saturn orbits the Sun every 29.45 Earth years at 9.54 AU. Its 26.73° axial tilt causes the viewing angle of its rings to cycle dramatically over each Saturnian year.',
  featured: true,
  explorerPosition: [24.2, 1.1, -4.8],
  metrics: {
    diameter: { label: 'Equatorial Diameter', value: '120,536', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    mass: { label: 'Mass', value: '5.683 × 10²⁶', unit: 'kg', status: 'verified', note: '95.2 Earth masses; mean density 0.687 g/cm³.', referenceId: 'nasa-nssdc-planets' },
    temperature: { label: 'Cloud-top Temp (1 bar)', value: '134', unit: 'K', status: 'estimated', referenceId: 'nasa-nssdc-planets' },
    gravity: { label: 'Equatorial Gravity (1 bar)', value: '10.44', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    composition: { label: 'Atmosphere', value: '~96.3% H₂, 3.25% He, trace CH₄, NH₃', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    rotation: { label: 'Sidereal Rotation', value: '10.656', unit: 'hours', status: 'estimated', note: 'Internal period inferred from ring seismology & radio modulation.', referenceId: 'nasa-nssdc-planets' },
    orbitalPeriod: { label: 'Orbital Period', value: '29.457', unit: 'years', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '9.5367', unit: 'AU', status: 'verified', referenceId: 'jpl-standish-1992' },
    eccentricity: { label: 'Eccentricity', value: '0.0539', status: 'verified', referenceId: 'jpl-standish-1992' },
  },
  orbitalElements: {
    a: 9.53667594, aDot: -0.00125060, e: 0.05386179, eDot: -0.00050991,
    i: 2.48599187, iDot: 0.00193609, L: 49.95424423, LDot: 1222.49362201,
    longPeri: 92.59887831, longPeriDot: -0.41897216, longNode: 113.66242448, longNodeDot: -0.28867794,
    epochJD: 2451545.0, orbitalPeriodDays: 10759.22, rotationPeriodHours: 10.656, axialTiltDeg: 26.73,
    parentId: 'sun',
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#dfc694', secondaryColor: '#b79763', accentColor: '#f5e6c5',
    surfaceStyle: 'saturn', hasRings: true, ringColors: ['#cbb58e', '#e9d9b7', '#8b7a5e'],
    ringInnerFactor: 1.28, ringOuterFactor: 2.38, hasAtmosphere: true, atmosphereColor: '#e8d4ad', atmosphereOpacity: 0.18,
    radiusScale: 1.48, radiusKm: 58232, isArtisticRepresentation: false,
    representationNote: 'Procedural muted golden bands and translucent ring profile with Cassini Division informed by Cassini imaging.',
  },
  relatedIds: ['sun', 'titan', 'enceladus', 'jupiter', 'uranus', 'cassini-huygens'],
  referenceIds: ['nasa-nssdc-planets', 'jpl-standish-1992', 'nasa-interior-models'],
  tags: ['planet', 'gas-giant', 'rings', 'solar-system'],
};
