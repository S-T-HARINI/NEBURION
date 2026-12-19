import type { CelestialObject } from '@/types/celestial';

export const neptune: CelestialObject = {
  id: 'neptune',
  slug: 'neptune',
  name: 'Neptune',
  designation: 'SOL VIII',
  subtitle: 'Wind-whipped azure ice giant guarding the Kuiper frontier',
  category: 'planet',
  region: 'solar-system',
  summary:
    'The first planet discovered through mathematical prediction rather than direct search, Neptune drives the fastest sustained winds measured in the Solar System.',
  overview:
    'Orbiting at 30 AU where sunlight is 900 times fainter than at Earth, Neptune nonetheless radiates roughly 2.6 times more internal heat than it receives, fueling dynamic storm systems and supersonic winds exceeding 2,100 km/h.',
  structureDescription:
    'Neptune’s interior mirrors Uranus’s: a rocky core about 1.2 Earth masses beneath a pressurized ionic mantle of water, ammonia, and methane, topped by a hydrogen–helium–methane atmosphere.',
  motionDescription:
    'Completing its first full orbit since discovery in 2011, Neptune takes 164.8 Earth years per revolution. Its 16.1-hour day and 28.32° axial tilt create slow decades-long seasons.',
  featured: false,
  explorerPosition: [32.0, 0.5, -2.8],
  metrics: {
    diameter: { label: 'Equatorial Diameter', value: '49,528', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    mass: { label: 'Mass', value: '1.024 × 10²⁶', unit: 'kg', status: 'verified', note: '17.1 Earth masses.', referenceId: 'nasa-nssdc-planets' },
    temperature: { label: 'Cloud-top Temp (1 bar)', value: '72', unit: 'K', status: 'estimated', referenceId: 'nasa-nssdc-planets' },
    gravity: { label: 'Equatorial Gravity (1 bar)', value: '11.15', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    composition: { label: 'Atmosphere', value: '80% H₂, 19% He, ~1.5% CH₄', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    rotation: { label: 'Sidereal Rotation', value: '16.11', unit: 'hours', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    orbitalPeriod: { label: 'Orbital Period', value: '164.79', unit: 'years', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '30.070', unit: 'AU', status: 'verified', referenceId: 'jpl-standish-1992' },
    eccentricity: { label: 'Eccentricity', value: '0.0086', status: 'verified', referenceId: 'jpl-standish-1992' },
  },
  orbitalElements: {
    a: 30.06992276, aDot: 0.00026291, e: 0.00859048, eDot: 0.00005105,
    i: 1.77004347, iDot: 0.00035372, L: -55.12002969, LDot: 218.45945325,
    longPeri: 44.96476227, longPeriDot: -0.32241464, longNode: 131.78422574, longNodeDot: -0.00508664,
    epochJD: 2451545.0, orbitalPeriodDays: 60195.0, rotationPeriodHours: 16.11, axialTiltDeg: 28.32,
    parentId: 'sun',
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#3a6ee0', secondaryColor: '#2344a0', accentColor: '#90c2ff',
    surfaceStyle: 'neptune', hasAtmosphere: true, atmosphereColor: '#568eff', atmosphereOpacity: 0.34,
    radiusScale: 0.93, radiusKm: 24622, isArtisticRepresentation: false,
    representationNote: 'Procedural azure atmospheric bands and high-altitude methane cirrus streaks based on Voyager 2 and modern recalibrations.',
  },
  relatedIds: ['sun', 'triton', 'uranus', 'pluto', 'voyager-2'],
  referenceIds: ['nasa-nssdc-planets', 'jpl-standish-1992'],
  tags: ['planet', 'ice-giant', 'solar-system', 'outer-planet'],
};
