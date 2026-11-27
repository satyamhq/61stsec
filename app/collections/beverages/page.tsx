// ============================================================
// 61st Sec — Page 2: Drinks / Shop All (/collections/beverages)
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';

export const metadata: Metadata = {
  title: '61st Sec: Drinks — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    'Explore all 3 61st Sec 0.0% alcohol non-alcoholic beers: 61st Original, 61st Red, and 61st Frost.',
  alternates: { canonical: '/collections/beverages' },
};

export default function BeveragesPage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="mb-12 space-y-3">
          <ZeroBadge variant="gold" />
          <h1 className="font-display text-5xl sm:text-7xl uppercase tracking-wide text-white">
            DRINKS
          </h1>
          <p className="text-base sm:text-lg text-white/75 max-w-xl">
            Exactly three 0.0% alcohol non-alcoholic beers. All three are currently Out of Stock — pick your second and join the Notify Me list.
          </p>
        </div>

        {/* 3 Large Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group block border border-white/15 bg-[#111111] overflow-hidden hover:border-[#C9A227] transition-colors"
            >
              <div className="aspect-[4/3] bg-[#0A0A0A] overflow-hidden relative">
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
              <div className="p-6 space-y-2">
                <h2 className="font-display text-3xl uppercase text-white group-hover:text-[#C9A227] transition-colors">
                  {product.name}
                </h2>
                <p className="text-sm text-white/70">{product.style}</p>
                <p className="pt-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C9A227]">
                  View Drink &amp; Notify Me →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Email Signup Block */}
      <section className="bg-[#F4F1EA] text-[#111111] py-16 px-4 sm:px-6 border-t border-black/15">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <h2 className="font-display text-3xl sm:text-5xl uppercase">
            GET FIRST ACCESS TO ALL 3 DRINKS
          </h2>
          <p className="text-sm sm:text-base text-[#111111]/75">
            Drop your email and we&apos;ll shout the second Batch 1 goes live.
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
