// ============================================================
// 61st Sec — Page 16c: Terms & Conditions (/pages/terms-and-conditions) — 0 images
// ============================================================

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
  title: '61st Sec: Terms & Conditions — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Plain-language Terms and Conditions governing 61st Sec non-alcoholic beer pre-launch website.',
  path: '/pages/terms-and-conditions',
});

export default function TermsPage() {
  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'Terms & Conditions — 61st Sec',
            description: 'Terms and Conditions for the 61st Sec website.',
            path: '/pages/terms-and-conditions',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Terms & Conditions', path: '/pages/terms-and-conditions' },
          ]),
        ]}
      />

      <div className="ld-container ld-section">
        <div className="max-w-[780px] space-y-6 bg-[#f4f1ea] border-[3px] border-[#000000] p-8 sm:p-10">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">LEGAL TERMS</p>
          <h1 className="ld-h1-page text-[#000000]">TERMS &amp; CONDITIONS</h1>
          <div className="space-y-5 text-[16px] text-[#151515] leading-[1.55]">
            <p>
              These Terms &amp; Conditions govern your use of the {SITE_CONFIG.brandName} website operated by {SITE_CONFIG.legalName} ({SITE_CONFIG.legalAddress}).
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">1. NON-ALCOHOLIC PRODUCT</h2>
            <p>
              61st Sec is a 0.0% alcohol non-alcoholic beer. No alcohol is sold on this site.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">2. PRE-LAUNCH AVAILABILITY</h2>
            <p>
              All products shown on this site are currently Out of Stock. Joining a Notify Me list does not reserve inventory or create a binding purchase contract.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">3. INTELLECTUAL PROPERTY</h2>
            <p>
              All 61st Sec trademarks, the 61st Sec wordmark, copy, and imagery belong to {SITE_CONFIG.legalName}.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">4. CONTACT</h2>
            <p>
              Questions about these terms can be sent to {SITE_CONFIG.contactEmail}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
