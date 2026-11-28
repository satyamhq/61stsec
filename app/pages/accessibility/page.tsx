// ============================================================
// 61st Sec — Accessibility Statement (/pages/accessibility, §14.5) — 0 images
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
  title: '61st Sec: Accessibility — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Accessibility statement, keyboard navigation standards, and contact options for 61st Sec.',
  path: '/pages/accessibility',
});

export default function AccessibilityPage() {
  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'Accessibility — 61st Sec',
            description: 'Accessibility commitments and support information for 61st Sec.',
            path: '/pages/accessibility',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Accessibility', path: '/pages/accessibility' },
          ]),
        ]}
      />

      <div className="ld-container ld-section">
        <div className="max-w-[780px] space-y-6 bg-[#f4f1ea] border-[3px] border-[#000000] p-8 sm:p-10">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">ACCESSIBILITY</p>
          <h1 className="ld-h1-page text-[#000000]">ACCESSIBILITY STATEMENT</h1>
          <div className="space-y-5 text-[16px] text-[#151515] leading-[1.55]">
            <p>
              {SITE_CONFIG.brandName} is committed to making our digital storefront accessible to everyone ahead of and after Batch 1 launch.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">1. DESIGN STANDARDS</h2>
            <p>
              We design against high-contrast palettes, full keyboard navigation with visible gold focus outlines, semantic landmarks, descriptive alt text for every beverage image, and support for reduced-motion preferences.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">2. NEED ASSISTANCE?</h2>
            <p>
              If any page, button, or form creates a barrier, please reach out directly via{' '}
              <span className="font-mono font-bold text-[#000000]">{SITE_CONFIG.contactEmail}</span>{' '}
              or use our Contact page and we will assist you promptly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
