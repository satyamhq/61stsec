// ============================================================
// 61st Sec — Beverages Collection Page (§15.E)
// Full-width ENERGY colour-block tile -> 4-flavour grid below (NO filters or sort on Beverages).
// ============================================================

import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';
import { BeverageCarousel } from '@/components/home/HomeCarousels';
import { SustainabilityBanner } from '@/components/shared/SustainabilityBanner';

export const metadata: Metadata = buildPageMetadata({
  title: 'Beverages | 61st Sec — Sparkling Energy',
  description:
    'Shop all 4 flavours of 61st Sec Sparkling Energy: Blood Zero, Tropical Terror, Subliminal Lime, and Orange Horror. 5 calories, zero sugar, 100mg caffeine.',
  path: '/collections/beverages',
  image: '/og-image.jpg',
  imageAlt: '61st Sec Sparkling Energy Beverages Lineup',
});

export default function BeveragesCollectionPage() {
  return (
    <>
      {/* Full-width stacked ENERGY tile (§15.E) */}
      <section className="w-full bg-[#1b2a6b] text-[#ffffff] border-b-[3px] border-[#000000]">
        <div className="ld-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="ld-kicker">ALL 4 FLAVOURS · {SITE_CONFIG.canSize}</p>
            <h1 className="ld-h1-page text-[#ffffff]">SPARKLING ENERGY</h1>
            <p className="text-[18px] leading-[1.55] text-[#f4f1ea] max-w-[560px]">
              {SITE_CONFIG.sharedDescription}
            </p>
            <div className="pt-2">
              <a href="#flavours" className="ld-btn ld-btn-outline-white">
                VIEW ALL 4 FLAVOURS ↓
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <picture>
              <source
                srcSet="/images/hero-cover-390.webp 390w, /images/hero-cover-768.webp 768w, /images/hero-cover-1440.webp 1440w"
                sizes="(max-width: 1023px) 100vw, 50vw"
                type="image/webp"
              />
              <img
                src="/images/hero-cover-1440.webp"
                alt="61st Sec Sparkling Energy banner"
                width={2320}
                height={464}
                className="w-full h-auto border-[3px] border-[#ffffff]"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* 4-Flavour Grid (NO filters/sort per §15.E) */}
      <BeverageCarousel showShopAllButton={false} />

      {/* Claims Summary */}
      <section className="bg-[#f4f1ea] border-t-[3px] border-[#000000] py-14">
        <div className="ld-container space-y-6">
          <h2 className="ld-h3 text-[#000000]">SHARED CLAIMS ACROSS EVERY FLAVOUR</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-[14.5px] font-semibold">
            {SITE_CONFIG.sharedClaims.map((claim) => (
              <li
                key={claim}
                className="bg-[#ffffff] border-2 border-[#000000] px-4 py-3 flex items-center gap-2"
              >
                <span className="text-[#c9a227] font-black" aria-hidden="true">
                  ✦
                </span>
                <span>{claim}</span>
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-[#6b6b6b]">{SITE_CONFIG.caffeineNote}</p>
        </div>
      </section>

      <SustainabilityBanner />
    </>
  );
}
