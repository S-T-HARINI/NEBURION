export const ROUTES = {
  home: '/',
  explore: '/explore',
  solarSystem: '/solar-system',
  catalogue: '/catalogue',
  object: (slug: string) => `/object/${slug}`,
  labs: '/labs',
  labInteriors: '/labs/interiors',
  labStellar: '/labs/stellar-evolution',
  labPhysics: '/labs/physics',
  timeline: '/timeline',
  missions: '/missions',
  methodology: '/methodology',
} as const;

export const PRIMARY_NAV_LINKS = [
  { href: ROUTES.explore, label: 'Explore' },
  { href: ROUTES.solarSystem, label: 'Solar System' },
  { href: ROUTES.catalogue, label: 'Catalogue' },
  { href: ROUTES.labs, label: 'Labs' },
  { href: ROUTES.timeline, label: 'Timeline' },
  { href: ROUTES.missions, label: 'Missions' },
  { href: ROUTES.methodology, label: 'Methodology' },
] as const;
