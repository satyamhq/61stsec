import type { NextConfig } from 'next';
import fs from 'node:fs';
import path from 'node:path';

const siteConfigSource = fs.readFileSync(
  path.join(process.cwd(), 'lib', 'site-config.ts'),
  'utf8'
);
const beverageOnsiteEnabled = /BEVERAGE_ONSITE_SALES:\s*true/.test(siteConfigSource);

const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  webpack(config) {
    if (!beverageOnsiteEnabled) {
      const stubPath = path.join(
        process.cwd(),
        'components',
        'products',
        'BeverageOnsiteStub.tsx'
      );
      const realPath = path.join(
        process.cwd(),
        'components',
        'products',
        'BeverageOnsitePurchase.tsx'
      );
      const realPathNoExt = path.join(
        process.cwd(),
        'components',
        'products',
        'BeverageOnsitePurchase'
      );
      config.resolve.alias[realPath] = stubPath;
      config.resolve.alias[realPathNoExt] = stubPath;
      config.resolve.alias['@/components/products/BeverageOnsitePurchase'] = stubPath;
    }
    return config;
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
          { key: 'Content-Security-Policy', value: cspDirectives },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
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
