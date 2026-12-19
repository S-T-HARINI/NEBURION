import { CelestialObjectSchema } from '@/schemas/celestial';
import type { CelestialCategory, CelestialObject } from '@/types/celestial';
import { SCIENTIFIC_REFERENCES } from './references';

import { sun } from './bodies/sun';
import { mercury } from './bodies/mercury';
import { venus } from './bodies/venus';
import { earth } from './bodies/earth';
import { mars } from './bodies/mars';
import { jupiter } from './bodies/jupiter';
import { saturn } from './bodies/saturn';
import { uranus } from './bodies/uranus';
import { neptune } from './bodies/neptune';

import { ceres } from './bodies/ceres';
import { pluto } from './bodies/pluto';
import { eris } from './bodies/eris';

import { moon } from './bodies/moon';
import { phobos } from './bodies/phobos';
import { io } from './bodies/io';
import { europa } from './bodies/europa';
import { ganymede } from './bodies/ganymede';
import { titan } from './bodies/titan';
import { enceladus } from './bodies/enceladus';
import { triton } from './bodies/triton';

import { proximaCentauri } from './bodies/proxima-centauri';
import { siriusA } from './bodies/sirius-a';
import { siriusB } from './bodies/sirius-b';
import { betelgeuse } from './bodies/betelgeuse';
import { rigel } from './bodies/rigel';
import { vega } from './bodies/vega';
import { crabPulsar } from './bodies/crab-pulsar';

import { sagittariusAStar } from './bodies/sagittarius-a-star';
import { m87Star } from './bodies/m87-star';
import { cygnusX1 } from './bodies/cygnus-x1';

import { orionNebula } from './bodies/orion-nebula';
import { crabNebula } from './bodies/crab-nebula';
import { eagleNebula } from './bodies/eagle-nebula';
import { ringNebula } from './bodies/ring-nebula';
import { helixNebula } from './bodies/helix-nebula';

import { milkyWay } from './bodies/milky-way';
import { andromeda } from './bodies/andromeda';
import { triangulum } from './bodies/triangulum';
import { sombreroGalaxy } from './bodies/sombrero-galaxy';
import { whirlpoolGalaxy } from './bodies/whirlpool-galaxy';
import { virgoSupercluster } from './bodies/virgo-supercluster';
import { laniakea } from './bodies/laniakea';

import { vesta } from './bodies/vesta';
import { bennu } from './bodies/bennu';
import { halleysComet } from './bodies/halleys-comet';
import { comet67p } from './bodies/comet-67p';
import { oumuamua } from './bodies/oumuamua';

import { proximaB } from './bodies/proxima-b';
import { trappist1e } from './bodies/trappist-1e';
import { kepler186f } from './bodies/kepler-186f';
import { fiftyOnePegasiB } from './bodies/51-pegasi-b';
import { hd189733b } from './bodies/hd-189733b';

import { voyager1 } from './bodies/voyager-1';
import { voyager2 } from './bodies/voyager-2';
import { jwst } from './bodies/jwst';
import { hubble } from './bodies/hubble';
import { cassiniHuygens } from './bodies/cassini-huygens';
import { newHorizons } from './bodies/new-horizons';
import { parkerSolarProbe } from './bodies/parker-solar-probe';
import { perseverance } from './bodies/perseverance';

export const CELESTIAL_OBJECTS: CelestialObject[] = [
  sun, mercury, venus, earth, mars, jupiter, saturn, uranus, neptune,
  ceres, pluto, eris,
  moon, phobos, io, europa, ganymede, titan, enceladus, triton,
  proximaCentauri, siriusA, siriusB, betelgeuse, rigel, vega, crabPulsar,
  sagittariusAStar, m87Star, cygnusX1,
  orionNebula, crabNebula, eagleNebula, ringNebula, helixNebula,
  milkyWay, andromeda, triangulum, sombreroGalaxy, whirlpoolGalaxy,
  virgoSupercluster, laniakea,
  vesta, bennu, halleysComet, comet67p, oumuamua,
  proximaB, trappist1e, kepler186f, fiftyOnePegasiB, hd189733b,
  voyager1, voyager2, jwst, hubble, cassiniHuygens, newHorizons, parkerSolarProbe, perseverance,
];

export const OBJECT_BY_ID: Record<string, CelestialObject> = Object.fromEntries(
  CELESTIAL_OBJECTS.map((obj) => [obj.id, obj]),
);

export const OBJECT_BY_SLUG: Record<string, CelestialObject> = Object.fromEntries(
  CELESTIAL_OBJECTS.map((obj) => [obj.slug, obj]),
);

export const FEATURED_OBJECTS = CELESTIAL_OBJECTS.filter((obj) => obj.featured);

export const SOLAR_SYSTEM_PLANETS = CELESTIAL_OBJECTS.filter(
  (obj) => obj.category === 'planet' && obj.orbitalElements,
);

export const SOLAR_SYSTEM_SIM_BODIES = CELESTIAL_OBJECTS.filter(
  (obj) =>
    obj.id === 'sun' ||
    (obj.orbitalElements && obj.orbitalElements.parentId === 'sun'),
);

export const MOONS_BY_PARENT: Record<string, CelestialObject[]> = CELESTIAL_OBJECTS.reduce(
  (acc, obj) => {
    const parentId = obj.orbitalElements?.parentId;
    if (parentId && obj.orbitalElements?.isPlanetocentric) {
      if (!acc[parentId]) acc[parentId] = [];
      acc[parentId].push(obj);
    }
    return acc;
  },
  {} as Record<string, CelestialObject[]>,
);

export const MISSIONS = CELESTIAL_OBJECTS.filter((obj) => obj.category === 'mission');

export const CATEGORY_LABELS: Record<CelestialCategory, string> = {
  star: 'Stars & Remnants',
  planet: 'Planets',
  'dwarf-planet': 'Dwarf Planets',
  moon: 'Moons',
  exoplanet: 'Exoplanets',
  'black-hole': 'Black Holes',
  nebula: 'Nebulae',
  galaxy: 'Galaxies',
  'large-scale-structure': 'Cosmic Structures',
  'small-body': 'Asteroids & Comets',
  mission: 'Missions',
};

export function validateDataset(): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const obj of CELESTIAL_OBJECTS) {
    const parsed = CelestialObjectSchema.safeParse(obj);
    if (!parsed.success) {
      errors.push(`${obj.id}: schema validation failed: ${parsed.error.message}`);
    }
    if (seenIds.has(obj.id)) errors.push(`Duplicate id: ${obj.id}`);
    if (seenSlugs.has(obj.slug)) errors.push(`Duplicate slug: ${obj.slug}`);
    seenIds.add(obj.id);
    seenSlugs.add(obj.slug);
  }

  for (const obj of CELESTIAL_OBJECTS) {
    for (const rel of obj.relatedIds) {
      if (!seenIds.has(rel)) errors.push(`${obj.id}: missing relatedId "${rel}"`);
    }
    for (const ref of obj.referenceIds) {
      if (!SCIENTIFIC_REFERENCES[ref]) errors.push(`${obj.id}: missing referenceId "${ref}"`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export * from './references';
export * from './interiors';
export * from './timeline';
export * from './journeys';
export * from './explorerLayout';
