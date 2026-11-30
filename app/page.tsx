// ============================================================
// 61st Sec — Homepage (§15.B Order & §12 AEO Summary)
// ============================================================

import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';
import { HomeHeroCarousel } from '@/components/home/HomeHeroCarousel';
import { BeverageCarousel, MerchCarousel } from '@/components/home/HomeCarousels';
import { SustainabilityBanner } from '@/components/shared/SustainabilityBanner';

export const metadata: Metadata = buildPageMetadata({
  title:
    '61st Sec: Sparkling Energy — Death to Drowsy | Zero Sugar, 5 Calories, 100mg Caffeine',
  description:
    '61st Sec Sparkling Energy is the easy-drinking energy drink: 5 calories, zero sugar, 100mg unextreme caffeine, in four 12 fl oz flavours.',
  path: '/',
  image: '/og-image.jpg',
  imageAlt: '61st Sec Sparkling Energy hero banner — Death to Drowsy',
});

export default function HomePage() {
  return (
    <>
      {/* Preload ONLY the responsive hero LCP image on Home (F4) */}
      <link
        rel="preload"
        as="image"
        imageSrcSet="/images/hero-cover-390.webp 390w, /images/hero-cover-768.webp 768w, /images/hero-cover-1440.webp 1440w, /images/hero-cover-2320.webp 2320w"
        imageSizes="100vw"
        type="image/webp"
      />

      {/* 1. Full-bleed Hero Carousel (Slide 1 = cover.png, Slides 2-5 = 4 flavours) */}
      <HomeHeroCarousel />

      {/* 2. Beverage Carousel ("DEATH TO DROWSY" — NO prices, NO add-to-cart) */}
      <BeverageCarousel showShopAllButton />

      {/* Plain-language AEO Claims Proof Strip (§1 & §12) */}
      <section
        aria-label="What is inside every 12 fl oz can"
        className="bg-[#ffffff] border-t-[3px] border-[#000000] py-12"
      >
        <div className="ld-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="ld-kicker">THE EASY-DRINKING ENERGY DRINK</p>
              <h2 className="ld-h3 text-[#000000]">EVERY 12 FL. OZ. (355 ML) CAN</h2>
              <p className="text-[15px] text-[#151515]">{SITE_CONFIG.sharedDescription}</p>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14.5px] font-semibold text-[#0a0a0a]">
              {SITE_CONFIG.sharedClaims.map((claim) => (
                <li
                  key={claim}
                  className="border-2 border-[#000000] bg-[#f4f1ea] px-4 py-3 flex items-center gap-2.5"
                >
                  <span className="text-[#c9a227] font-black" aria-hidden="true">
                    ✦
                  </span>
                  <span>{claim}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Sustainability Banner -> /pages/death-to-plastic */}
      <SustainabilityBanner />

      {/* 4. Merch Carousel ("61ST SEC MERCH" — Coming Soon) */}
      <MerchCarousel />

      {/* 5. Side-by-Side CTA Cards (§15.B.5: JOIN THE CLUB gold + SELL 61ST SEC black) */}
      <section aria-label="Club and Retail Partnerships" className="bg-[#ffffff] border-t-[3px] border-[#000000]">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-[#c9a227] text-[#000000] p-10 sm:p-16 lg:p-20 flex flex-col justify-between gap-8 border-b-[3px] md:border-b-0 md:border-r-[3px] border-[#000000]">
            <div className="space-y-4">
              <p className="text-[12.5px] font-black uppercase tracking-[0.28em] text-[#000000]">
                LOYALTY &amp; DROPS
              </p>
              <h2 className="ld-h2 text-[#000000]">JOIN THE CLUB</h2>
              <p className="text-[17px] leading-[1.55] max-w-[460px]">
                Get early access to all four Sparkling Energy flavours, limited-edition Blood Zero releases, and Batch 1 merch.
              </p>
            </div>
            <div>
              <Link href="/pages/country-club" className="ld-btn ld-btn-outline">
                COUNTRY CLUB
              </Link>
            </div>
          </div>

          <div className="bg-[#000000] text-[#ffffff] p-10 sm:p-16 lg:p-20 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="ld-kicker">WHOLESALE &amp; RETAIL</p>
              <h2 className="ld-h2 text-[#ffffff]">SELL 61ST SEC</h2>
              <p className="text-[17px] leading-[1.55] text-[#f4f1ea]/90 max-w-[460px]">
                Put 61st Sec Sparkling Energy in your coolers, cafes, gyms, and retail shelves.
              </p>
            </div>
            <div>
              <Link href="/pages/sell-61st-sec" className="ld-btn ld-btn-outline-white">
                PARTNER WITH US
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
