// ============================================================
// 61st Sec — Liquid Death Style Homepage Hero Carousel
// Full-viewport campaign slides, 58->61 counter, can spotlight
// ============================================================
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { IMAGES } from '@/data/images';
import { PRODUCTS } from '@/data/products';
import { WatchCounter } from '@/components/brand/WatchCounter';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';

const SLIDES = [
  {
    id: 'original',
    productSlug: '61st-original',
    desktopSrc: IMAGES.IMG_22.src,
    mobileSrc: IMAGES.IMG_22.mobileSrc || IMAGES.IMG_22.src,
    alt: IMAGES.IMG_22.alt,
    canRender: PRODUCTS[0].gallery[0].src,
    eyebrow: '61ST ORIGINAL · CLASSIC LAGER-STYLE',
    headline: 'MEET THE ORIGINAL 61 SECONDS.',
    subcopy: "The minute ends at 60. Everything after belongs to 0.0% alcohol non-alcoholic beer.",
    ctaHref: '#drink-original',
    showCounter: true,
    accent: '#CBA14F',
  },
  {
    id: 'red',
    productSlug: '61st-red',
    desktopSrc: IMAGES.IMG_23.src,
    mobileSrc: IMAGES.IMG_23.src,
    alt: IMAGES.IMG_23.alt,
    canRender: PRODUCTS[1].gallery[0].src,
    eyebrow: '61ST RED · AMBER-RED MALTY STYLE',
    headline: 'RED, LIKE THE LAST SECOND SHOULD BE.',
    subcopy: 'Rich amber malt body with 0.0% alcohol. Currently Out of Stock — join Batch 1 waitlist.',
    ctaHref: '#drink-red',
    showCounter: false,
    accent: '#B83333',
  },
  {
    id: 'frost',
    productSlug: '61st-frost',
    desktopSrc: IMAGES.IMG_24.src,
    mobileSrc: IMAGES.IMG_24.src,
    alt: IMAGES.IMG_24.alt,
    canRender: PRODUCTS[2].gallery[0].src,
    eyebrow: '61ST FROST · CRISP ICE WHEAT STYLE',
    headline: 'FROST SO COLD IT STOPPED TIME.',
    subcopy: 'Sub-zero crispness, full tallboy ritual, zero hangovers. 0.0% alcohol. 100% yours.',
    ctaHref: '#drink-frost',
    showCounter: false,
    accent: '#56B6C2',
  },
];

export function HomeHeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[active];

  return (
    <section
      className="relative w-full bg-[#050505] bg-ld-grain border-b-2 border-[#CBA14F]/40 overflow-hidden"
      aria-label="Featured drinks carousel"
    >
      <div className="relative min-h-[78vh] lg:min-h-[84vh] flex items-center">
        {/* Background Campaign Image (Desktop & Mobile Crop on Slide 1) */}
        <picture className="absolute inset-0 w-full h-full">
          <source media="(max-width: 767px)" srcSet={slide.mobileSrc} />
          <img
            src={slide.desktopSrc}
            alt={slide.alt}
            className="w-full h-full object-cover opacity-85 transition-opacity duration-500"
          />
        </picture>

        {/* Heavy Scrim Overlay so Copy Pops cleanly */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/85 to-[#050505]/25"
          aria-hidden="true"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <ZeroBadge variant="gold" />
              <OutOfStockBadge />
              <span className="font-display text-xs tracking-[0.22em] text-white/85">
                {slide.eyebrow}
              </span>
            </div>

            {slide.showCounter && (
              <div>
                <WatchCounter size="lg" />
              </div>
            )}

            <h1 className="font-gothic text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.88] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.95)]">
              {slide.headline}
            </h1>

            <p className="text-base sm:text-xl text-white/85 max-w-xl leading-relaxed font-slab">
              {slide.subcopy}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={slide.ctaHref}
                className="btn-ld-gold px-8 py-4 text-lg"
              >
                NOTIFY ME →
              </a>
              <Link
                href={`/products/${slide.productSlug}`}
                className="btn-ld-outline px-7 py-4 text-lg"
              >
                EXPLORE THIS CAN
              </Link>
            </div>
          </div>

          {/* Floating Desktop Can Cutout Highlight */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <Link
              href={`/products/${slide.productSlug}`}
              className="group relative block p-4 border-2 border-white/15 bg-black/45 backdrop-blur-xs hover:border-[#CBA14F] transition-colors"
              aria-label={`Inspect ${slide.eyebrow}`}
            >
              <div
                className="absolute inset-0 opacity-25 group-hover:opacity-50 transition-opacity"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${slide.accent}, transparent 70%)`,
                }}
                aria-hidden="true"
              />
              <img
                src={slide.canRender}
                alt={slide.alt}
                className="relative z-10 h-[390px] w-auto object-contain transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2"
              />
              <span className="mt-2 block text-center font-display text-xs tracking-[0.2em] text-[#CBA14F]">
                0.0% TALLBOY · OUT OF STOCK
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Liquid Death Style Bottom Slider Control Strip */}
      <div className="relative z-20 bg-[#050505] border-t-2 border-white/15 px-4 sm:px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-xs tracking-[0.2em] text-[#CBA14F]">
              0{active + 1} / 0{SLIDES.length}
            </span>
            <div className="flex items-center gap-2">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Show slide ${idx + 1}: ${s.eyebrow}`}
                  className={`h-2.5 transition-all cursor-pointer ${
                    idx === active ? 'w-12 bg-[#CBA14F]' : 'w-6 bg-white/25 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="px-3.5 py-1.5 font-display text-xs uppercase tracking-[0.16em] border border-white/25 text-white/85 hover:border-[#CBA14F] hover:text-[#CBA14F] cursor-pointer"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
              aria-label="Previous slide"
              className="px-3.5 py-1.5 text-sm font-bold border border-white/25 text-white hover:border-[#CBA14F] hover:bg-[#CBA14F] hover:text-black cursor-pointer transition-colors"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
              aria-label="Next slide"
              className="px-3.5 py-1.5 text-sm font-bold border border-white/25 text-white hover:border-[#CBA14F] hover:bg-[#CBA14F] hover:text-black cursor-pointer transition-colors"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
