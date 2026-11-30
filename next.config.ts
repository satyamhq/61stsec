import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/pages/store-locator',
        destination: '/pages/where-to-buy',
        permanent: true,
      },
      {
        source: '/pages/about',
        destination: '/pages/manifesto',
        permanent: true,
      },
      {
        source: '/collections/merch',
        destination: '/collections/merch-store',
        permanent: true,
      },
      {
        source: '/pages/contact',
        destination: '/pages/summon-us',
        permanent: true,
      },
      {
        source: '/search',
        destination: '/',
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          { key: 'X-Robots-Tag', value: 'all' },
        ],
      },
    ];
  },
};

export default nextConfig;
