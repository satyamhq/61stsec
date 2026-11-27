// ============================================================
// 61st Sec — Page 10: Sell / Wholesale (/pages/sell-61st-sec)
// ============================================================

import Link from 'next/link';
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

const VENUE_PERKS = [
  { tag: '0.0% ALCOHOL', title: 'NO LIQUOR LICENCE NEEDED', desc: 'Stock in gyms, studios, barbershops, cafés, offices, and venues.' },
  { tag: '3 CORE SKUS', title: 'ORIGINAL · RED · FROST', desc: 'Lager, amber, and ice wheat styles in tallboy aluminium cans.' },
  { tag: 'BATCH 1 PRIORITY', title: 'EARLY TRADE ACCESS', desc: 'Submit your venue now to get first wholesale allocation.' },
];

export default function SellWholesalePage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white">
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-18 space-y-12">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">SELL 61ST SEC</span>
        </nav>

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
