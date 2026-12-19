import type { CosmicRegion } from '@/types/celestial';

export interface RegionAnchor {
  id: CosmicRegion;
  label: string;
  subtitle: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  accentColor: string;
}

export const REGION_ANCHORS: RegionAnchor[] = [
  {
    id: 'solar-system',
    label: 'Solar System',
    subtitle: 'Sun, planets, moons, dwarfs & active probes',
    cameraPosition: [18, 18, 36],
    cameraTarget: [15, 0, 0],
    accentColor: '#eab308',
  },
  {
    id: 'nearby-stars',
    label: 'Solar Neighborhood',
    subtitle: 'Nearest stars, exoplanets & interstellar visitors',
    cameraPosition: [-8, 14, 16],
    cameraTarget: [-21, 2, -20],
    accentColor: '#22d3ee',
  },
  {
    id: 'milky-way',
    label: 'Milky Way',
    subtitle: 'Nebulae, supergiants, pulsars & Sgr A*',
    cameraPosition: [-10, 26, 4],
    cameraTarget: [-34, 4, -42],
    accentColor: '#8b5cf6',
  },
  {
    id: 'extragalactic',
    label: 'Local Group & Beyond',
    subtitle: 'Spiral galaxies & supermassive active cores',
    cameraPosition: [44, 34, -18],
    cameraTarget: [64, 4, -70],
    accentColor: '#4f8cff',
  },
  {
    id: 'cosmic-web',
    label: 'Cosmic Web',
    subtitle: 'Superclusters spanning hundreds of millions of light-years',
    cameraPosition: [74, 32, -46],
    cameraTarget: [98, 4, -114],
    accentColor: '#a78bfa',
  },
];

export const EXPLORER_OVERVIEW_CAMERA: {
  position: [number, number, number];
  target: [number, number, number];
} = {
  position: [12, 28, 68],
  target: [8, 1, -18],
};

/** Key cosmic scale connections visualized as subtle translucent filaments in Cosmic Explorer. */
export const EXPLORER_CONNECTIONS: Array<[string, string]> = [
  ['sun', 'earth'],
  ['earth', 'mars'],
  ['mars', 'jupiter'],
  ['jupiter', 'saturn'],
  ['saturn', 'uranus'],
  ['uranus', 'neptune'],
  ['neptune', 'pluto'],
  ['pluto', 'voyager-1'],
  ['sun', 'proxima-centauri'],
  ['proxima-centauri', 'proxima-b'],
  ['sirius-a', 'sirius-b'],
  ['betelgeuse', 'orion-nebula'],
  ['orion-nebula', 'eagle-nebula'],
  ['crab-nebula', 'crab-pulsar'],
  ['milky-way', 'sagittarius-a-star'],
  ['milky-way', 'andromeda'],
  ['andromeda', 'triangulum'],
  ['andromeda', 'virgo-supercluster'],
  ['virgo-supercluster', 'm87-star'],
  ['virgo-supercluster', 'laniakea'],
  ['earth', 'jwst'],
  ['saturn', 'cassini-huygens'],
  ['pluto', 'new-horizons'],
];
