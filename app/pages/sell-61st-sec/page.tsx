// ============================================================
// 61st Sec — Page 10: Sell / Wholesale (/pages/sell-61st-sec)
// Liquid Death "Sell Liquid Death" Wholesale Page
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

const VENUE_PERKS = [
  { tag: '0.0% ALCOHOL', title: 'NO LIQUOR LICENCE NEEDED', desc: 'Stock in gyms, studios, barbershops, cafés, offices, and venues.' },
  { tag: '3 CORE SKUS', title: 'ORIGINAL · RED · FROST', desc: 'Lager, amber, and ice wheat styles in tallboy aluminium cans.' },
  { tag: 'BATCH 1 PRIORITY', title: 'EARLY TRADE ACCESS', desc: 'Submit your venue now to get first wholesale allocation.' },
];

export default function SellWholesalePage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <ZeroBadge variant="gold" />
            <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
              Sell 61st Sec
            </h1>
            <p className="text-base sm:text-xl text-white/80 leading-relaxed font-slab">
              The beer that fits every fridge — 0.0% alcohol. Stock 61st Original, 61st Red, and 61st Frost in your bar, café, gym, office, or bottle shop.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-video bg-[#0C0C0C] border-2 border-[#CBA14F]/50 shadow-[8px_8px_0_rgba(203,161,79,0.2)] overflow-hidden">
            <img
              src={IMAGES.IMG_46.src}
              alt={IMAGES.IMG_46.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Trade Highlights Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VENUE_PERKS.map((perk) => (
            <div key={perk.title} className="p-5 bg-[#0D0D0D] border-2 border-white/15 space-y-2">
              <p className="font-display text-[11px] tracking-[0.2em] text-[#CBA14F]">{perk.tag}</p>
              <h2 className="font-display text-xl text-white">{perk.title}</h2>
              <p className="text-xs sm:text-sm text-white/70">{perk.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl">
          <WholesaleForm />
        </div>
      </section>
    </div>
  );
}
