import type { CelestialObject } from '@/types/celestial';

export const pluto: CelestialObject = {
  id: 'pluto',
  slug: 'pluto',
  name: 'Pluto',
  designation: '134340 Pluto',
  subtitle: 'Geologically active dwarf planet in the Kuiper Belt',
  category: 'dwarf-planet',
  region: 'solar-system',
  summary:
    'Once catalogued as the ninth planet, Pluto is the largest known Kuiper Belt object by volume, featuring nitrogen-ice glaciers, water-ice mountains, and a tenuous blue haze.',
  overview:
    'New Horizons’ 2015 flyby transformed Pluto from a faint dot into a complex world dominated by Sputnik Planitia—a 1,000-km convecting basin of solid nitrogen, carbon monoxide, and methane ice forming the western lobe of Tombaugh Regio.',
  structureDescription:
    'Pluto is inferred to contain a dense rocky silicate core (~70% of its diameter) surrounded by a thick water-ice mantle that may preserve a salty liquid ocean heated by radioactive decay.',
  motionDescription:
    'Pluto moves in a 2:3 mean-motion orbital resonance with Neptune on an eccentric (e = 0.249), inclined (17.16°) orbit spanning 29.7 to 49.3 AU over 247.9 Earth years. It forms a binary system with its moon Charon.',
  featured: true,
  explorerPosition: [35.4, 2.6, 2.4],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '2,376.6', unit: 'km', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    mass: { label: 'Mass', value: '1.303 × 10²²', unit: 'kg', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    temperature: { label: 'Mean Surface Temp', value: '44', unit: 'K', status: 'estimated', note: '−229 °C average.', referenceId: 'nasa-nssdc-planets' },
    gravity: { label: 'Surface Gravity', value: '0.62', unit: 'm/s²', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    composition: { label: 'Surface & Atmosphere', value: 'N₂, CH₄, CO ices; tenuous N₂ atmosphere', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    rotation: { label: 'Sidereal Rotation', value: '−6.387', unit: 'days', status: 'verified', note: 'Retrograde, mutually locked with Charon.', referenceId: 'nasa-nssdc-planets' },
    orbitalPeriod: { label: 'Orbital Period', value: '247.94', unit: 'years', status: 'verified', referenceId: 'nasa-nssdc-planets' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '39.482', unit: 'AU', status: 'verified', referenceId: 'jpl-sbdb' },
    eccentricity: { label: 'Eccentricity', value: '0.2488', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 39.48211675, aDot: -0.00031596, e: 0.24882730, eDot: 0.00005170,
    i: 17.14001206, iDot: 0.00004818, L: 238.92903833, LDot: 145.20780515,
    longPeri: 224.06891629, longPeriDot: -0.04062942, longNode: 110.30393684, longNodeDot: -0.01183482,
    epochJD: 2451545.0, orbitalPeriodDays: 90560.0, rotationPeriodHours: -153.29, axialTiltDeg: 122.53,
    parentId: 'sun', isRetrograde: true,
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#c9b49f', secondaryColor: '#7a5440', accentColor: '#ece3d5',
    surfaceStyle: 'pluto', hasAtmosphere: true, atmosphereColor: '#90c2ff', atmosphereOpacity: 0.16,
    radiusScale: 0.30, radiusKm: 1188.3, isArtisticRepresentation: false,
    representationNote: 'Procedural tholin-tinted terrain and bright nitrogen-ice basin inspired by New Horizons LORRI/MVIC imagery.',
  },
  relatedIds: ['neptune', 'eris', 'new-horizons', 'triton'],
  referenceIds: ['nasa-nssdc-planets', 'jpl-sbdb', 'nasa-science-missions'],
  tags: ['dwarf-planet', 'kuiper-belt', 'solar-system', 'new-horizons'],
};
