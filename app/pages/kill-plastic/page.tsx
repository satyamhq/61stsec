// ============================================================
// 61st Sec — Page 8: Sustainability (/pages/kill-plastic)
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
import { VideoPosterBlock } from '@/components/home/VideoPosterBlock';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Kill Plastic — Aluminium Sustainability, 0.0% Alcohol',
  description:
    'Why 61st Sec brews 0.0% alcohol non-alcoholic beer in infinitely recyclable aluminium tallboy cans instead of single-use plastic bottles.',
  path: '/pages/kill-plastic',
  image: IMAGES.IMG_35.src,
  imageAlt: IMAGES.IMG_35.alt,
});

export default function KillPlasticPage() {
  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            type: 'AboutPage',
            name: 'Kill Plastic. Can Everything. — 61st Sec Sustainability',
            description: 'Why 61st Sec uses infinitely recyclable aluminium tallboy cans instead of plastic bottles.',
            path: '/pages/kill-plastic',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Kill Plastic', path: '/pages/kill-plastic' },
          ]),
        ]}
      />

      <section className="ld-container ld-section space-y-10">
        <div className="space-y-4 max-w-[640px]">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">SUSTAINABILITY MISSION</p>
          <h1 className="ld-h1-page text-[#000000]">KILL PLASTIC. CAN EVERYTHING.</h1>
          <p className="ld-lead text-[#151515]">
            Aluminium tallboy cans instead of single-use plastic bottles. Better for the beer, better for the planet.
          </p>
        </div>

        <div className="border-[3px] border-[#000000] bg-[#000000] overflow-hidden">
          <img
            src={IMAGES.IMG_35.src}
            alt={IMAGES.IMG_35.alt}
            className="w-full h-[380px] md:h-[520px] object-cover"
          />
        </div>
      </section>

      <section className="bg-[#f4f1ea] text-[#0a0a0a] ld-section border-y-[3px] border-[#000000]">
        <div className="ld-container grid grid-cols-1 lg:grid-cols-2 gap-[44px] items-center">
          <div className="space-y-4 max-w-[640px]">
            <p className="ld-kicker text-[#8a6d35]">ALUMINIUM OVER PLASTIC</p>
            <h2 className="ld-h2 text-[#000000]">WHY CANS, NOT PLASTIC BOTTLES</h2>
            <p className="ld-lead text-[#151515]">
              Plastic bottles leak flavour, let UV light ruin the brew, and pile up in landfills for centuries. Aluminium tallboy cans chill fast, seal tight, and recycle endlessly.
            </p>
          </div>
          <VideoPosterBlock
            src={IMAGES.IMG_26.src}
            alt={IMAGES.IMG_26.alt}
            title="KILL PLASTIC FILM"
          />
        </div>
      </section>

      <section className="bg-[#ffffff] text-[#0a0a0a] ld-section">
        <div className="ld-container grid grid-cols-1 lg:grid-cols-2 gap-[44px] items-center">
          <div className="border-[3px] border-[#000000] bg-[#000000] overflow-hidden">
            <img
              src={IMAGES.IMG_36.src}
              alt={IMAGES.IMG_36.alt}
              loading="lazy"
              className="w-full h-[360px] object-cover"
            />
          </div>
          <div className="space-y-5 max-w-[640px]">
            <p className="ld-kicker text-[#8a6d35]">CLOSED LOOP METAL</p>
            <h2 className="ld-h2 text-[#000000]">INFINITELY RECYCLABLE ALUMINIUM</h2>
            <p className="ld-lead text-[#151515]">
              Every 61st Sec tallboy can is built to go straight back into the recycling loop from your fridge to the next cold batch.
            </p>
            <Link href="/collections/beverages" className="btn-primary">
              EXPLORE THE 3 DRINKS →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
