import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Shipping | 61st Sec — Sparkling Energy',
  description:
    'Shipping information for 61st Sec Sparkling Energy and Merch. Shipping opens at launch with rates shown at checkout.',
  path: '/pages/shipping',
});

export default function ShippingPage() {
  return (
    <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
      <div className="ld-container max-w-[820px] space-y-6">
        <p className="ld-kicker">STORE INFORMATION</p>
        <h1 className="ld-h1-page">SHIPPING</h1>
        <div className="space-y-4 text-[17px] leading-[1.6] text-[#151515] border-t-[3px] border-[#000000] pt-6">
          <p>
            <strong>Shipping opens at launch; rates shown at checkout.</strong>
          </p>
          <p>
            61st Sec Sparkling Energy (12 fl. oz. / 355 ml cans) and Batch 1 merch are preparing for storefront launch. Full carrier options, delivery timelines, and shipping rates will be displayed clearly at checkout once orders go live.
          </p>
          <p>
            In the meantime, join the{' '}
            <Link href="/pages/country-club" className="underline font-bold">
              Country Club waitlist
            </Link>{' '}
            for launch notices or contact{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline font-bold">
              {SITE_CONFIG.email}
            </a>{' '}
            with any questions.
          </p>
        </div>
      </div>
    </section>
  );
}
