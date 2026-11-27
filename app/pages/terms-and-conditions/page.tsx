// ============================================================
// 61st Sec — Page 16c: Terms & Conditions (/pages/terms-and-conditions) — 0 images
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
  title: '61st Sec: Terms & Conditions — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Plain-language Terms and Conditions governing 61st Sec non-alcoholic beer pre-launch website.',
  path: '/pages/terms-and-conditions',
});

export default function TermsPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white py-12 sm:py-18 px-4 sm:px-6">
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

      <div className="max-w-3xl mx-auto space-y-6 border-2 border-white/15 bg-[#0A0A0A] p-8 sm:p-10">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">TERMS &amp; CONDITIONS</span>
        </nav>

        <ZeroBadge variant="gold" />
        <h1 className="font-gothic text-5xl sm:text-7xl text-white">Terms &amp; Conditions</h1>
        <div className="space-y-4 text-sm sm:text-base text-white/80 leading-relaxed font-slab">
          <p>
            These Terms &amp; Conditions govern your use of the {SITE_CONFIG.brandName} website operated by {SITE_CONFIG.legalName} ({SITE_CONFIG.legalAddress}).
          </p>
          <h2 className="font-display text-2xl uppercase text-[#CBA14F] pt-2">1. NON-ALCOHOLIC PRODUCT</h2>
          <p>
            61st Sec is a 0.0% alcohol non-alcoholic beer. No alcohol is sold on this site.
          </p>
          <h2 className="font-display text-2xl uppercase text-[#CBA14F] pt-2">2. PRE-LAUNCH AVAILABILITY</h2>
          <p>
            All products shown on this site are currently Out of Stock. Joining a Notify Me list does not reserve inventory or create a binding purchase contract.
          </p>
          <h2 className="font-display text-2xl uppercase text-[#CBA14F] pt-2">3. INTELLECTUAL PROPERTY</h2>
          <p>
            All 61st Sec trademarks, the 61 Watch symbol, copy, and imagery belong to {SITE_CONFIG.legalName}.
          </p>
          <h2 className="font-display text-2xl uppercase text-[#CBA14F] pt-2">4. CONTACT</h2>
          <p>
            Questions about these terms can be sent to {SITE_CONFIG.contactEmail}.
          </p>
        </div>
      </div>
    </div>
  );
}
