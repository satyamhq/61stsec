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
import { TornEdge } from '@/components/brand/TornEdge';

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
    <div className="bg-[#050505] bg-ld-grain text-white">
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

      {/* 1. Hero Graphic */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-18 space-y-8">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">KILL PLASTIC</span>
        </nav>

        <div className="space-y-4">
          <ZeroBadge variant="gold" />
          <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
            Kill Plastic. Can Everything.
          </h1>
          <p className="text-base sm:text-xl text-white/80 max-w-2xl font-slab">
            Aluminium cans instead of single-use plastic bottles. Better for the beer, better for the planet.
          </p>
        </div>

        <div className="aspect-video bg-[#0C0C0C] border-2 border-[#CBA14F]/50 shadow-[8px_8px_0_rgba(203,161,79,0.2)] overflow-hidden">
          <img
            src={IMAGES.IMG_35.src}
            alt={IMAGES.IMG_35.alt}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. Why Cans Not Plastic Bottles + Video Slot (Antique Bone Paper) */}
      <section className="relative bg-ld-bone-grain text-[#111111]">
        <TornEdge fill="#F5F0E1" className="bg-[#050505]" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <p className="font-display text-xs font-bold tracking-[0.24em] text-[#8E1F1F]">
              ALUMINIUM OVER PLASTIC
            </p>
            <h2 className="font-gothic text-5xl sm:text-6xl leading-[0.92] text-[#0A0A0A]">
              Why Cans, Not Plastic Bottles
            </h2>
            <p className="text-base text-[#111111]/85 leading-relaxed font-slab">
              Plastic bottles leak flavour, let UV light ruin the brew, and pile up in landfills for centuries. Aluminium tallboy cans chill fast, seal tight, and can be recycled back into new cans again and again.
            </p>
          </div>
          <VideoPosterBlock
            src={IMAGES.IMG_26.src}
            alt={IMAGES.IMG_26.alt}
            title="KILL PLASTIC FILM"
          />
        </div>
        <TornEdge fill="#050505" />
      </section>

      {/* 3. Recycling Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="aspect-[4/3] bg-[#0C0C0C] border-2 border-white/20 shadow-[8px_8px_0_rgba(203,161,79,0.2)] overflow-hidden">
          <img
            src={IMAGES.IMG_36.src}
            alt={IMAGES.IMG_36.alt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-5">
          <p className="font-display text-xs tracking-[0.22em] text-[#CBA14F]">
            CLOSED LOOP METAL
          </p>
          <h2 className="font-gothic text-4xl sm:text-6xl leading-[0.94] text-white">
            Infinitely Recyclable Aluminium
          </h2>
          <p className="text-base text-white/80 leading-relaxed font-slab">
            Every 61st Sec tallboy can is built to go straight back into the recycling loop — from your fridge to the bin to the next cold batch.
          </p>
          <Link href="/collections/beverages" className="btn-ld-gold px-7 py-3.5 text-sm">
            EXPLORE THE 3 CANS →
          </Link>
        </div>
      </section>

      {/* 4. Brand Commitment Section */}
      <section className="bg-[#0D0D0D] border-t-2 border-[#CBA14F]/35 py-16 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-3">
          <p className="font-display text-xs uppercase tracking-[0.24em] text-[#CBA14F]">
            OUR COMMITMENT
          </p>
          <h2 className="font-gothic text-4xl sm:text-6xl text-white">
            Batch 1 Sustainability Pledge
          </h2>
          <p className="text-base text-white/75 font-slab">
            Full sustainability pledge details drop alongside Batch 1.
          </p>
        </div>
      </section>
    </div>
  );
}
