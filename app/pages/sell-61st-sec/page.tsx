// ============================================================
// 61st Sec — Page 10: Sell / Wholesale (/pages/sell-61st-sec)
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { WholesaleForm } from '@/components/forms/WholesaleForm';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Sell 61st Sec (Wholesale) — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    'Stock 61st Sec 0.0% alcohol non-alcoholic beer in your bar, café, gym, office, or bottle shop. Submit a wholesale inquiry before Batch 1 drops.',
  path: '/pages/sell-61st-sec',
  image: IMAGES.IMG_46.src,
  imageAlt: IMAGES.IMG_46.alt,
});

export default function SellWholesalePage() {
  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'Sell 61st Sec — Wholesale Trade Inquiries',
            description: 'Wholesale ordering and stockist onboarding for 61st Sec 0.0% non-alcoholic beer.',
            path: '/pages/sell-61st-sec',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Sell 61st Sec', path: '/pages/sell-61st-sec' },
          ]),
        ]}
      />

      <section className="ld-container ld-section space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[44px] items-center">
          <div className="space-y-4 max-w-[640px]">
            <ZeroBadge />
            <p className="ld-kicker text-[#8a6d35]">WHOLESALE TRADE</p>
            <h1 className="ld-h1-page text-[#000000]">SELL 61ST SEC</h1>
            <p className="ld-lead text-[#151515]">
              The beer that fits every fridge — 0.0% alcohol. Stock 61st Original, 61st Red, and 61st Frost in your bar, café, gym, office, or bottle shop.
            </p>
          </div>
          <div className="border-[3px] border-[#000000] bg-[#000000] overflow-hidden">
            <img
              src={IMAGES.IMG_46.src}
              alt={IMAGES.IMG_46.alt}
              className="w-full h-[320px] md:h-[400px] object-cover"
            />
          </div>
        </div>

        <WholesaleForm />
      </section>
    </div>
  );
}
