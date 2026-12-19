import type { MetadataRoute } from 'next';
import { CELESTIAL_OBJECTS } from '@/data';

const BASE = 'https://neburion.observatory.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/explore',
    '/solar-system',
    '/catalogue',
    '/labs',
    '/labs/interiors',
    '/labs/stellar-evolution',
    '/labs/physics',
    '/timeline',
    '/missions',
    '/methodology',
  ].map((route) => ({
    url: `${BASE}${route}`,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const objectRoutes = CELESTIAL_OBJECTS.map((obj) => ({
    url: `${BASE}/object/${obj.slug}`,
    changeFrequency: 'monthly' as const,
    priority: obj.featured ? 0.75 : 0.6,
  }));

  return [...staticRoutes, ...objectRoutes];
}
