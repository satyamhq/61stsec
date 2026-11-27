// ============================================================
// 61st Sec — Homepage (Page 1)
// Liquid Death structural rhythm + full SEO/AEO JSON-LD & semantic signals
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { IMAGES } from '@/data/images';
import { VIDEOS } from '@/data/videos';
import { HOMEPAGE_FAQS } from '@/data/faqs';
import {
  buildPageMetadata,
  getWebPageSchema,
  getProductListSchema,
  getFaqSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { HomeHeroCarousel } from '@/components/home/HomeHeroCarousel';
import { ProductCard } from '@/components/products/ProductCard';
import { VideoPosterBlock } from '@/components/home/VideoPosterBlock';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';
import { TornEdge, WatchWatermark } from '@/components/brand/TornEdge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Home — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    "The 61st second doesn't exist. Drink it anyway. 61st Sec is 0.0% alcohol non-alcoholic beer in three flavours: 61st Original, 61st Red, and 61st Frost.",
  path: '/',
  image: IMAGES.IMG_04.src,
  imageAlt: IMAGES.IMG_04.alt,
});

const PROOF_POINTS = [
  {
    num: '01',
    title: '0.0% ALCOHOL. 100% YOURS.',
    detail: 'Zero alcohol in every tallboy can. Crack one at 2 pm, after the gym, at your desk, or past midnight.',
  },
  {
    num: '02',
    title: 'BREWED LIKE REAL BEER.',
    detail: 'Three distinct styles — Original lager-style, Red amber-malty, and Frost ice-crisp wheat.',
  },
  {
    num: '03',
    title: 'STEAL THE 61ST SECOND.',
    detail: 'A minute only has 60 seconds. The extra second belongs to you whenever you crack a cold can.',
  },
];

