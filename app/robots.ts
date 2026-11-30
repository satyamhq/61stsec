import type { MetadataRoute } from 'next';
import { getSiteBase } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const base = getSiteBase();
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/account/', '/cart', '/checkout'],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
