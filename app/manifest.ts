// ============================================================
// 61st Sec — Web App Manifest (/manifest.webmanifest)
// Complete favicon icon set generated from watch-icon.svg (§1C)
// ============================================================

import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — Non-Alcoholic Beer (0.0% Alcohol)`,
    short_name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/assets/logo/watch-icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
