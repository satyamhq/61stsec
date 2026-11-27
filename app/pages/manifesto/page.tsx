// ============================================================
// 61st Sec — Page 7: About / Manifesto (/pages/manifesto)
// Includes AEO direct answer definition callout + AboutPage Schema.org
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { PRODUCTS } from '@/data/products';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ProductCard } from '@/components/products/ProductCard';
import { VideoPosterBlock } from '@/components/home/VideoPosterBlock';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { TornEdge } from '@/components/brand/TornEdge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: About & Manifesto — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    'Why a 61st second? Why 0.0% alcohol non-alcoholic beer? Why an aluminium tallboy can? Read the official 61st Sec brand manifesto.',
  path: '/pages/manifesto',
  image: IMAGES.IMG_33.src,
  imageAlt: IMAGES.IMG_33.alt,
});

export default function ManifestoPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white">
      <JsonLd
        data={[
          getWebPageSchema({
            type: 'AboutPage',
            name: 'About 61st Sec — Non-Alcoholic Beer Manifesto',
            description:
              'The brand story behind 61st Sec 0.0% alcohol beer, the 61 Watch emblem, and infinitely recyclable tallboy cans.',
            path: '/pages/manifesto',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About & Manifesto', path: '/pages/manifesto' },
          ]),
        ]}
      />

      {/* 1. ABOUT US + Poster */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-18 space-y-8">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">ABOUT &amp; MANIFESTO</span>
        </nav>

        <div className="space-y-4">
          <ZeroBadge variant="gold" />
          <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">About Us</h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl font-slab">
            The 61st second doesn&apos;t exist. Drink it anyway.
          </p>
        </div>

        {/* Direct Answer Summary Card (AEO / Entity Definition) */}
        <aside className="p-6 bg-[#0B0B0B] border-2 border-[#CBA14F]/60 space-y-2">
          <p className="font-display text-xs tracking-[0.22em] text-[#CBA14F]">
            IN ONE SENTENCE · BRAND SUMMARY
          </p>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed font-slab">
            <strong>61st Sec</strong> is a <strong>0.0% alcohol non-alcoholic beer</strong> brand symbolized by the <strong>61 Watch</strong>, brewing three beer styles — <strong>61st Original</strong> (classic lager-style), <strong>61st Red</strong> (amber-style), and <strong>61st Frost</strong> (crisp ice wheat-style) — in {SITE_CONFIG.canSize} infinitely recyclable aluminium tallboy cans.
          </p>
        </aside>

        <VideoPosterBlock
          src={IMAGES.IMG_33.src}
          alt={IMAGES.IMG_33.alt}
          title="INSIDE THE 61ST SECOND"
        />
      </section>

      {/* 2. Manifesto Text (Antique Bone Paper with Torn Edges) */}
      <section className="relative bg-ld-bone-grain text-[#111111]">
        <TornEdge fill="#F5F0E1" className="bg-[#050505]" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 space-y-10">
          <h2 className="font-gothic text-5xl sm:text-7xl leading-[0.9] text-[#0A0A0A]">
            A minute has 60 seconds. Nobody said you had to stop there.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#0A0A0A] text-white border-2 border-[#0A0A0A] shadow-[6px_6px_0_#CBA14F] space-y-2.5">
              <span className="font-display text-xs tracking-[0.22em] text-[#CBA14F]">01 · CONCEPT</span>
              <h3 className="font-display text-2xl uppercase text-white">WHY A 61ST SECOND</h3>
              <p className="text-sm text-white/80 leading-relaxed font-slab">
                Every calendar and every clock tells you when the minute ends. The 61st second is the extra beat you steal for yourself — no permission needed.
              </p>
            </div>
            <div className="p-6 bg-[#0A0A0A] text-white border-2 border-[#0A0A0A] shadow-[6px_6px_0_#CBA14F] space-y-2.5">
              <span className="font-display text-xs tracking-[0.22em] text-[#CBA14F]">02 · ZERO ALCOHOL</span>
              <h3 className="font-display text-2xl uppercase text-white">WHY 0.0% BEER</h3>
              <p className="text-sm text-white/80 leading-relaxed font-slab">
                Real beer belongs at 2 pm, after a workout, at your desk, and at 1 am. Brewing at 0.0% alcohol means you get all the beer and keep all your tomorrow.
              </p>
            </div>
            <div className="p-6 bg-[#0A0A0A] text-white border-2 border-[#0A0A0A] shadow-[6px_6px_0_#CBA14F] space-y-2.5">
              <span className="font-display text-xs tracking-[0.22em] text-[#CBA14F]">03 · PACKAGING</span>
              <h3 className="font-display text-2xl uppercase text-white">WHY A TALLBOY CAN</h3>
              <p className="text-sm text-white/80 leading-relaxed font-slab">
                Aluminium chills faster, blocks light completely, and recycles infinitely without plastic waste. Plus, it looks like it means business.
              </p>
            </div>
          </div>
        </div>
        <TornEdge fill="#050505" />
      </section>

      {/* 3. The 3 Drink Blocks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-22">
        <h2 className="font-gothic text-5xl sm:text-6xl text-white mb-10">
          The Three Drinks
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} showDescription />
          ))}
        </div>
      </section>

      {/* 4. Story Photo */}
      <section className="bg-[#0D0D0D] border-t-2 border-[#CBA14F]/35 py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="aspect-[4/3] bg-[#050505] border-2 border-white/20 shadow-[8px_8px_0_rgba(203,161,79,0.2)] overflow-hidden">
            <img
              src={IMAGES.IMG_34.src}
              alt={IMAGES.IMG_34.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <p className="font-display text-xs uppercase tracking-[0.22em] text-[#CBA14F]">
              THE 61 WATCH
            </p>
            <h2 className="font-gothic text-4xl sm:text-6xl leading-[0.95] text-white">
              Frozen Past 60
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-slab">
              Our mark is the 61 Watch — a dial that refuses to reset at 60. No animal mascot, no gimmicks, just a reminder that 0.0% alcohol lets you own every extra second.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