export default function HomePage() {
  return (
    <div>
      <JsonLd
        data={[
          getWebPageSchema({
            name: '61st Sec — Non-Alcoholic Beer (0.0% Alcohol)',
            description:
              "The 61st second doesn't exist. Drink it anyway. 61st Sec brews three 0.0% alcohol non-alcoholic beers in 500 ml aluminium tallboy cans.",
            path: '/',
          }),
          getProductListSchema(PRODUCTS, '61st Sec 0.0% Non-Alcoholic Beers'),
          getFaqSchema(HOMEPAGE_FAQS),
        ]}
      />

      {/* 1. Hero Carousel (3 slides, one per drink + 58->61 counter) */}
      <HomeHeroCarousel />

      {/* 2. Liquid Death Style Marquee Ticker */}
      <div className="bg-[#050505] border-b border-[#CBA14F]/30 py-3 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8 font-display text-xs sm:text-sm tracking-[0.24em] text-[#CBA14F]">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap flex items-center gap-8">
              <span>0.0% ALCOHOL</span>
              <span>★</span>
              <span>NON-ALCOHOLIC BEER</span>
              <span>★</span>
              <span>THE 61ST SECOND DOESN&apos;T EXIST</span>
              <span>★</span>
              <span>ALL 3 FLAVOURS OUT OF STOCK · JOIN NOTIFY ME</span>
              <span>★</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. "0.0% ALCOHOL. ALL THE BEER." Gold Paper Strip with Torn Edges */}
      <section className="relative bg-[#CBA14F] text-[#050505] overflow-hidden">
        <TornEdge fill="#CBA14F" className="bg-[#050505]" />
        <WatchWatermark
          className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80"
          strokeColor="#050505"
          opacity={0.07}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b-2 border-[#050505]/25">
            <h2 className="font-gothic text-4xl sm:text-6xl leading-[0.92] text-[#050505]">
              0.0% Alcohol. All the Beer.
            </h2>
            <ZeroBadge variant="light" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROOF_POINTS.map((point) => (
              <div
                key={point.title}
                className="flex items-start gap-4 bg-[#050505] text-white p-5 border-2 border-[#050505] shadow-[6px_6px_0_rgba(142,31,31,0.5)]"
              >
                <img
                  src={IMAGES.IMG_03.src}
                  alt={IMAGES.IMG_03.alt}
                  loading="lazy"
                  className="w-10 h-10 object-contain shrink-0 mt-0.5"
                />
                <div>
                  <span className="font-display text-[11px] tracking-[0.22em] text-[#CBA14F]">
                    RULE {point.num}
                  </span>
                  <h3 className="font-display text-xl uppercase tracking-wide text-white mt-0.5">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
                    {point.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <TornEdge fill="#050505" />
      </section>

      {/* 4. "CHOOSE YOUR SECOND" Product Grid (Exactly 3 product cards) */}
      <section className="relative bg-[#050505] bg-ld-grain py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
        <WatchWatermark
          className="absolute right-[-120px] top-12 w-[460px] h-[460px]"
          strokeColor="#CBA14F"
          opacity={0.04}
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 border-b border-white/15 pb-6">
            <div>
              <p className="font-display text-xs tracking-[0.24em] text-[#CBA14F] mb-2">
                EXACTLY 3 FLAVOURS · BATCH 1 OUT OF STOCK
              </p>
              <h2 className="font-gothic text-5xl sm:text-7xl leading-none text-white">
                Choose Your Second
              </h2>
            </div>
            <Link
              href="/collections/beverages"
              className="btn-ld-outline px-5 py-2.5 text-xs"
            >
              VIEW ALL 3 DRINKS →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                id={`drink-${product.id}`}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Big Statement Editorial Band (Antique Bone Paper with Torn Edges) */}
      <section className="relative bg-ld-bone-grain text-[#111111] overflow-hidden">
        <TornEdge fill="#F5F0E1" className="bg-[#050505]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] bg-[#0A0A0A] border-4 border-[#050505] shadow-[10px_10px_0_#CBA14F] overflow-hidden">
              <img
                src={IMAGES.IMG_25.src}
                alt={IMAGES.IMG_25.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <ZeroBadge variant="stamp" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="font-display text-xs font-bold tracking-[0.24em] text-[#8E1F1F]">
              THE 61ST SECOND PHILOSOPHY
            </p>
            <h2 className="font-gothic text-5xl sm:text-7xl leading-[0.9] text-[#0A0A0A]">
              A minute has 60 seconds. Nobody said you had to stop there.
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/85 leading-relaxed font-slab">
              61st Sec is non-alcoholic beer for the extra beat you steal for yourself — after the gym, between meetings, at 2 pm, or late into the night. All the tallboy ritual, 0.0% of the alcohol.
            </p>
            <p className="font-display text-sm tracking-[0.2em] text-[#8E1F1F]">
              0.0% ALCOHOL. 100% YOURS.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/collections/beverages"
                className="btn-ld-black px-8 py-4 text-base"
              >
                EXPLORE THE 3 DRINKS →
              </Link>
              <Link
                href="/pages/manifesto"
                className="inline-flex items-center px-6 py-4 border-2 border-[#0A0A0A] font-display text-base uppercase tracking-[0.14em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
              >
                READ THE MANIFESTO
              </Link>
            </div>
          </div>
        </div>
        <TornEdge fill="#050505" />
      </section>

      {/* 6. Interactive Video / Timewaster Preview Theater */}
      <section className="bg-[#050505] bg-ld-grain py-16 sm:py-24 px-4 sm:px-6 border-b border-white/15">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-display text-xs tracking-[0.24em] text-[#CBA14F] mb-2">
                61ST SEC TIMEWASTER · CAMPAIGN FILMS
              </p>
              <h2 className="font-gothic text-5xl sm:text-7xl leading-none text-white">
                Watch the 61st Second
              </h2>
            </div>
            <Link
              href="/pages/timewaster"
              className="btn-ld-outline px-5 py-2.5 text-xs"
            >
              OPEN TIMEWASTER ARCHIVE →
            </Link>
          </div>

          <VideoPosterBlock
            src={IMAGES.IMG_26.src}
            alt={IMAGES.IMG_26.alt}
            title="THE 61ST SECOND LAUNCH FILM"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VIDEOS.slice(0, 3).map((vid) => (
              <Link
                key={vid.id}
                href="/pages/timewaster"
                className="group border-2 border-white/15 bg-[#0C0C0C] hover:border-[#CBA14F] transition-colors overflow-hidden"
              >
                <div className="relative aspect-video bg-black overflow-hidden">
                  <img
                    src={vid.thumbnail}
                    alt={vid.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/90 border border-[#CBA14F]/50 font-mono text-[11px] text-[#CBA14F]">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <h3 className="font-display text-base uppercase text-white group-hover:text-[#CBA14F] transition-colors">
                    {vid.title}
                  </h3>
                  <span className="font-display text-xs text-[#CBA14F]">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Full-Bleed Kill Plastic Mission Billboard */}
      <section className="relative bg-black border-y-2 border-[#CBA14F]/50 overflow-hidden">
        <Link href="/pages/kill-plastic" className="block group relative">
          <img
            src={IMAGES.IMG_31.src}
            alt={IMAGES.IMG_31.alt}
            loading="lazy"
            className="w-full h-72 sm:h-96 object-cover opacity-65 group-hover:opacity-85 transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/70 flex flex-col items-center justify-center text-center px-4">
            <p className="font-display text-xs sm:text-sm tracking-[0.26em] text-[#CBA14F] mb-2">
              INFINITELY RECYCLABLE ALUMINIUM OVER PLASTIC
            </p>
            <h2 className="font-gothic text-5xl sm:text-7xl lg:text-8xl leading-[0.9] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
              Kill Plastic. Can Everything.
            </h2>
            <span className="mt-6 btn-ld-gold px-7 py-3 text-sm">
              READ THE MISSION →
            </span>
          </div>
        </Link>
      </section>

      {/* 8. Cross-Sell Showcase ("THE FULL MINUTE" — all 3 out of stock) */}
      <section className="bg-[#0B0B0B] bg-ld-grain py-16 sm:py-24 px-4 sm:px-6 border-b border-white/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 aspect-video bg-[#050505] border-2 border-white/20 shadow-[8px_8px_0_rgba(203,161,79,0.2)] overflow-hidden">
            <img
              src={IMAGES.IMG_20.src}
              alt={IMAGES.IMG_20.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <ZeroBadge variant="gold" />
              <OutOfStockBadge />
            </div>
            <h2 className="font-gothic text-5xl sm:text-6xl leading-[0.92] text-white">
              The Full Minute
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-slab">
              All 3 flavours — 61st Original, 61st Red, and 61st Frost — together in one non-alcoholic lineup. Currently Out of Stock while Batch 1 is in the tank.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {PRODUCTS.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/20 bg-black text-xs font-display tracking-wider text-white/85 hover:border-[#CBA14F] hover:text-[#CBA14F]"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-white/30"
                    style={{ backgroundColor: p.colourway.canBg }}
                    aria-hidden="true"
                  />
                  {p.shortName}
                </Link>
              ))}
            </div>

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full py-3.5 px-4 font-display text-sm uppercase tracking-[0.2em] bg-white/10 text-white/45 border-2 border-white/15 cursor-not-allowed"
            >
              OUT OF STOCK
            </button>

            <NotifyMeForm
              formType="notify"
              productSlug="the-full-minute"
              buttonLabel="NOTIFY ME"
              placeholder="you@email.com"
            />
          </div>
        </div>
      </section>

      {/* 9. "JOIN THE 61ST" Cult / Email Capture Section */}
      <section className="relative bg-[#050505] bg-ld-grain py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-display text-xs tracking-[0.24em] text-[#CBA14F]">
              FIRST ACCESS · ZERO SPAM · THE 61ST CLUB
            </p>
            <h2 className="font-gothic text-5xl sm:text-7xl leading-[0.9] text-white">
              Join the 61st
            </h2>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-lg font-slab">
              No fake coupons. No cheesy corporate emails. Drop your address to get first dibs when Batch 1 of 61st Original, 61st Red, and 61st Frost lands.
            </p>
            <NotifyMeForm
              formType="join"
              buttonLabel="SUBMIT"
              placeholder="Enter your email"
              className="max-w-md"
            />
            <div className="pt-2">
              <Link
                href="/pages/61st-club"
                className="font-display text-xs tracking-[0.2em] text-[#CBA14F] hover:text-white underline underline-offset-4"
              >
                OR JOIN THE 61ST CLUB WAITLIST →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/5] max-w-lg ml-auto bg-[#0C0C0C] border-2 border-[#CBA14F]/60 shadow-[10px_10px_0_rgba(203,161,79,0.2)] overflow-hidden">
              <img
                src={IMAGES.IMG_27.src}
                alt={IMAGES.IMG_27.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ Section (Antique Bone Paper with Torn Top Edge — 5 Homepage Questions) */}
      <section className="relative bg-ld-bone-grain text-[#111111] overflow-hidden">
        <TornEdge fill="#F5F0E1" className="bg-[#050505]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-display text-xs font-bold tracking-[0.24em] text-[#8E1F1F]">
              STRAIGHT ANSWERS
            </p>
            <h2 className="font-gothic text-5xl sm:text-6xl leading-[0.92] text-[#0A0A0A]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#111111]/75 font-slab">
              Everything about 0.0% alcohol, Batch 1 availability, and putting 61st Sec in your fridge.
            </p>
            <div className="pt-2">
              <Link href="/pages/faq" className="btn-ld-black px-6 py-3 text-xs">
                READ ALL FAQS →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={HOMEPAGE_FAQS} variant="light" />
          </div>
        </div>
      </section>
    </div>
  );
}
