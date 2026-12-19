import type { CelestialObject } from '@/types/celestial';

export const mars: CelestialObject = {
  id: 'mars',
  slug: 'mars',
  name: 'Mars',
  designation: 'SOL IV',
  subtitle: 'Cold desert world etched by ancient riverbeds and giant volcanoes',
  category: 'planet',
  region: 'solar-system',
  summary:
    'Colored crimson by iron-oxide dust, Mars hosts the Solar System’s tallest volcano (Olympus Mons) and deepest canyon system (Valles Marineris).',
  overview:
    'Evidence from orbiters and surface rovers demonstrates that liquid water flowed across Mars more than 3.5 billion years ago. Today its thin CO₂ atmosphere (~0.6% of Earth’s pressure) leaves surface water locked in polar caps and subsurface permafrost.',
  structureDescription:
    'NASA’s InSight seismic mission revealed a liquid iron-alloy core roughly 1,830 km in radius enriched with lighter elements, overlain by a silicate mantle and a thicker-than-Earth basaltic crust.',
  motionDescription:
    'Mars completes an orbit every 687 Earth days with a noticeable eccentricity (0.0934), producing asymmetric seasonal lengths. Its day (sol) lasts 24 hours 37 minutes 22 seconds, strikingly close to Earth’s.',
  featured: true,
  explorerPosition: [14.8, 0.7, -2.2],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '6,779.0', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    mass: { label: 'Mass', value: '6.417 × 10²³', unit: 'kg', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    temperature: { label: 'Mean Surface Temp', value: '210', unit: 'K', status: 'verified', note: '−63 °C average; ranges ~140 K to 300 K.', referenceId: 'nasa-nssdc-planets' },
    gravity: { label: 'Surface Gravity', value: '3.72', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    composition: { label: 'Atmosphere', value: '95.3% CO₂, 2.6% N₂, 1.9% Ar', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    rotation: { label: 'Sidereal Rotation', value: '24.623', unit: 'hours', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    orbitalPeriod: { label: 'Orbital Period', value: '686.98', unit: 'days', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '1.5237', unit: 'AU', status: 'verified', referenceId: 'jpl-standish-1992' },
    eccentricity: { label: 'Eccentricity', value: '0.0934', status: 'verified', referenceId: 'jpl-standish-1992' },
  },
  orbitalElements: {
    a: 1.52371034, aDot: 0.00001847, e: 0.09339410, eDot: 0.00007882,
    i: 1.84969142, iDot: -0.00813131, L: -4.55343205, LDot: 19140.30268499,
    longPeri: -23.94362959, longPeriDot: 0.44441088, longNode: 49.55953891, longNodeDot: -0.29257343,
    epochJD: 2451545.0, orbitalPeriodDays: 686.98, rotationPeriodHours: 24.6229, axialTiltDeg: 25.19,
    parentId: 'sun',
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#c4603a', secondaryColor: '#7a3520', accentColor: '#e9c6b0',
    surfaceStyle: 'mars', hasAtmosphere: true, atmosphereColor: '#e08b65', atmosphereOpacity: 0.25,
    radiusScale: 0.52, radiusKm: 3389.5, isArtisticRepresentation: false,
    representationNote: 'Procedural ferric-oxide regolith, dark basaltic plains, and polar ice caps inspired by Viking/MRO global maps.',
  },
  relatedIds: ['sun', 'earth', 'phobos', 'ceres', 'perseverance'],
  referenceIds: ['nasa-nssdc-planets', 'jpl-standish-1992', 'nasa-interior-models'],
  tags: ['planet', 'terrestrial', 'solar-system', 'mars'],
};
