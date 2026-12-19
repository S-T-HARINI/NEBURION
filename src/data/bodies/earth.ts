import type { CelestialObject } from '@/types/celestial';

export const earth: CelestialObject = {
  id: 'earth',
  slug: 'earth',
  name: 'Earth',
  designation: 'SOL III',
  subtitle: 'Ocean-bearing terrestrial world sustaining a global biosphere',
  category: 'planet',
  region: 'solar-system',
  summary:
    'The largest terrestrial planet in the Solar System and the only known astronomical body harboring liquid surface oceans, plate tectonics, and life.',
  overview:
    'Earth’s nitrogen–oxygen atmosphere, liquid water hydrosphere, active carbon–silicate cycle, and dipolar magnetosphere work together to maintain clement surface conditions. Approximately 71% of the crust is covered by saline oceans.',
  structureDescription:
    'Seismic waves (PREM model) divide Earth into a solid iron-nickel inner core, a convecting liquid outer core generating the geomagnetic field, a viscous silicate mantle, and a segmented oceanic/continental crust.',
  motionDescription:
    'Earth orbits the Sun at 1.000 AU every 365.256 days with an average orbital speed of 29.78 km/s. Its 23.44° axial obliquity produces seasonal variations in solar insolation, while its large Moon stabilizes long-term axial tilt.',
  featured: true,
  explorerPosition: [11.8, 0.2, 4.6],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '12,742.0', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    mass: { label: 'Mass', value: '5.9722 × 10²⁴', unit: 'kg', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    temperature: { label: 'Mean Surface Temp', value: '288', unit: 'K', status: 'verified', note: '15 °C global average.', referenceId: 'nasa-nssdc-planets' },
    gravity: { label: 'Surface Gravity', value: '9.807', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    composition: { label: 'Atmosphere', value: '78.1% N₂, 20.9% O₂, 0.9% Ar, ~0.04% CO₂', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    rotation: { label: 'Sidereal Rotation', value: '23.934', unit: 'hours', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    orbitalPeriod: { label: 'Sidereal Year', value: '365.256', unit: 'days', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '1.0000', unit: 'AU', status: 'verified', referenceId: 'jpl-standish-1992' },
    eccentricity: { label: 'Eccentricity', value: '0.0167', status: 'verified', referenceId: 'jpl-standish-1992' },
    age: { label: 'Age', value: '4.54', unit: 'Gyr', uncertainty: '±0.05', status: 'estimated', referenceId: 'nasa-nssdc-planets' },
  },
  orbitalElements: {
    a: 1.00000261, aDot: 0.00000562, e: 0.01671123, eDot: -0.00004392,
    i: -0.00001531, iDot: -0.01294668, L: 100.46457166, LDot: 35999.37244981,
    longPeri: 102.93768193, longPeriDot: 0.32327364, longNode: 0.0, longNodeDot: 0.0,
    epochJD: 2451545.0, orbitalPeriodDays: 365.25636, rotationPeriodHours: 23.9345, axialTiltDeg: 23.439,
    parentId: 'sun',
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#2563eb', secondaryColor: '#2f7a53', accentColor: '#dbeafe',
    surfaceStyle: 'earth', hasAtmosphere: true, atmosphereColor: '#4f9dff', atmosphereOpacity: 0.55, hasClouds: true,
    radiusScale: 0.72, radiusKm: 6371.0, isArtisticRepresentation: false,
    representationNote: 'Procedural ocean, continental, polar-cap, and cloud deck representation with Rayleigh atmospheric limb glow.',
  },
  relatedIds: ['sun', 'moon', 'venus', 'mars', 'hubble', 'jwst'],
  referenceIds: ['nasa-nssdc-planets', 'jpl-standish-1992', 'iau-2015', 'nasa-interior-models'],
  tags: ['planet', 'terrestrial', 'biosphere', 'ocean-world', 'solar-system'],
};
