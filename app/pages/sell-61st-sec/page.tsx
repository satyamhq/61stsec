// ============================================================
// 61st Sec — Page 10: Sell / Wholesale (/pages/sell-61st-sec)
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { WholesaleForm } from '@/components/forms/WholesaleForm';

export const metadata: Metadata = {
  title: '61st Sec: Sell 61st Sec — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Stock 61st Sec 0.0% alcohol non-alcoholic beer in your bar, café, gym, office, or store.',
  alternates: { canonical: '/pages/sell-61st-sec' },
};

export default function SellWholesalePage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <ZeroBadge variant="gold" />
            <h1 className="font-display text-5xl sm:text-7xl uppercase leading-[0.95] text-white">
              SELL 61ST SEC
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              The beer that fits every venue — 0.0% alcohol. Stock 61st Original, 61st Red, and 61st Frost in your bar, café, gym, office, or bottle shop.
            </p>
          </div>
          <div className="aspect-video bg-[#111111] border border-white/15 overflow-hidden">
            <img
              src={IMAGES.IMG_46.src}
              alt={IMAGES.IMG_46.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="max-w-3xl">
          <WholesaleForm />
        </div>
      </section>
    </div>
  );
}
