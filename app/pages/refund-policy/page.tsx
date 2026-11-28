// ============================================================
// 61st Sec — Refund Policy (/pages/refund-policy, §14.5) — 0 images
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Refund Policy — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Refund and damaged-goods policy for 61st Sec non-alcoholic beer.',
  path: '/pages/refund-policy',
});

export default function RefundPolicyPage() {
  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'Refund Policy — 61st Sec',
            description: 'Refund Policy for 61st Sec 0.0% non-alcoholic beer.',
            path: '/pages/refund-policy',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Refund Policy', path: '/pages/refund-policy' },
          ]),
        ]}
      />

      <div className="ld-container ld-section">
        <div className="max-w-[780px] space-y-6 bg-[#f4f1ea] border-[3px] border-[#000000] p-8 sm:p-10">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">CUSTOMER CARE</p>
          <h1 className="ld-h1-page text-[#000000]">REFUND POLICY</h1>
          <div className="space-y-5 text-[16px] text-[#151515] leading-[1.55]">
            <h2 className="ld-h3 text-[#000000]">1. NO PRE-LAUNCH CHARGES</h2>
            <p>
              Because all 61st Sec beverages are currently Out of Stock, no purchases or payments are processed on this site today. Joining Notify Me or waitlists is always free.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">2. BATCH 1 DAMAGED OR INCORRECT ORDERS</h2>
            <p>
              Once Batch 1 orders launch in {SITE_CONFIG.country} ({SITE_CONFIG.currency}), full refund eligibility windows for transit-damaged cans or wrong-flavour shipments will be published here before checkout opens.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">3. CONTACT SUPPORT</h2>
            <p>
              Direct support email:{' '}
              <span className="font-mono font-bold text-[#000000]">{SITE_CONFIG.contactEmail}</span>. See also{' '}
              <Link href="/pages/shipping-returns" className="underline font-bold hover:text-[#8a6d35]">
                Shipping &amp; Returns
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
