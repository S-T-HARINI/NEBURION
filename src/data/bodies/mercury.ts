import type { CelestialObject } from '@/types/celestial';

export const mercury: CelestialObject = {
  id: 'mercury',
  slug: 'mercury',
  name: 'Mercury',
  designation: 'SOL I',
  subtitle: 'Innermost rocky planet with an oversized iron core',
  category: 'planet',
  region: 'solar-system',
  summary:
    'The smallest and fastest-orbiting major planet in the Solar System, Mercury endures extreme diurnal temperature swings across an ancient, heavily cratered silicate crust.',
  overview:
    'Mercury lacks a substantial atmosphere to retain heat or shield its surface from impacts. Mariner 10 and MESSENGER revealed global lobate scarps formed as its massive metallic core cooled and contracted over billions of years. Water ice persists inside permanently shadowed polar craters.',
  structureDescription:
    'Gravity and libration measurements indicate an unusually large iron-nickel core spanning roughly 83–85% of the planet’s radius, wrapped in a thin silicate mantle and basaltic crust.',
  motionDescription:
    'Mercury follows the most eccentric and inclined orbit of the eight planets (e = 0.2056, i = 7.0°). Tidal locking placed it in a stable 3:2 spin–orbit resonance: three rotations every two orbits around the Sun.',
  featured: false,
  explorerPosition: [6.2, 0.4, 2.1],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '4,879.4', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    mass: { label: 'Mass', value: '3.301 × 10²³', unit: 'kg', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    temperature: { label: 'Surface Temp Range', value: '100 to 700', unit: 'K', status: 'verified', note: '−173 °C at night to +427 °C at equatorial noon.', referenceId: 'nasa-nssdc-planets' },
    gravity: { label: 'Surface Gravity', value: '3.70', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    composition: { label: 'Exosphere & Interior', value: 'O₂, Na, H₂, He, K trace exosphere; ~85% radius Fe core', status: 'estimated', referenceId: 'nasa-nssdc-planets' },
    rotation: { label: 'Sidereal Rotation', value: '58.65', unit: 'days', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    orbitalPeriod: { label: 'Orbital Period', value: '87.97', unit: 'days', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '0.3871', unit: 'AU', status: 'verified', referenceId: 'jpl-standish-1992' },
    eccentricity: { label: 'Eccentricity', value: '0.2056', status: 'verified', referenceId: 'jpl-standish-1992' },
  },
  orbitalElements: {
    a: 0.38709927, aDot: 0.00000037, e: 0.20563593, eDot: 0.00001906,
    i: 7.00497902, iDot: -0.00594749, L: 252.25032350, LDot: 149472.67411175,
    longPeri: 77.45779628, longPeriDot: 0.16047689, longNode: 48.33076593, longNodeDot: -0.12534081,
    epochJD: 2451545.0, orbitalPeriodDays: 87.9691, rotationPeriodHours: 1407.6, axialTiltDeg: 0.034,
    parentId: 'sun',
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#8d8882', secondaryColor: '#5c5854', accentColor: '#b5afa8',
    surfaceStyle: 'rocky-cratered', radiusScale: 0.38, radiusKm: 2439.7, isArtisticRepresentation: false,
    representationNote: 'Procedural cratered silicate surface approximating MESSENGER global albedo characteristics.',
  },
  relatedIds: ['sun', 'venus', 'earth', 'parker-solar-probe'],
  referenceIds: ['nasa-nssdc-planets', 'jpl-standish-1992'],
  tags: ['planet', 'terrestrial', 'solar-system', 'inner-planet'],
};
