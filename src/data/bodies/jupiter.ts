import type { CelestialObject } from '@/types/celestial';

export const jupiter: CelestialObject = {
  id: 'jupiter',
  slug: 'jupiter',
  name: 'Jupiter',
  designation: 'SOL V',
  subtitle: 'Largest planet and gravitational shepherd of the Solar System',
  category: 'planet',
  region: 'solar-system',
  summary:
    'More than twice as massive as all other planets combined, Jupiter is a rapidly spinning hydrogen–helium gas giant sculpted by supersonic zonal bands and centuries-old storms.',
  overview:
    'Jupiter’s immense gravity sculpted the early Solar System’s architecture, clearing gaps in the asteroid belt and deflecting comets. Its iconic Great Red Spot is a persistent anticyclonic vortex larger than Earth.',
  structureDescription:
    'Juno gravity data suggests a diffuse, “fuzzy” heavy-element core extending up to ~40–50% of the radius, surrounded by electrically conductive liquid metallic hydrogen generating the strongest planetary magnetosphere.',
  motionDescription:
    'Despite its bulk, Jupiter boasts the fastest rotation of any planet (9.925 hours), flattening its poles into an oblate spheroid. It completes one solar orbit every 11.86 Earth years.',
  featured: true,
  explorerPosition: [19.4, -0.5, 6.2],
  metrics: {
    diameter: { label: 'Equatorial Diameter', value: '142,984', unit: 'km', status: 'verified', note: '11.2 × Earth equatorial diameter.', referenceId: 'nasa-nssdc-planets' },
    mass: { label: 'Mass', value: '1.898 × 10²⁷', unit: 'kg', status: 'verified', note: '317.8 Earth masses.', referenceId: 'nasa-nssdc-planets' },
    temperature: { label: 'Cloud-top Temp (1 bar)', value: '165', unit: 'K', status: 'estimated', referenceId: 'nasa-nssdc-planets' },
    gravity: { label: 'Equatorial Gravity (1 bar)', value: '24.79', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    composition: { label: 'Atmosphere', value: '~89.8% H₂, 10.2% He, trace CH₄, NH₃', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    rotation: { label: 'Sidereal Rotation', value: '9.925', unit: 'hours', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    orbitalPeriod: { label: 'Orbital Period', value: '11.862', unit: 'years', status: 'verified', note: '4,332.59 Earth days.', referenceId: 'nasa-nssdc-planets' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '5.2029', unit: 'AU', status: 'verified', referenceId: 'jpl-standish-1992' },
    eccentricity: { label: 'Eccentricity', value: '0.0484', status: 'verified', referenceId: 'jpl-standish-1992' },
  },
  orbitalElements: {
    a: 5.20288700, aDot: -0.00011607, e: 0.04838624, eDot: -0.00013253,
    i: 1.30439695, iDot: -0.00183714, L: 34.39644051, LDot: 3034.74612775,
    longPeri: 14.72847983, longPeriDot: 0.21252668, longNode: 100.47390909, longNodeDot: 0.20469106,
    epochJD: 2451545.0, orbitalPeriodDays: 4332.59, rotationPeriodHours: 9.925, axialTiltDeg: 3.13,
    parentId: 'sun',
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#d4b38b', secondaryColor: '#9d6b47', accentColor: '#c95c3c',
    surfaceStyle: 'jupiter', hasAtmosphere: true, atmosphereColor: '#e2c7a4', atmosphereOpacity: 0.22,
    radiusScale: 1.75, radiusKm: 69911, isArtisticRepresentation: false,
    representationNote: 'Procedural zonal ammonia cloud bands and Great Red Spot inspired by Juno and Voyager observations.',
  },
  relatedIds: ['sun', 'io', 'europa', 'ganymede', 'saturn', 'voyager-1', 'voyager-2'],
  referenceIds: ['nasa-nssdc-planets', 'jpl-standish-1992', 'nasa-interior-models'],
  tags: ['planet', 'gas-giant', 'solar-system', 'outer-planet'],
};
