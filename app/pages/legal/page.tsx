// ============================================================
// 61st Sec — Page 16a: Legal (/pages/legal) — 0 images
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
  title: '61st Sec: Legal Notice — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Legal notice and corporate information for 61st Sec 0.0% alcohol non-alcoholic beer.',
  path: '/pages/legal',
});

export default function LegalPage() {
  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'Legal Notice — 61st Sec',
            description: 'Corporate and legal notice for 61st Sec.',
            path: '/pages/legal',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Legal', path: '/pages/legal' },
          ]),
        ]}
      />

      <div className="ld-container ld-section">
        <div className="max-w-[780px] space-y-6 bg-[#f4f1ea] border-[3px] border-[#000000] p-8 sm:p-10">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">LEGAL INFORMATION</p>
          <h1 className="ld-h1-page text-[#000000]">LEGAL NOTICE</h1>
          <div className="space-y-4 text-[16px] text-[#151515] leading-[1.55]">
            <p>
              <strong>Brand:</strong> {SITE_CONFIG.brandName} ({SITE_CONFIG.category})
            </p>
            <p>
              <strong>Legal Entity:</strong> {SITE_CONFIG.legalName}
            </p>
            <p>
              <strong>Registered Address:</strong> {SITE_CONFIG.legalAddress}
            </p>
            <p>
              <strong>Contact Email:</strong> {SITE_CONFIG.contactEmail}
            </p>
            <p>
              All 61st Sec beverages are 0.0% alcohol non-alcoholic beer. Nothing on this site constitutes an offer for sale while all products are Out of Stock prior to Batch 1 launch.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 pt-4 border-t-[3px] border-[#000000] text-[14px] font-black uppercase tracking-[0.06em]">
            <Link href="/pages/privacy-policy" className="text-[#000000] hover:text-[#c9a227] underline decoration-2">
              Privacy Policy →
            </Link>
            <Link href="/pages/terms-and-conditions" className="text-[#000000] hover:text-[#c9a227] underline decoration-2">
              Terms &amp; Conditions →
            </Link>
            <Link href="/pages/accessibility" className="text-[#000000] hover:text-[#c9a227] underline decoration-2">
              Accessibility →
            </Link>
            <Link href="/pages/shipping-returns" className="text-[#000000] hover:text-[#c9a227] underline decoration-2">
              Shipping &amp; Returns →
            </Link>
            <Link href="/pages/refund-policy" className="text-[#000000] hover:text-[#c9a227] underline decoration-2">
              Refund Policy →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
