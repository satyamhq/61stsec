// ============================================================
// 61st Sec — Page 12: Video Library (/pages/timewaster)
// Liquid Death "Timewaster 5000" Retro Broadcast TV Hub
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { TimewasterGrid } from '@/components/home/TimewasterGrid';

export const metadata: Metadata = {
  title: '61st Sec: Timewaster — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Waste a minute. Find the 61st second. Watch 61st Sec films and shorts.',
  alternates: { canonical: '/pages/timewaster' },
};

export default function TimewasterPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-white/15 pb-12">
          <div className="lg:col-span-6 space-y-4">
            <ZeroBadge variant="gold" />
            <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
              Waste a Minute. Find the 61st Second.
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-slab">
              Six upcoming 61st Sec films and shorts. Click any reel to preview the broadcast slate — full YouTube drops arrive with Batch 1.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-video bg-[#0C0C0C] border-2 border-[#CBA14F]/50 shadow-[8px_8px_0_rgba(203,161,79,0.2)] overflow-hidden">
            <img
              src={IMAGES.IMG_38.src}
              alt={IMAGES.IMG_38.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <TimewasterGrid />
      </section>
    </div>
  );
}
