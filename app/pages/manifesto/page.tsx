// ============================================================
// 61st Sec — Page 7: About / Manifesto (/pages/manifesto)
// Title block + full-width bordered visuals + Bone/Black alternation
// ============================================================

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
    <div className="bg-[#ffffff] text-[#0a0a0a]">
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

      <section className="ld-container ld-section space-y-10">
        <div className="space-y-4 max-w-[640px]">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">ABOUT 61ST SEC</p>
          <h1 className="ld-h1-page text-[#000000]">ABOUT US</h1>
          <p className="ld-lead text-[#151515]">
            The 61st second doesn&apos;t exist. Drink it anyway.
          </p>
        </div>

        <aside className="p-6 bg-[#f4f1ea] border-[3px] border-[#000000] space-y-2">
          <p className="ld-kicker text-[#8a6d35]">BRAND SUMMARY</p>
          <p className="text-[16px] text-[#0a0a0a] leading-[1.55]">
            <strong>61st Sec</strong> is a <strong>0.0% alcohol non-alcoholic beer</strong> brand symbolized by the <strong>61 Watch</strong>, brewing three beer styles — <strong>61st Original</strong> (classic lager-style), <strong>61st Red</strong> (amber-style), and <strong>61st Frost</strong> (crisp ice wheat-style) — in {SITE_CONFIG.canSize} infinitely recyclable aluminium tallboy cans.
          </p>
        </aside>

        <VideoPosterBlock
          src={IMAGES.IMG_33.src}
          alt={IMAGES.IMG_33.alt}
          title="INSIDE THE 61ST SECOND"
        />
      </section>

      <section className="bg-[#000000] text-[#ffffff] ld-section border-y-[3px] border-[#000000]">
        <div className="ld-container space-y-10">
          <h2 className="ld-h2 text-[#ffffff] max-w-[820px]">
            A MINUTE HAS 60 SECONDS. NOBODY SAID YOU HAD TO STOP THERE.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
            <div className="p-6 bg-[#ffffff] text-[#0a0a0a] border-[3px] border-[#c9a227] space-y-2.5">
              <p className="ld-kicker text-[#8a6d35]">01 · CONCEPT</p>
              <h3 className="ld-h3 text-[#000000]">WHY A 61ST SECOND</h3>
              <p className="text-[16px] text-[#151515] leading-[1.55]">
                Every calendar and every clock tells you when the minute ends. The 61st second is the extra beat you steal for yourself.
              </p>
            </div>
            <div className="p-6 bg-[#ffffff] text-[#0a0a0a] border-[3px] border-[#c9a227] space-y-2.5">
              <p className="ld-kicker text-[#8a6d35]">02 · ZERO ALCOHOL</p>
              <h3 className="ld-h3 text-[#000000]">WHY 0.0% BEER</h3>
              <p className="text-[16px] text-[#151515] leading-[1.55]">
                Real beer belongs at 2 pm, after a workout, at your desk, and at 1 am. Brewing at 0.0% means you keep all your tomorrow.
              </p>
            </div>
            <div className="p-6 bg-[#ffffff] text-[#0a0a0a] border-[3px] border-[#c9a227] space-y-2.5">
              <p className="ld-kicker text-[#8a6d35]">03 · PACKAGING</p>
              <h3 className="ld-h3 text-[#000000]">WHY A TALLBOY CAN</h3>
              <p className="text-[16px] text-[#151515] leading-[1.55]">
                Aluminium chills fast, blocks light completely, and recycles infinitely without plastic bottle waste.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#ffffff] text-[#0a0a0a] ld-section">
        <div className="ld-container space-y-10">
          <div className="space-y-2 max-w-[640px]">
            <p className="ld-kicker text-[#8a6d35]">THE LINEUP</p>
            <h2 className="ld-h2 text-[#000000]">THE THREE DRINKS</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} product={p} showDescription />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1ea] text-[#0a0a0a] ld-section border-t-[3px] border-[#000000]">
        <div className="ld-container grid grid-cols-1 md:grid-cols-2 gap-[44px] items-center">
          <div className="border-[3px] border-[#000000] bg-[#000000] overflow-hidden">
            <img
              src={IMAGES.IMG_34.src}
              alt={IMAGES.IMG_34.alt}
              loading="lazy"
              className="w-full h-[360px] object-cover"
            />
          </div>
          <div className="space-y-4">
            <p className="ld-kicker text-[#8a6d35]">THE 61 WATCH</p>
            <h2 className="ld-h2 text-[#000000]">FROZEN PAST 60</h2>
            <p className="ld-lead text-[#151515]">
              Our mark is the 61 Watch — a dial that refuses to reset at 60. No animal mascot, just a reminder that 0.0% alcohol lets you own every extra second.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
