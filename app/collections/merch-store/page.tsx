// ============================================================
// 61st Sec — Page 6: Merch Coming Soon (/collections/merch-store)
// Zero purchasable merch products at launch (Hard Rule §2.3 & §3).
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
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { TornEdge } from '@/components/brand/TornEdge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Merch Coming Soon — Non-Alcoholic Beer, 0.0% Alcohol',
  description: '61st Sec merch is not dropped yet. Join the waitlist to be notified when official 61 Watch apparel and glassware launch.',
  path: '/collections/merch-store',
  image: IMAGES.IMG_32.src,
  imageAlt: IMAGES.IMG_32.alt,
});

const FUTURE_DROPS = [
  { tag: 'APPAREL', title: 'TEES & HOODIES', status: 'LOCKED UNTIL AFTER BATCH 1' },
  { tag: 'HEADWEAR', title: '61 WATCH CAPS', status: 'LOCKED UNTIL AFTER BATCH 1' },
  { tag: 'DRINKWARE', title: 'KOOZIES & PINT GLASSES', status: 'LOCKED UNTIL AFTER BATCH 1' },
  { tag: 'OBJECTS', title: '61 WATCH HARDWARE', status: 'LOCKED UNTIL AFTER BATCH 1' },
];

export default function MerchStorePage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white">
      <JsonLd
        data={[
          getWebPageSchema({
            type: 'CollectionPage',
            name: '61st Sec Merch — Coming Soon',
            description: '61st Sec merchandise drop waitlist ahead of launch.',
            path: '/collections/merch-store',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Merch', path: '/collections/merch-store' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">MERCH</span>
        </nav>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 aspect-video bg-[#0C0C0C] border-2 border-[#CBA14F]/50 shadow-[8px_8px_0_rgba(203,161,79,0.2)] overflow-hidden">
          <img
            src={IMAGES.IMG_32.src}
            alt={IMAGES.IMG_32.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-3">
            <ZeroBadge variant="gold" />
            <span className="px-3 py-1 border-2 border-white/25 font-display text-xs tracking-[0.18em] text-white/75">
              COMING SOON
            </span>
          </div>
          <h1 className="font-gothic text-5xl sm:text-7xl leading-[0.9] text-white">
            Merch. Also living in the 61st second.
          </h1>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed font-slab">
            Not dropped yet. Zero merch products exist at launch — we are focused on getting the 0.0% alcohol beer into tallboy cans first.
          </p>
          <div className="p-5 bg-[#0E0E0E] border-2 border-[#CBA14F] space-y-2.5">
            <p className="font-display text-xs uppercase tracking-[0.2em] text-[#CBA14F]">
              TELL ME WHEN MERCH DROPS
            </p>
            <NotifyMeForm
              formType="merch"
              buttonLabel="TELL ME WHEN MERCH DROPS"
              placeholder="you@email.com"
            />
          </div>
        </div>
      </section>

      <section className="relative bg-ld-bone-grain text-[#111111]">
        <TornEdge fill="#F5F0E1" className="bg-[#050505]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
          <p className="font-display text-xs font-bold tracking-[0.22em] text-[#8E1F1F] mb-6">
            FUTURE MERCH ARCHIVE · CURRENTLY 0 ITEMS FOR SALE
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FUTURE_DROPS.map((item) => (
              <div
                key={item.title}
                className="p-6 bg-[#0A0A0A] text-white border-2 border-[#0A0A0A] shadow-[5px_5px_0_#CBA14F] space-y-2"
              >
                <p className="font-display text-[11px] tracking-[0.2em] text-[#CBA14F]">{item.tag}</p>
                <h2 className="font-display text-2xl text-white">{item.title}</h2>
                <p className="font-mono text-[11px] text-white/55 pt-2 border-t border-white/15">
                  {item.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
