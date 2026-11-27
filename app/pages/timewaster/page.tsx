// ============================================================
// 61st Sec — Page 12: Video Library (/pages/timewaster)
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { VIDEOS } from '@/data/videos';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = {
  title: '61st Sec: Timewaster — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Waste a minute. Find the 61st second. Watch 61st Sec films and shorts.',
  alternates: { canonical: '/pages/timewaster' },
};

export default function TimewasterPage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <ZeroBadge variant="gold" />
            <h1 className="font-display text-5xl sm:text-7xl uppercase leading-[0.95] text-white">
              WASTE A MINUTE. FIND THE 61ST SECOND.
            </h1>
            <p className="text-base text-white/75">
              Six upcoming 61st Sec films. Real YouTube links drop alongside Batch 1.
            </p>
          </div>
          <div className="aspect-video bg-[#111111] border border-white/15 overflow-hidden">
            <img
              src={IMAGES.IMG_38.src}
              alt={IMAGES.IMG_38.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 6 Video Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEOS.map((vid) => (
            <a
              key={vid.id}
              href={vid.href}
              className="group block border border-white/15 bg-[#111111] overflow-hidden hover:border-[#C9A227] transition-colors"
            >
              <div className="relative aspect-video bg-[#0A0A0A] overflow-hidden">
                <img
                  src={vid.thumbnail}
                  alt={vid.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/85 border border-white/20 text-[11px] font-mono text-[#C9A227]">
                  {vid.duration}
                </span>
              </div>
              <div className="p-4">
                <h2 className="font-display text-xl uppercase text-white group-hover:text-[#C9A227] transition-colors">
                  {vid.title}
                </h2>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
