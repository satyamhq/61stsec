// ============================================================
// 61st Sec — Page 12: Video Library (/pages/timewaster)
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
import { TimewasterGrid } from '@/components/home/TimewasterGrid';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Timewaster — Brand Films & Shorts, 0.0% Alcohol',
  description: 'Waste a minute. Find the 61st second. Explore the 61st Sec film and video archive.',
  path: '/pages/timewaster',
  image: IMAGES.IMG_38.src,
  imageAlt: IMAGES.IMG_38.alt,
});

export default function TimewasterPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white">
      <JsonLd
        data={[
          getWebPageSchema({
            type: 'CollectionPage',
            name: '61st Sec Timewaster — Film & Video Archive',
            description: 'Six upcoming 61st Sec brand films and campaign shorts.',
            path: '/pages/timewaster',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Timewaster', path: '/pages/timewaster' },
          ]),
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-18 space-y-12">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">TIMEWASTER</span>
        </nav>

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
