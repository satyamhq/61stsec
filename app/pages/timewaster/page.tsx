// ============================================================
// 61st Sec — Page 12: Timewaster Video Library (/pages/timewaster)
// ============================================================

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
    <div className="bg-[#ffffff] text-[#0a0a0a]">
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

      <section className="ld-container ld-section space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[44px] items-center">
          <div className="space-y-4 max-w-[640px]">
            <ZeroBadge />
            <p className="ld-kicker text-[#8a6d35]">61ST SEC CINEMA</p>
            <h1 className="ld-h1-page text-[#000000]">
              WASTE A MINUTE. FIND THE 61ST SECOND.
            </h1>
            <p className="ld-lead text-[#151515]">
              Six upcoming 61st Sec films and shorts. Click any card to preview — full reels drop alongside Batch 1.
            </p>
          </div>
          <div className="border-[3px] border-[#000000] bg-[#000000] overflow-hidden">
            <img
              src={IMAGES.IMG_38.src}
              alt={IMAGES.IMG_38.alt}
              className="w-full h-[320px] md:h-[400px] object-cover"
            />
          </div>
        </div>

        <TimewasterGrid />
      </section>
    </div>
  );
}
