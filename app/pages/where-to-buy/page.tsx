// ============================================================
// 61st Sec — Page 9: Store Locator (/pages/where-to-buy)
// ============================================================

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
    <div className="bg-[#ffffff] text-[#0a0a0a]">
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

      <section className="ld-container ld-section space-y-10">
        <div className="space-y-4 max-w-[640px]">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">STORE LOCATOR</p>
          <h1 className="ld-h1-page text-[#000000]">FIND 61ST SEC HERE.</h1>
          <p className="ld-lead text-[#151515]">
            Search stockists by postcode, radius, or flavour. Launching in {SITE_CONFIG.country} first.
          </p>
        </div>

        <WhereToBuyClient />
      </section>
    </div>
  );
}
