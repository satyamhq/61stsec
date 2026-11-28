// ============================================================
// 61st Sec — Homepage Hero Carousel (§6 Exact Spec)
// Height min(88vh, 760px) desktop / 520px mobile.
// Background hero + dark left-to-right gradient overlay.
// Content = 61-counter + H1 + lead + gold CTA (56px) + 0.0% badge.
// 3 slides auto-rotating every 6s, pause on hover, dots + prev/next + pause.
// ============================================================
'use client';

import { useEffect, useState } from 'react';
import { IMAGES } from '@/data/images';
import { SecondCounter } from '@/components/brand/SecondCounter';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';

const SLIDES = [
  {
    id: 'original',
    desktopSrc: IMAGES.IMG_22.src,
    mobileSrc: IMAGES.IMG_22.mobileSrc || IMAGES.IMG_22.src,
    alt: IMAGES.IMG_22.alt,
    kicker: '61ST ORIGINAL · CLASSIC LAGER-STYLE',
    headline: 'MEET THE ORIGINAL 61 SECONDS.',
    lead: '0.0% alcohol non-alcoholic beer brewed for the extra second nobody puts on the schedule.',
    ctaHref: '#drink-original',
    showCounter: true,
  },
  {
    id: 'red',
    desktopSrc: IMAGES.IMG_23.src,
    mobileSrc: IMAGES.IMG_23.src,
    alt: IMAGES.IMG_23.alt,
    kicker: '61ST RED · AMBER-RED MALTY STYLE',
    headline: 'RED, LIKE THE LAST SECOND SHOULD BE.',
    lead: 'Rich amber-red malt character, zero intoxication, currently Out of Stock until Batch 1 drops.',
    ctaHref: '#drink-red',
    showCounter: false,
  },
  {
    id: 'frost',
    desktopSrc: IMAGES.IMG_24.src,
    mobileSrc: IMAGES.IMG_24.src,
    alt: IMAGES.IMG_24.alt,
    kicker: '61ST FROST · CRISP ICE WHEAT STYLE',
    headline: 'FROST SO COLD IT STOPPED TIME.',
    lead: 'Crushed-ice crisp wheat-style refreshment in an infinitely recyclable 500 ml aluminium tallboy.',
    ctaHref: '#drink-frost',
    showCounter: false,
  },
];

export function HomeHeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused || hoverPaused) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, hoverPaused]);

  const slide = SLIDES[active];

  return (
    <section
      className="relative w-full bg-[#000000] text-[#ffffff] overflow-hidden border-b-[3px] border-[#000000]"
      aria-label="Featured drinks carousel"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      <div className="relative h-[520px] md:h-[min(88vh,760px)] flex items-center">
        {/* Background Hero Photography */}
        <picture className="absolute inset-0 w-full h-full">
          <source media="(max-width: 767px)" srcSet={slide.mobileSrc} />
          <img
            src={slide.desktopSrc}
            alt={slide.alt}
            className="w-full h-full object-cover"
          />
        </picture>

        {/* Dark Left-to-Right Overlay Gradient for Text (§2 & §6) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.72) 52%, rgba(0,0,0,0.28) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 ld-container w-full py-10">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <ZeroBadge />
              <OutOfStockBadge />
              <span className="ld-kicker">{slide.kicker}</span>
            </div>

            {slide.showCounter && (
              <div>
                <SecondCounter size="hero" />
              </div>
            )}

            <h1 className="ld-h1-hero text-[#ffffff]">
              {slide.headline}
            </h1>

            <p className="ld-lead text-[#f4f1ea] max-w-xl">
              {slide.lead}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href={slide.ctaHref} className="btn-gold">
                NOTIFY ME →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Controls Bar (dots + prev/next + pause) */}
      <div className="relative z-20 bg-[#000000] border-t border-[#2a2a2a] py-3">
        <div className="ld-container flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-[12.5px] font-black uppercase tracking-[0.2em] text-[#c9a227]">
              0{active + 1} / 0{SLIDES.length}
            </span>
            <div className="flex items-center gap-2">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Show slide ${idx + 1}: ${s.kicker}`}
                  className={`h-3 transition-all duration-150 cursor-pointer ${
                    idx === active ? 'w-12 bg-[#c9a227]' : 'w-6 bg-[#f4f1ea]/35 hover:bg-[#ffffff]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="h-9 px-4 border-2 border-[#f4f1ea]/40 text-[#ffffff] text-[12px] font-black uppercase tracking-[0.12em] hover:border-[#c9a227] hover:text-[#c9a227] cursor-pointer transition-colors duration-150"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
              aria-label="Previous slide"
              className="w-9 h-9 border-2 border-[#f4f1ea]/40 text-[#ffffff] text-sm font-black hover:bg-[#c9a227] hover:text-[#000000] hover:border-[#c9a227] cursor-pointer transition-colors duration-150"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
              aria-label="Next slide"
              className="w-9 h-9 border-2 border-[#f4f1ea]/40 text-[#ffffff] text-sm font-black hover:bg-[#c9a227] hover:text-[#000000] hover:border-[#c9a227] cursor-pointer transition-colors duration-150"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
