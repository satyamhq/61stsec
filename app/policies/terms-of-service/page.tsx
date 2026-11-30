import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service | 61st Sec — Sparkling Energy',
  description: 'Terms and Conditions for using https://61stsec.com.',
  path: '/policies/terms-of-service',
});

export default function TermsOfServicePage() {
  return (
    <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
      <div className="ld-container max-w-[820px] space-y-6">
        <p className="ld-kicker">LEGAL</p>
        <h1 className="ld-h1-page">TERMS OF SERVICE</h1>
        <p className="text-[14px] text-[#6b6b6b]">Effective Date: 30 November 2026</p>

        <div className="space-y-5 text-[16.5px] leading-[1.6] text-[#151515] border-t-[3px] border-[#000000] pt-6">
          <p>
            By accessing <strong>https://61stsec.com</strong>, you agree to these Terms of Service for 61st Sec Sparkling Energy.
          </p>
          <h2 className="ld-h3 pt-2">1. PRODUCT &amp; CAFFEINE NOTICE</h2>
          <p>
            61st Sec is a sparkling energy beverage sold in 12 fl. oz. (355 ml) cans. {SITE_CONFIG.caffeineNote} {SITE_CONFIG.varianceNote}.
          </p>
          <h2 className="ld-h3 pt-2">2. INTELLECTUAL PROPERTY</h2>
          <p>
            All 61st Sec trademarks, blackletter wordmarks, can artwork, and product names (Blood Zero, Tropical Terror, Subliminal Lime, Orange Horror) belong exclusively to 61st Sec.
          </p>
          <h2 className="ld-h3 pt-2">3. PRE-LAUNCH LISTS &amp; PLACEHOLDER AVAILABILITY</h2>
          <p>
            Waitlist forms, Country Club signups, and store locator pages provide launch status updates and do not constitute binding purchase contracts until storefront checkout is live.
          </p>
          <h2 className="ld-h3 pt-2">4. CONTACT</h2>
          <p>
            Questions regarding these terms may be sent to{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline font-bold">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
