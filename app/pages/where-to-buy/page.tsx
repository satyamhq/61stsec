// ============================================================
// 61st Sec — Page 9: Store Locator (/pages/where-to-buy)
// Server Component with full SEO metadata + JSON-LD + Client UI
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { WhereToBuyClient } from '@/components/pages/WhereToBuyClient';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Where to Buy & Store Locator — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    'Find where to buy 61st Sec 0.0% alcohol non-alcoholic beer near you. Search retail stockists by postcode or flavour ahead of Batch 1 launch.',
  path: '/pages/where-to-buy',
  keywords: ['where to buy 61st Sec', 'non-alcoholic beer stockists', '0.0% beer near me'],
});

export default function WhereToBuyPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white py-14 sm:py-20 px-4 sm:px-6">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'Where to Buy 61st Sec — Store Locator',
            description: 'Locate retail stockists carrying 61st Sec 0.0% alcohol non-alcoholic beer.',
            path: '/pages/where-to-buy',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Where to Buy', path: '/pages/where-to-buy' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto space-y-10">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">WHERE TO BUY</span>
        </nav>

        <div className="space-y-4 border-b border-white/15 pb-8">
          <ZeroBadge variant="gold" />
          <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
            Find 61st Sec Here.
          </h1>
          <p className="text-base sm:text-lg text-white/75 max-w-xl font-slab">
            Search stockists by postcode, radius, or flavour. Launching in {SITE_CONFIG.country} first.
          </p>
        </div>

        <WhereToBuyClient />
      </div>
    </div>
  );
}
