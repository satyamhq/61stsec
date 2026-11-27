// ============================================================
// 61st Sec — Homepage (Page 1)
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { IMAGES } from '@/data/images';
import { HOMEPAGE_FAQS } from '@/data/faqs';
import { HomeHeroCarousel } from '@/components/home/HomeHeroCarousel';
import { ProductCard } from '@/components/products/ProductCard';
import { VideoPosterBlock } from '@/components/home/VideoPosterBlock';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = {
  title: '61st Sec: Home — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    "The 61st second doesn't exist. Drink it anyway. 61st Sec is 0.0% alcohol non-alcoholic beer in three flavours: Original, Red, and Frost.",
  alternates: { canonical: '/' },
};

const PROOF_POINTS = [
  {
    title: '0.0% ALCOHOL. 100% YOURS.',
    detail: 'Zero alcohol in every tallboy can. Drink it at 2 pm, after the gym, or past midnight.',
  },
  {
    title: 'BREWED LIKE REAL BEER.',
    detail: 'Three distinct styles — Original lager-style, Red amber-malty, and Frost ice-crisp wheat.',
  },
  {
    title: 'STEAL THE 61ST SECOND.',
    detail: 'A minute only has 60 seconds. The extra second is yours whenever you crack a cold can.',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 2. Hero Carousel (3 slides) */}
      <HomeHeroCarousel />

      {/* Liquid Death Style Marquee Ticker */}
      <div className="bg-black border-y border-[#CBA14F]/50 py-3 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-display tracking-[0.22em] text-[#CBA14F]">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap flex items-center gap-8">
              <span>0.0% ALCOHOL</span>
              <span>★</span>
              <span>NON-ALCOHOLIC BEER</span>
              <span>★</span>
              <span>THE 61ST SECOND DOESN&apos;T EXIST</span>
              <span>★</span>
              <span>OUT OF STOCK · JOIN NOTIFY ME</span>
              <span>★</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. 0.0% Strip */}
      <section className="bg-[#C9A227] text-[#0A0A0A] py-10 sm:py-12 px-4 sm:px-6 border-b border-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide">
              0.0% ALCOHOL. ALL THE BEER.
            </h2>
            <ZeroBadge variant="light" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROOF_POINTS.map((point) => (
              <div key={point.title} className="flex items-start gap-3.5 bg-[#0A0A0A]/10 p-4 border border-black/15">
                <img
                  src={IMAGES.IMG_03.src}
                  alt={IMAGES.IMG_03.alt}
                  loading="lazy"
                  className="w-9 h-9 object-contain shrink-0 mt-0.5"
                />
                <div>
                  <h3 className="font-display text-lg uppercase tracking-wide">{point.title}</h3>
                  <p className="text-sm text-[#111111]/85 mt-1">{point.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "CHOOSE YOUR SECOND" Product Grid (Exactly 3 product cards) */}
      <section className="bg-[#0A0A0A] py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227] mb-2">
                EXACTLY 3 FLAVOURS · BATCH 1
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase text-white">
                CHOOSE YOUR SECOND
              </h2>
            </div>
            <Link
              href="/collections/beverages"
              className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A227] hover:text-white underline underline-offset-4"
            >
              View All 3 Drinks →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

      {/* 5. Big Statement Section */}
      <section className="bg-[#F4F1EA] text-[#111111] py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="aspect-[4/5] bg-[#0A0A0A] overflow-hidden border border-black/15">
            <img
              src={IMAGES.IMG_25.src}
              alt={IMAGES.IMG_25.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <ZeroBadge variant="light" />
            <h2 className="font-display text-4xl sm:text-6xl uppercase leading-[0.95] text-[#111111]">
              A MINUTE HAS 60 SECONDS. NOBODY SAID YOU HAD TO STOP THERE.
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/80 leading-relaxed">
              61st Sec is non-alcoholic beer for the extra moment — after the gym, at the desk, at 2 pm, at the party — all the beer, 0.0% of the alcohol.
            </p>
            <p className="text-sm text-[#111111]/70">
              0.0% alcohol. 100% yours.
            </p>
            <div className="pt-2">
              <Link
                href="/collections/beverages"
                className="inline-block px-7 py-3.5 bg-[#111111] text-[#C9A227] font-display text-lg uppercase tracking-wider hover:bg-[#C9A227] hover:text-[#111111] transition-colors"
              >
                EXPLORE THE 3 DRINKS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Kill Plastic Full-Width Banner */}
      <section className="bg-black border-y border-white/15 relative overflow-hidden">
        <Link href="/pages/kill-plastic" className="block group relative">
          <img
            src={IMAGES.IMG_31.src}
            alt={IMAGES.IMG_31.alt}
            loading="lazy"
            className="w-full h-56 sm:h-72 object-cover opacity-70 group-hover:opacity-90 transition-opacity"
          />
          <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-center px-4">
            <p className="text-xs font-display tracking-[0.25em] text-[#CBA14F] mb-2">
              ALUMINIUM OVER PLASTIC
            </p>
            <h2 className="font-gothic text-4xl sm:text-6xl text-white">
              KILL PLASTIC. CAN EVERYTHING.
            </h2>
            <span className="mt-4 inline-block px-6 py-2.5 bg-[#CBA14F] text-black font-display text-sm tracking-widest group-hover:bg-white transition-colors">
              READ THE MISSION →
            </span>
          </div>
        </Link>
      </section>

      {/* 7. Video Section */}
      <section className="bg-[#0A0A0A] py-16 sm:py-20 px-4 sm:px-6 border-b border-white/15">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227]">
              61ST SEC FILM
            </p>
            <h2 className="font-display text-3xl sm:text-5xl uppercase text-white">
              WATCH THE 61ST SECOND
            </h2>
          </div>
          <VideoPosterBlock
            src={IMAGES.IMG_26.src}
            alt={IMAGES.IMG_26.alt}
            title="THE 61ST SECOND LAUNCH FILM"
          />
        </div>
      </section>

      {/* 7. Cross-Sell Strip ("THE FULL MINUTE") */}
      <section className="bg-[#111111] py-16 sm:py-20 px-4 sm:px-6 border-b border-white/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 aspect-video bg-[#0A0A0A] border border-white/15 overflow-hidden">
            <img
              src={IMAGES.IMG_20.src}
              alt={IMAGES.IMG_20.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <ZeroBadge variant="dark" />
              <OutOfStockBadge />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl uppercase text-white">
              THE FULL MINUTE
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              All 3 flavours — 61st Original, 61st Red, and 61st Frost — in one lineup. Currently Out of Stock while we brew Batch 1.
            </p>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full py-3 px-4 text-xs font-display uppercase tracking-widest bg-white/10 text-white/45 border border-white/15 cursor-not-allowed"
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

      {/* 8. Testimonials — Hidden by default (SITE_CONFIG.showTestimonials === false) */}

      {/* 9. JOIN THE 61ST Email Signup */}
      <section className="bg-[#0A0A0A] py-16 sm:py-24 px-4 sm:px-6 border-b border-white/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227]">
              FIRST ACCESS · ZERO SPAM
            </p>
            <h2 className="font-display text-4xl sm:text-6xl uppercase text-white">
              JOIN THE 61ST
            </h2>
            <p className="text-base text-white/75 leading-relaxed max-w-lg">
              Get first dibs when Batch 1 of 61st Original, 61st Red, and 61st Frost lands. No fake discounts — just the alert before everyone else.
            </p>
            <NotifyMeForm
              formType="join"
              buttonLabel="SUBMIT"
              placeholder="Enter your email"
              className="max-w-md"
            />
          </div>
          <div className="aspect-[4/5] bg-[#111111] border border-white/15 overflow-hidden">
            <img
              src={IMAGES.IMG_27.src}
              alt={IMAGES.IMG_27.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 10. FAQ Accordion (5 questions) */}
      <section className="bg-[#FFFFFF] text-[#111111] py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E1F1F] mb-1">
                QUESTIONS
              </p>
              <h2 className="font-display text-4xl sm:text-5xl uppercase text-[#111111]">
                FREQUENTLY ASKED
              </h2>
            </div>
            <Link
              href="/pages/faq"
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#111111] underline underline-offset-4 hover:text-[#C9A227]"
            >
              Read All FAQs →
            </Link>
          </div>

          <FaqAccordion items={HOMEPAGE_FAQS} variant="light" />
        </div>
      </section>
    </div>
  );
}
