// ============================================================
// 61st Sec — Web App Manifest (/manifest.webmanifest)
// ============================================================

import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { IMAGES } from '@/data/images';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — Non-Alcoholic Beer (0.0% Alcohol)`,
    short_name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#050505',
    icons: [
      {
        src: IMAGES.IMG_03.src,
        sizes: '512x512',
        type: 'image/webp',
      },
    ],
  };
}
