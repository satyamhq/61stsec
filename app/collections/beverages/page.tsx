// ============================================================
// 61st Sec — Page 2: Drinks / Shop All (/collections/beverages)
// Strictly 3 non-alcoholic beers, no fake filters.
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { SITE_CONFIG } from '@/lib/site-config';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { TornEdge } from '@/components/brand/TornEdge';

export const metadata: Metadata = {
  title: '61st Sec: Drinks — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    'Explore all 3 61st Sec 0.0% alcohol non-alcoholic beers: 61st Original, 61st Red, and 61st Frost.',
  alternates: { canonical: '/collections/beverages' },
};

export default function BeveragesPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="mb-12 space-y-4 border-b border-white/15 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <ZeroBadge variant="gold" />
            <OutOfStockBadge />
          </div>
          <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
            Drinks
          </h1>
          <p className="text-base sm:text-xl text-white/75 max-w-2xl font-slab">
            Exactly three 0.0% alcohol non-alcoholic beers in {SITE_CONFIG.canSize} tallboy cans. Currently Out of Stock — inspect a can and join the Notify Me list.
          </p>
        </div>

        {/* 3 Large Liquid-Death-Style Category Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group flex flex-col border-2 border-white/20 bg-[#0C0C0C] overflow-hidden hover:border-[#CBA14F] transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_rgba(203,161,79,0.28)]"
            >
              <div className="aspect-[4/3] bg-[#050505] overflow-hidden relative border-b border-white/15">
                <img
                  src={product.tileImage.src}
                  alt={product.tileImage.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <ZeroBadge variant="dark" />
                  <OutOfStockBadge />
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-display text-xs tracking-[0.2em] text-[#CBA14F] mb-1">
                    {SITE_CONFIG.canSize} TALLBOY
                  </p>
                  <h2 className="font-gothic text-4xl text-white group-hover:text-[#CBA14F] transition-colors">
                    {product.name}
                  </h2>
                  <p className="text-sm text-white/70 mt-1">{product.style}</p>
                </div>
                <p className="pt-3 border-t border-white/10 font-display text-xs uppercase tracking-[0.2em] text-[#CBA14F]">
                  VIEW DRINK &amp; NOTIFY ME →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Email Signup Block (Antique Bone Paper) */}
      <section className="relative bg-ld-bone-grain text-[#111111]">
        <TornEdge fill="#F5F0E1" className="bg-[#050505]" />
        <div className="max-w-2xl mx-auto py-16 sm:py-20 px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-gothic text-4xl sm:text-6xl leading-[0.92]">
            Get First Access to All 3 Drinks
          </h2>
          <p className="text-sm sm:text-base text-[#111111]/80 font-slab">
            Drop your email and we&apos;ll shout the second Batch 1 goes live in {SITE_CONFIG.country}.
          </p>
          <NotifyMeForm
            formType="notify"
            buttonLabel="NOTIFY ME"
            placeholder="you@email.com"
            variant="light"
            className="max-w-md mx-auto pt-2"
          />
        </div>
      </section>
    </div>
  );
}
