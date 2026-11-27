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
    <div className="bg-[#050505] bg-ld-grain text-white py-12 sm:py-18 px-4 sm:px-6">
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

      <div className="max-w-3xl mx-auto space-y-8 border-2 border-white/15 bg-[#0A0A0A] p-8 sm:p-10">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">LEGAL</span>
        </nav>

        <ZeroBadge variant="gold" />
        <h1 className="font-gothic text-5xl sm:text-7xl text-white">Legal Notice</h1>
        <div className="space-y-4 text-sm sm:text-base text-white/80 leading-relaxed font-slab">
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
        <div className="flex gap-5 pt-4 border-t border-white/15 font-display text-xs uppercase tracking-[0.18em]">
          <Link href="/pages/privacy-policy" className="text-[#CBA14F] hover:text-white">
            Privacy Policy →
          </Link>
          <Link href="/pages/terms-and-conditions" className="text-[#CBA14F] hover:text-white">
            Terms &amp; Conditions →
          </Link>
        </div>
      </div>
    </div>
  );
}
