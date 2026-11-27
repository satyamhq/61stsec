// ============================================================
// 61st Sec — Page 8: Sustainability (/pages/kill-plastic)
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { VideoPosterBlock } from '@/components/home/VideoPosterBlock';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = {
  title: '61st Sec: Kill Plastic — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Why 61st Sec brews in aluminium tallboy cans instead of plastic bottles.',
  alternates: { canonical: '/pages/kill-plastic' },
};

export default function KillPlasticPage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* 1. Hero Graphic */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
        <div className="space-y-3">
          <ZeroBadge variant="gold" />
          <h1 className="font-display text-5xl sm:text-7xl uppercase text-white">
            KILL PLASTIC. CAN EVERYTHING.
          </h1>
          <p className="text-base sm:text-lg text-white/75 max-w-2xl">
            Aluminium cans instead of single-use plastic bottles. Better for the beer, better for the planet.
          </p>
        </div>

        <div className="aspect-video bg-[#111111] border border-white/15 overflow-hidden">
          <img
            src={IMAGES.IMG_35.src}
            alt={IMAGES.IMG_35.alt}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. Why Cans Not Plastic Bottles + Video Slot */}
      <section className="bg-[#F4F1EA] text-[#111111] py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl uppercase">
              WHY CANS, NOT PLASTIC BOTTLES
            </h2>
            <p className="text-base text-[#111111]/85 leading-relaxed">
              Plastic bottles leak flavour, let light ruin the brew, and pile up in landfills for centuries. Aluminium tallboy cans chill fast, seal tight, and can be recycled back into new cans again and again.
            </p>
          </div>
          <VideoPosterBlock
            src={IMAGES.IMG_26.src}
            alt={IMAGES.IMG_26.alt}
            title="KILL PLASTIC FILM"
          />
        </div>
      </section>

      {/* 3. Recycling Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="aspect-[4/3] bg-[#111111] border border-white/15 overflow-hidden">
          <img
            src={IMAGES.IMG_36.src}
            alt={IMAGES.IMG_36.alt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-4">
          <h2 className="font-display text-3xl sm:text-5xl uppercase text-white">
            INFINITELY RECYCLABLE ALUMINIUM
          </h2>
          <p className="text-base text-white/75 leading-relaxed">
            Every 61st Sec tallboy can is built to go straight back into the recycling loop — from your fridge to the bin to the next batch.
          </p>
        </div>
      </section>

      {/* 4. Brand Commitment Section */}
      <section className="bg-[#111111] border-t border-white/15 py-16 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227]">
            OUR COMMITMENT
          </p>
          <h2 className="font-display text-3xl sm:text-5xl uppercase text-white">
            BATCH 1 SUSTAINABILITY PLEDGE
          </h2>
          <p className="text-base text-white/75">
            Our full commitment drops with the first batch.
          </p>
        </div>
      </section>
    </div>
  );
}
