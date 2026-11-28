// ============================================================
// 61st Sec — Shipping & Returns (/pages/shipping-returns, §14.5) — 0 images
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS } from '@/data/products';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Shipping & Returns — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Pre-launch shipping schedules, regional availability, and return policy details for 61st Sec.',
  path: '/pages/shipping-returns',
});

export default function ShippingReturnsPage() {
  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'Shipping & Returns — 61st Sec',
            description: 'Shipping and returns guidelines for 61st Sec 0.0% alcohol non-alcoholic beer.',
            path: '/pages/shipping-returns',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Shipping & Returns', path: '/pages/shipping-returns' },
          ]),
        ]}
      />

      <div className="ld-container ld-section">
        <div className="max-w-[780px] space-y-6 bg-[#f4f1ea] border-[3px] border-[#000000] p-8 sm:p-10">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">FULFILMENT</p>
          <h1 className="ld-h1-page text-[#000000]">SHIPPING &amp; RETURNS</h1>
          <div className="space-y-5 text-[16px] text-[#151515] leading-[1.55]">
            <h2 className="ld-h3 text-[#000000]">1. CURRENT PRE-LAUNCH STATUS</h2>
            <p>
              All three 61st Sec non-alcoholic beer varieties (61st Original, 61st Red, and 61st Frost) are currently <strong>Out of Stock</strong> (0 in stock). No orders are accepted or shipped ahead of Batch 1.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">2. LAUNCH MARKET &amp; CURRENCY</h2>
            <p>
              Batch 1 launches in <strong>{SITE_CONFIG.country}</strong> first, with all retail prices listed in <strong>{SITE_CONFIG.currency}</strong> (listed at{' '}
              {PRODUCTS[0].price !== null
                ? `${SITE_CONFIG.currencySymbol}${PRODUCTS[0].price.toFixed(2)}`
                : PRODUCTS[0].pricePlaceholder}{' '}
              per {SITE_CONFIG.canSize} tallboy can).
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">3. SHIPPING WINDOWS &amp; RETURNS</h2>
            <p>
              Exact delivery zones, carrier timeframes, and damaged-transit replacement procedures will publish when Batch 1 opens for sale.
            </p>
            <p>
              Questions? Contact{' '}
              <span className="font-mono font-bold text-[#000000]">{SITE_CONFIG.contactEmail}</span>{' '}
              or view our{' '}
              <Link href="/pages/refund-policy" className="underline font-bold hover:text-[#8a6d35]">
                Refund Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
