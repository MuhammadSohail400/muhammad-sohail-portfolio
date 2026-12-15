
import type { MetadataRoute } from 'next';
import { getCanonicalSiteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const routes = [
  '/',
  '/about',
  '/experience',
  '/certifications',
  '/contact',
  '/projects/msn-academy-lms',
  '/projects/asora-ecommerce',
  '/projects/university-job-board',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getCanonicalSiteUrl();
  if (!siteUrl) return [];

  return routes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: route === '/' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '/' ? 1 : route.startsWith('/projects/') ? 0.75 : 0.65,
  }));
}
