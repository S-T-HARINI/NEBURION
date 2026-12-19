import type { CelestialObject } from '@/types/celestial';

export const eris: CelestialObject = {
  id: 'eris',
  slug: 'eris',
  name: 'Eris',
  designation: '136199 Eris',
  subtitle: 'Massive scattered-disc dwarf planet beyond Pluto',
  category: 'dwarf-planet',
  region: 'solar-system',
  summary:
    'Discovered in 2005, Eris is the most massive known dwarf planet in the Solar System—roughly 27% heavier than Pluto—prompting the 2006 IAU redefinition of planets.',
  overview:
    'Eris orbits in the distant scattered disc between 38 and 97 AU, where sunlight is weak enough that its nitrogen and methane surface freezes into a highly reflective frosty shell (albedo ≈ 0.96).',
  structureDescription:
    'With a bulk density near 2.43 g/cm³, Eris is inferred to be predominantly rocky with a thinner outer water-ice mantle than Pluto.',
  motionDescription:
    'Eris follows a highly inclined (44.0°) and eccentric (0.436) 559-year orbit, currently near aphelion roughly 95.6 AU from the Sun. It is orbited by a small moon, Dysnomia.',
  featured: false,
  explorerPosition: [38.2, 4.9, -4.4],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '2,326', unit: 'km', uncertainty: '±12', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Mass', value: '1.647 × 10²²', unit: 'kg', status: 'verified', referenceId: 'jpl-sbdb' },
    temperature: { label: 'Estimated Temp', value: '30 to 56', unit: 'K', status: 'estimated', referenceId: 'jpl-sbdb' },
    gravity: { label: 'Surface Gravity', value: '0.82', unit: 'm/s²', status: 'estimated', referenceId: 'jpl-sbdb' },
    composition: { label: 'Surface', value: 'Frozen CH₄, N₂ frost, silicate interior', status: 'estimated', referenceId: 'jpl-sbdb' },
    rotation: { label: 'Sidereal Rotation', value: '~15.8', unit: 'days', status: 'estimated', note: 'Slowly locked/near-synchronous with Dysnomia.', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '559.1', unit: 'years', status: 'verified', referenceId: 'jpl-sbdb' },
    semiMajorAxis: { label: 'Semi-Major Axis', value: '67.86', unit: 'AU', status: 'verified', referenceId: 'jpl-sbdb' },
    eccentricity: { label: 'Eccentricity', value: '0.436', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  visualProfile: {
    rendererType: 'planet', primaryColor: '#d8dde6', secondaryColor: '#98a1ad', accentColor: '#f3f6fa',
    surfaceStyle: 'ice-cracked', radiusScale: 0.29, radiusKm: 1163, isArtisticRepresentation: true,
    representationNote: 'No spacecraft has visited Eris; surface coloration reflects its high measured methane-frost albedo as an artistic representation.',
  },
  relatedIds: ['pluto', 'neptune', 'new-horizons'],
  referenceIds: ['jpl-sbdb', 'neburion-procedural'],
  tags: ['dwarf-planet', 'scattered-disc', 'kuiper-belt', 'solar-system'],
};
