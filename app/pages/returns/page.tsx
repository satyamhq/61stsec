import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Merch Returns & Exchanges | 61st Sec — Sparkling Energy',
  description:
    'Returns and exchanges policy for 61st Sec merch and orders. Support available via drink@61stsec.com.',
  path: '/pages/returns',
});

export default function ReturnsPage() {
  return (
    <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
      <div className="ld-container max-w-[820px] space-y-6">
        <p className="ld-kicker">STORE INFORMATION</p>
        <h1 className="ld-h1-page">MERCH RETURNS &amp; EXCHANGES</h1>
        <div className="space-y-4 text-[17px] leading-[1.6] text-[#151515] border-t-[3px] border-[#000000] pt-6">
          <p>
            <strong>Returns and exchanges open alongside storefront orders at launch.</strong>
          </p>
          <p>
            Once merch sales go live, unworn and unwashed apparel and accessories will be eligible for return or exchange guidance displayed at checkout.
          </p>
          <p>
            If an order ever arrives damaged or incorrect once shipping begins, email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline font-bold">
              {SITE_CONFIG.email}
            </a>{' '}
            and our support team will assist you directly.
          </p>
        </div>
      </div>
    </section>
  );
}
