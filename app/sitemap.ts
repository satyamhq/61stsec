// ============================================================
// 61st Sec — XML Sitemap + Google Image Sitemap
// Strictly lists active routes + exact 3 product URLs.
// ============================================================

import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/products';
import { IMAGES } from '@/data/images';
import { VIDEOS } from '@/data/videos';
import { absUrl, getSiteBase } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteBase();
  const now = new Date();

  const staticPages: {
    route: string;
    priority: number;
    changeFrequency: 'daily' | 'weekly' | 'monthly';
    images?: string[];
  }[] = [
    {
      route: '',
      priority: 1.0,
      changeFrequency: 'daily',
      images: [
        absUrl(IMAGES.IMG_04.src),
        absUrl(IMAGES.IMG_22.src),
        absUrl(IMAGES.IMG_23.src),
        absUrl(IMAGES.IMG_24.src),
        absUrl(IMAGES.IMG_20.src),
        absUrl(IMAGES.IMG_25.src),
      ],
    },
    {
      route: '/collections/beverages',
      priority: 0.95,
      changeFrequency: 'weekly',
      images: PRODUCTS.map((p) => absUrl(p.tileImage.src)),
    },
    {
      route: '/collections/merch-store',
      priority: 0.7,
      changeFrequency: 'weekly',
      images: [absUrl(IMAGES.IMG_32.src)],
    },
    {
      route: '/pages/manifesto',
      priority: 0.85,
      changeFrequency: 'monthly',
      images: [absUrl(IMAGES.IMG_33.src), absUrl(IMAGES.IMG_34.src)],
    },
    {
      route: '/pages/kill-plastic',
      priority: 0.8,
      changeFrequency: 'monthly',
      images: [absUrl(IMAGES.IMG_35.src), absUrl(IMAGES.IMG_36.src)],
    },
    {
      route: '/pages/where-to-buy',
      priority: 0.85,
      changeFrequency: 'weekly',
    },
    {
      route: '/pages/sell-61st-sec',
      priority: 0.8,
      changeFrequency: 'monthly',
      images: [absUrl(IMAGES.IMG_46.src)],
    },
    {
      route: '/pages/61st-club',
      priority: 0.8,
      changeFrequency: 'weekly',
      images: [absUrl(IMAGES.IMG_37.src)],
    },
    {
      route: '/pages/timewaster',
      priority: 0.75,
      changeFrequency: 'weekly',
      images: [absUrl(IMAGES.IMG_38.src), ...VIDEOS.map((v) => absUrl(v.thumbnail))],
    },
    {
      route: '/pages/faq',
      priority: 0.85,
      changeFrequency: 'weekly',
    },
    {
      route: '/pages/careers',
      priority: 0.6,
      changeFrequency: 'monthly',
      images: [absUrl(IMAGES.IMG_45.src), absUrl(IMAGES.IMG_21.src)],
    },
    {
      route: '/pages/contact',
      priority: 0.7,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/legal',
      priority: 0.3,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/privacy-policy',
      priority: 0.3,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/terms-and-conditions',
      priority: 0.3,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/accessibility',
      priority: 0.3,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/shipping-returns',
      priority: 0.4,
      changeFrequency: 'monthly',
    },
    {
      route: '/pages/refund-policy',
      priority: 0.4,
      changeFrequency: 'monthly',
    },
    {
      route: '/account/login',
      priority: 0.5,
      changeFrequency: 'monthly',
    },
  ];

  const productPages: MetadataRoute.Sitemap = PRODUCTS.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
    images: p.gallery.map((g) => absUrl(g.src)),
  }));

  return [
    ...staticPages.map((entry) => ({
      url: `${base}${entry.route}`,
      lastModified: now,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      ...(entry.images ? { images: entry.images } : {}),
    })),
    ...productPages,
  ];
}
