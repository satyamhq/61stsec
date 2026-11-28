// ============================================================
// 61st Sec — Homepage (Page 1, §§2–7 Exact Tokens & Rhythm)
// Hero -> Gold Proof Strip (26px pad) -> White Drinks Grid (3 cols, 24px gap)
// -> Black Statement Split (480px image, 44px gap) -> Alt White Film Split
// -> Black Join-the-61st (max 520px form) -> White FAQ Accordion (max 820px)
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { IMAGES } from '@/data/images';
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
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Home — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    "The 61st second doesn't exist. Drink it anyway. 61st Sec is 0.0% alcohol non-alcoholic beer in three flavours: 61st Original, 61st Red, and 61st Frost.",
  path: '/',
  image: '/og-image.png',
  imageAlt: IMAGES.IMG_04.alt,
});

const PROOF_POINTS = [
  {
    title: '0.0% ALCOHOL. 100% YOURS.',
    detail: 'Zero alcohol in every tallboy can. Crack one at 2 pm, after training, or midnight.',
  },
  {
    title: 'BREWED LIKE REAL BEER.',
    detail: 'Three crisp styles — Original lager-style, Red amber-malty, and Frost ice wheat.',
  },
  {
    title: 'STEAL THE 61ST SECOND.',
    detail: 'A minute ends at 60. The extra beat is yours whenever you crack a cold can.',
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

      {/* 1. Hero Carousel */}
      <HomeHeroCarousel />

      {/* 2. Gold Marquee + 3 Pillar Proof Strip (§14.2 live order) */}
      <div
        className="w-full overflow-hidden bg-[#c9a227] text-[#000000] border-b-[3px] border-[#000000] py-3 select-none"
        aria-hidden="true"
      >
        <div className="animate-marquee font-display text-[clamp(22px,3vw,32px)] font-black uppercase leading-none tracking-[0.04em] whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="mx-6">
              0.0% ALCOHOL. ALL THE BEER. ◆
            </span>
          ))}
        </div>
      </div>

      <section className="bg-[#c9a227] text-[#000000] py-[26px] border-b-[3px] border-[#000000]">
        <div className="ld-container space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="font-display text-[clamp(26px,4vw,44px)] font-black leading-[0.95] tracking-[0.01em] uppercase text-[#000000]">
              0.0% ALCOHOL. ALL THE BEER.
            </h2>
            <span className="inline-flex items-center px-[9px] py-[5px] bg-[#000000] text-[#c9a227] text-[11px] font-black leading-none tracking-[0.09em] uppercase">
              0.0% ALCOHOL · ZERO REGRET
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
            {PROOF_POINTS.map((point, idx) => (
              <div
                key={point.title}
                className="flex items-start gap-3.5 bg-[#ffffff] text-[#0a0a0a] p-4 border-[3px] border-[#000000]"
              >
                <span
                  aria-hidden="true"
                  className="w-9 h-9 shrink-0 mt-0.5 bg-[#000000] text-[#c9a227] font-display text-[18px] font-black flex items-center justify-center border-2 border-[#000000]"
                >
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-[16px] font-black uppercase tracking-[0.02em] text-[#000000]">
                    {point.title}
                  </h3>
                  <p className="text-[14px] text-[#151515] leading-[1.45] mt-1">
                    {point.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. White Drinks Grid Section (3 cols >=1024px, gap 24px) */}
      <section className="bg-[#ffffff] text-[#0a0a0a] ld-section border-b-[3px] border-[#000000]">
        <div className="ld-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-[640px]">
              <p className="ld-kicker text-[#8a6d35]">EXACTLY 3 FLAVOURS · BATCH 1</p>
              <h2 className="ld-h2 text-[#000000]">CHOOSE YOUR SECOND</h2>
              <p className="ld-lead text-[#151515]">
                Every drink is 0.0% alcohol non-alcoholic beer and currently Out of Stock. Join Notify Me for Batch 1 alerts.
              </p>
            </div>
            <Link href="/collections/beverages" className="btn-primary shrink-0">
              VIEW ALL 3 DRINKS →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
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

      {/* 4. Black Statement Section (2-col split, 3-can lineup visual §14.2) */}
      <section className="bg-[#000000] text-[#ffffff] ld-section border-b-[3px] border-[#000000]">
        <div className="ld-container grid grid-cols-1 lg:grid-cols-2 gap-[44px] items-center">
          <div className="border-[3px] border-[#ffffff] bg-[#0a0a0a] overflow-hidden">
            <img
              src={IMAGES.IMG_20.src}
              alt={IMAGES.IMG_20.alt}
              loading="lazy"
              className="w-full h-[360px] md:h-[480px] object-cover"
            />
          </div>

          <div className="space-y-5">
            <ZeroBadge />
            <p className="ld-kicker">THE 61ST SECOND PHILOSOPHY</p>
            <h2 className="ld-h2 text-[#ffffff]">
              A MINUTE HAS 60 SECONDS. NOBODY SAID YOU HAD TO STOP THERE.
            </h2>
            <p className="ld-lead text-[#f4f1ea]">
              61st Sec is brewed for every hour of the day — after training, between meetings, at 2 pm, or midnight. All the tallboy ritual, 0.0% alcohol.
            </p>
            <p className="text-[14px] font-black uppercase tracking-[0.14em] text-[#c9a227]">
              0.0% ALCOHOL. 100% YOURS.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link href="/collections/beverages" className="btn-gold">
                EXPLORE THE 3 DRINKS →
              </Link>
              <Link
                href="/pages/manifesto"
                className="inline-flex items-center justify-center h-[56px] px-[30px] border-[3px] border-[#ffffff] text-[#ffffff] text-[14px] font-black uppercase tracking-[0.08em] hover:bg-[#c9a227] hover:text-[#000000] hover:border-[#c9a227] transition-colors duration-150"
              >
                READ MANIFESTO
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Off-White Film Section (2-col split) */}
      <section className="bg-[#f4f1ea] text-[#0a0a0a] ld-section border-b-[3px] border-[#000000]">
        <div className="ld-container grid grid-cols-1 lg:grid-cols-2 gap-[44px] items-center">
          <div className="space-y-5">
            <p className="ld-kicker text-[#8a6d35]">61ST SEC TIMEWASTER</p>
            <h2 className="ld-h2 text-[#000000]">
              THE 61ST SECOND ON FILM
            </h2>
            <p className="ld-lead text-[#151515]">
              Brand films, campaign shorts, and 61st-second madness brewed in the extra second that does not exist.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link href="/pages/timewaster" className="btn-primary">
                OPEN TIMEWASTER →
              </Link>
              <Link
                href="/pages/kill-plastic"
                className="inline-flex items-center justify-center h-[56px] px-[30px] border-[3px] border-[#000000] bg-[#ffffff] text-[#000000] text-[14px] font-black uppercase tracking-[0.08em] hover:bg-[#c9a227] transition-colors duration-150"
              >
                KILL PLASTIC MISSION
              </Link>
            </div>
          </div>

          <VideoPosterBlock
            src={IMAGES.IMG_26.src}
            alt={IMAGES.IMG_26.alt}
            title="THE 61ST SECOND LAUNCH FILM"
          />
        </div>
      </section>

      {/* 6. Black Join-the-61st Signup Section (centred, form max 520px) */}
      <section className="bg-[#000000] text-[#ffffff] ld-section border-b border-[#2a2a2a]">
        <div className="ld-container text-center space-y-5">
          <p className="ld-kicker">FIRST BATCH ACCESS · ZERO SPAM</p>
          <h2 className="ld-h2 text-[#ffffff]">JOIN THE 61ST</h2>
          <p className="ld-lead text-[#f4f1ea] max-w-[640px] mx-auto">
            No fake discounts. Drop your email and get notified first when 61st Original, 61st Red, and 61st Frost land.
          </p>
          <NotifyMeForm
            formType="join"
            buttonLabel="SUBMIT"
            placeholder="Enter your email"
            className="max-w-[520px] mx-auto pt-2"
          />
          <p className="pt-2">
            <Link
              href="/pages/61st-club"
              className="text-[13.5px] font-bold uppercase tracking-[0.08em] text-[#c9a227] underline underline-offset-4 hover:text-[#ffffff]"
            >
              OR JOIN THE 61ST CLUB WAITLIST →
            </Link>
          </p>
        </div>
      </section>

      {/* 7. White FAQ Section (accordion max-width 820px centred) */}
      <section className="bg-[#ffffff] text-[#0a0a0a] ld-section">
        <div className="ld-container space-y-10">
          <div className="max-w-[820px] mx-auto text-center space-y-3">
            <p className="ld-kicker text-[#8a6d35]">STRAIGHT ANSWERS</p>
            <h2 className="ld-h2 text-[#000000]">FREQUENTLY ASKED</h2>
            <p className="ld-lead text-[#151515]">
              Quick facts on 0.0% alcohol beer, Batch 1 stock, and stocking 61st Sec.
            </p>
          </div>

          <div className="max-w-[820px] mx-auto">
            <FaqAccordion items={HOMEPAGE_FAQS} variant="light" />
          </div>

          <div className="text-center pt-2">
            <Link href="/pages/faq" className="btn-primary">
              READ ALL FAQS →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
