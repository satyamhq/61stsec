// ============================================================
// 61st Sec — Sitemap (Generated from real route list + 3 products)
// ============================================================

import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS } from '@/data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    '',
    '/collections/beverages',
    '/collections/merch-store',
    '/pages/manifesto',
    '/pages/kill-plastic',
    '/pages/where-to-buy',
    '/pages/sell-61st-sec',
    '/pages/61st-club',
    '/pages/timewaster',
    '/pages/faq',
    '/pages/careers',
    '/pages/contact',
    '/pages/legal',
    '/pages/privacy-policy',
    '/pages/terms-and-conditions',
    '/account/login',
  ];

  const productRoutes = PRODUCTS.map((p) => `/products/${p.slug}`);

  return [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : route.startsWith('/products/') ? 0.9 : 0.7,
  }));
}
