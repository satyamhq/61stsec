// ============================================================
// 61st Sec — Homepage Hero Carousel (3 Slides, Auto/Manual/Pause)
// ============================================================
'use client';

import { useEffect, useState } from 'react';
import { IMAGES } from '@/data/images';
import { WatchCounter } from '@/components/brand/WatchCounter';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

const SLIDES = [
  {
    id: 'original',
    desktopSrc: IMAGES.IMG_22.src,
    mobileSrc: IMAGES.IMG_22.mobileSrc || IMAGES.IMG_22.src,
    alt: IMAGES.IMG_22.alt,
    eyebrow: '61ST ORIGINAL · CLASSIC LAGER-STYLE',
    headline: 'MEET THE ORIGINAL 61 SECONDS.',
    ctaHref: '#drink-original',
    showCounter: true,
  },
  {
    id: 'red',
    desktopSrc: IMAGES.IMG_23.src,
    mobileSrc: IMAGES.IMG_23.src,
    alt: IMAGES.IMG_23.alt,
    eyebrow: '61ST RED · AMBER-RED MALTY STYLE',
    headline: 'RED, LIKE THE LAST SECOND SHOULD BE.',
    ctaHref: '#drink-red',
    showCounter: false,
  },
  {
    id: 'frost',
    desktopSrc: IMAGES.IMG_24.src,
    mobileSrc: IMAGES.IMG_24.src,
    alt: IMAGES.IMG_24.alt,
    eyebrow: '61ST FROST · CRISP ICE WHEAT STYLE',
    headline: 'FROST SO COLD IT STOPPED TIME.',
    ctaHref: '#drink-frost',
    showCounter: false,
  },
];

export function HomeHeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[active];

  return (
    <section
      className="relative w-full bg-[#0A0A0A] border-b border-white/15 overflow-hidden"
      aria-label="Featured drinks carousel"
    >
      <div className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center">
        {/* Background Image (desktop & mobile crop on slide 1) */}
        <picture className="absolute inset-0 w-full h-full">
          <source media="(max-width: 767px)" srcSet={slide.mobileSrc} />
          <img
            src={slide.desktopSrc}
            alt={slide.alt}
            className="w-full h-full object-cover opacity-75"
          />
        </picture>
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <ZeroBadge variant="gold" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                {slide.eyebrow}
              </span>
            </div>

            {slide.showCounter && (
              <div>
                <WatchCounter size="md" />
              </div>
            )}

            <h1 className="font-gothic text-5xl sm:text-7xl lg:text-8xl leading-[0.92] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              {slide.headline}
            </h1>

            <p className="text-base sm:text-lg text-white/80 max-w-lg">
              The 61st second doesn&apos;t exist. Drink it anyway. 0.0% alcohol non-alcoholic beer — currently Out of Stock.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={slide.ctaHref}
                className="inline-block px-7 py-3.5 bg-[#C9A227] text-[#0A0A0A] font-display text-lg uppercase tracking-wider hover:bg-white transition-colors"
              >
                NOTIFY ME
              </a>
              <span className="px-4 py-3 border border-white/25 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                BATCH 1 · OUT OF STOCK
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="relative z-20 bg-[#0A0A0A]/90 border-t border-white/10 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Show slide ${idx + 1}: ${s.eyebrow}`}
                className={`h-2.5 transition-all cursor-pointer ${
                  idx === active ? 'w-10 bg-[#C9A227]' : 'w-5 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider border border-white/20 text-white/80 hover:border-[#C9A227] hover:text-[#C9A227] cursor-pointer"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
              aria-label="Previous slide"
              className="px-3 py-1 text-xs font-bold border border-white/20 text-white hover:border-[#C9A227] cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
              aria-label="Next slide"
              className="px-3 py-1 text-xs font-bold border border-white/20 text-white hover:border-[#C9A227] cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
