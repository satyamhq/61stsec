// ============================================================
// 61st Sec — Canonical Sitemap (§12 & §16.4)
// Strictly https://61stsec.com, canonical slugs ONLY (excludes noindex/redirect routes).
// ============================================================

import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/products';
import { MERCH_ITEMS } from '@/data/merch';
import { absUrl, getSiteBase } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteBase();
  const now = new Date();

  const staticRoutes: {
    route: string;
    priority: number;
    changeFrequency: 'daily' | 'weekly' | 'monthly';
    images?: string[];
  }[] = [
    {
      route: '',
      priority: 1.0,
      changeFrequency: 'daily',
      images: [absUrl('/images/hero-cover.png')],
    },
    {
      route: '/collections/beverages',
      priority: 0.95,
      changeFrequency: 'weekly',
      images: PRODUCTS.map((p) => absUrl(p.image)),
    },
    {
      route: '/collections/merch-store',
      priority: 0.75,
      changeFrequency: 'weekly',
    },
    {
      route: '/pages/where-to-buy',
      priority: 0.85,
      changeFrequency: 'weekly',
    },
    {
      route: '/pages/country-club',
      priority: 0.8,
      changeFrequency: 'weekly',
    },
    {
      route: '/pages/manifesto',
      priority: 0.85,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/timewaster-5000',
      priority: 0.75,
      changeFrequency: 'weekly',
    },
    {
      route: '/pages/death-to-plastic',
      priority: 0.8,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/sell-61st-sec',
      priority: 0.75,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/faq',
      priority: 0.85,
      changeFrequency: 'weekly',
    },
    {
      route: '/pages/summon-us',
      priority: 0.7,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/careers',
      priority: 0.6,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/shipping',
      priority: 0.5,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/returns',
      priority: 0.5,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/accessibility',
      priority: 0.4,
      changeFrequency: 'monthly',
    },
    {
      route: '/policies/privacy-policy',
      priority: 0.3,
      changeFrequency: 'monthly',
    },
    {
      route: '/policies/terms-of-service',
      priority: 0.3,
      changeFrequency: 'monthly',
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
    images: [absUrl(p.image)],
  }));

  const merchRoutes: MetadataRoute.Sitemap = MERCH_ITEMS.map((m) => ({
    url: `${base}/products/${m.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.65,
  }));

  return [
    ...staticRoutes.map((entry) => ({
      url: `${base}${entry.route}`,
      lastModified: now,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      ...(entry.images ? { images: entry.images } : {}),
    })),
    ...productRoutes,
    ...merchRoutes,
  ];
}
