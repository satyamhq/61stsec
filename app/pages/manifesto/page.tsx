// ============================================================
// 61st Sec — Page 7: About / Manifesto (/pages/manifesto)
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { VideoPosterBlock } from '@/components/home/VideoPosterBlock';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = {
  title: '61st Sec: About & Manifesto — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    'Why a 61st second? Why 0.0% alcohol non-alcoholic beer? Why an aluminium tallboy can? Read the 61st Sec manifesto.',
  alternates: { canonical: '/pages/manifesto' },
};

export default function ManifestoPage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* 1. ABOUT US + Poster */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
        <div className="space-y-3">
          <ZeroBadge variant="gold" />
          <h1 className="font-display text-5xl sm:text-7xl uppercase text-white">ABOUT US</h1>
          <p className="text-lg text-white/75 max-w-2xl">
            The 61st second doesn&apos;t exist. Drink it anyway.
          </p>
        </div>

        <VideoPosterBlock
          src={IMAGES.IMG_33.src}
          alt={IMAGES.IMG_33.alt}
          title="INSIDE THE 61ST SECOND"
        />
      </section>

      {/* 2. Manifesto Text */}
      <section className="bg-[#F4F1EA] text-[#111111] py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="font-display text-4xl sm:text-6xl uppercase leading-[0.95]">
            A MINUTE HAS 60 SECONDS. NOBODY SAID YOU HAD TO STOP THERE.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm sm:text-base text-[#111111]/85 leading-relaxed">
            <div className="space-y-2">
              <h3 className="font-display text-xl uppercase text-[#111111]">WHY A 61ST SECOND</h3>
              <p>
                Every calendar and every clock tells you when the minute ends. The 61st second is the extra beat you steal for yourself — no permission needed.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xl uppercase text-[#111111]">WHY 0.0% BEER</h3>
              <p>
                Real beer belongs at 2 pm, after a workout, at your desk, and at 1 am. Brewing at 0.0% alcohol means you get all the beer and keep all your tomorrow.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xl uppercase text-[#111111]">WHY A TALLBOY CAN</h3>
              <p>
                Aluminium chills faster, blocks light completely, and recycles infinitely without plastic waste. Plus, it looks like it means business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The 3 Drink Blocks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <h2 className="font-display text-3xl sm:text-5xl uppercase text-white mb-8">
          THE THREE DRINKS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} showDescription />
          ))}
        </div>
      </section>

      {/* 4. Story Photo */}
      <section className="bg-[#111111] border-t border-white/15 py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="aspect-[4/3] bg-[#0A0A0A] border border-white/15 overflow-hidden">
            <img
              src={IMAGES.IMG_34.src}
              alt={IMAGES.IMG_34.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227]">
              THE 61 WATCH
            </p>
            <h2 className="font-display text-3xl sm:text-5xl uppercase text-white">
              FROZEN PAST 60
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Our mark is the 61 Watch — a dial that refuses to reset at 60. No mascot, no gimmicks, just a reminder that 0.0% alcohol lets you own every extra second.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
