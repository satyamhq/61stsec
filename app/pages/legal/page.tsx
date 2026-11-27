// ============================================================
// 61st Sec — Page 16a: Legal (/pages/legal) — 0 images
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = {
  title: '61st Sec: Legal — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Legal notice and corporate information for 61st Sec non-alcoholic beer.',
  alternates: { canonical: '/pages/legal' },
};

export default function LegalPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8 border-2 border-white/15 bg-[#0A0A0A] p-8 sm:p-10">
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
