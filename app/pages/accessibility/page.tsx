import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Accessibility | 61st Sec — Sparkling Energy',
  description:
    'Accessibility commitment for 61st Sec at https://61stsec.com. Report accessibility barriers to drink@61stsec.com.',
  path: '/pages/accessibility',
});

export default function AccessibilityPage() {
  return (
    <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
      <div className="ld-container max-w-[820px] space-y-6">
        <p className="ld-kicker">WEB ACCESSIBILITY</p>
        <h1 className="ld-h1-page">ACCESSIBILITY</h1>
        <div className="space-y-4 text-[17px] leading-[1.6] text-[#151515] border-t-[3px] border-[#000000] pt-6">
          <p>
            61st Sec is committed to making <strong>https://61stsec.com</strong> accessible to everyone, including people using keyboard navigation, screen readers, and reduced-motion preferences.
          </p>
          <p>
            We target WCAG 2.1 Level AA standards across navigation, product pages, forms, contrast ratios, and interactive drawers.
          </p>
          <p>
            If you encounter any difficulty accessing any part of this website, please email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline font-bold">
              {SITE_CONFIG.email}
            </a>{' '}
            and let us know how we can help.
          </p>
        </div>
      </div>
    </section>
  );
}
