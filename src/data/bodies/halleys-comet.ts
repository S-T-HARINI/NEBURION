import type { CelestialObject } from '@/types/celestial';

export const halleysComet: CelestialObject = {
  id: 'halleys-comet',
  slug: 'halleys-comet',
  name: 'Halley’s Comet',
  designation: '1P/Halley',
  subtitle: 'Most famous short-period comet returning every ~75–76 years',
  category: 'small-body',
  region: 'solar-system',
  summary:
    'A dark, peanut-shaped icy nucleus whose periodic plunge into the inner Solar System paints sweeping comae and ion tails across Earth’s sky.',
  overview:
    'First imaged directly by ESA’s Giotto probe in 1986, Halley confirmed Fred Whipple’s “dirty snowball” model of volatile water, CO, and CO₂ ices bound in silicate dust and organics.',
  structureDescription:
    'Roughly 15 × 8 km low-albedo nucleus (~4% reflectivity) with active jet fissures releasing gas when warmed by sunlight.',
  motionDescription:
    'Highly eccentric (e = 0.967) retrograde orbit reaching from 0.59 AU near Venus out past 35 AU beyond Neptune; next perihelion arrives in July 2061.',
  featured: true,
  explorerPosition: [21.5, 4.2, -9.8],
  metrics: {
    diameter: { label: 'Nucleus Dimensions', value: '15 × 8 × 8', unit: 'km', status: 'verified', referenceId: 'jpl-sbdb' },
    mass: { label: 'Estimated Mass', value: '~2.2 × 10¹⁴', unit: 'kg', status: 'estimated', referenceId: 'jpl-sbdb' },
    orbitalPeriod: { label: 'Orbital Period', value: '75.3', unit: 'years', status: 'verified', referenceId: 'jpl-sbdb' },
    eccentricity: { label: 'Eccentricity', value: '0.967', status: 'verified', referenceId: 'jpl-sbdb' },
  },
  orbitalElements: {
    a: 17.834, aDot: 0, e: 0.96714, eDot: 0,
    i: 162.26, iDot: 0, L: 38.38, LDot: 478.2,
    longPeri: 111.33, longPeriDot: 0, longNode: 58.42, longNodeDot: 0,
    epochJD: 2451545.0, orbitalPeriodDays: 27510, rotationPeriodHours: 52.8, axialTiltDeg: 0,
    parentId: 'sun', isRetrograde: true,
  },
  visualProfile: {
    rendererType: 'small-body', primaryColor: '#67e8f9', secondaryColor: '#475569', accentColor: '#e0f2fe',
    radiusScale: 0.16, isArtisticRepresentation: false,
    representationNote: 'Conceptual rocky nucleus paired with a luminous cyan coma glow; tail orientation simplified.',
  },
  relatedIds: ['comet-67p', 'oumuamua', 'neptune', 'sun'],
  referenceIds: ['jpl-sbdb'],
  tags: ['comet', 'short-period', 'retrograde', 'solar-system'],
};
