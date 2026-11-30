// ============================================================
// 61st Sec — Homepage Full-Bleed Hero Carousel (§2, §15.B.1, F4, §7.3)
// Slide 1 serves responsive 390w/768w/1440w/2320w WebP hero-cover derivatives.
// Touch swipe supported + auto-rotate pauses on hover or touch.
// ============================================================
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';

export function HomeHeroCarousel() {
  const totalSlides = 1 + PRODUCTS.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => clearInterval(id);
  }, [paused, totalSlides]);

  const goPrev = () => setActive((prev) => (prev - 1 + totalSlides) % totalSlides);
  const goNext = () => setActive((prev) => (prev + 1) % totalSlides);

  const handleTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-label="Featured 61st Sec Sparkling Energy"
      className="relative w-full bg-[#000000] text-[#ffffff] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slide 1: Supplied Hero Cover (responsive 390w/768w/1440w/2320w WebP, uncropped) */}
      {active === 0 && (
        <div className="min-h-[540px] lg:min-h-[680px] flex flex-col justify-between pt-[84px] lg:pt-[110px] pb-16 bg-[#000000]">
          <div className="ld-container w-full mb-4 lg:mb-6">
            <h1 className="ld-h1-hero text-[#ffffff]">DEATH TO DROWSY</h1>
          </div>

          <div className="w-full overflow-hidden my-auto">
            <picture>
              <source
                srcSet="/images/hero-cover-390.webp 390w, /images/hero-cover-820.webp 820w, /images/hero-cover-1440.webp 1440w, /images/hero-cover-2320.webp 2320w"
                sizes="100vw"
                type="image/webp"
              />
              <img
                src="/images/hero-cover-1440.webp"
                alt="61st Sec Sparkling Energy hero lineup banner — Death to Drowsy"
                width={2320}
                height={464}
                fetchPriority="high"
                decoding="sync"
                className="w-full h-auto block object-contain"
              />
            </picture>
          </div>

          <div className="ld-container w-full mt-5 lg:mt-6 flex flex-col items-start gap-4">
            <p className="text-[16px] sm:text-[19px] text-[#f4f1ea] max-w-[600px]">
              The Easy-Drinking Energy Drink — zero sugar, 5 calories, 100mg unextreme caffeine.
            </p>
            <div>
              <Link href="/collections/beverages" className="ld-btn ld-btn-outline-white">
                SHOP NOW
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Slides 2–5: Individual Flavour Spotlights on Flavour Colours */}
      {active > 0 && (() => {
        const product = PRODUCTS[active - 1];
        return (
          <div
            className="min-h-[540px] lg:min-h-[680px] flex items-center pt-[88px] lg:pt-[110px] pb-16"
            style={{ backgroundColor: product.colors.surface }}
          >
            <div className="ld-container w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                {product.badge && (
                  <span className="inline-block bg-[#000000] text-[#ffffff] px-3 py-1 text-[11px] font-black tracking-[0.12em] uppercase">
                    {product.badge}
                  </span>
                )}
                <p className="text-[12.5px] font-black tracking-[0.26em] uppercase text-[#ffffff]">
                  SPARKLING ENERGY · 12 FL. OZ. (355 ML)
                </p>
                <h2 className="ld-h1-hero text-[#ffffff]">{product.name}</h2>
                <p className="text-[18px] sm:text-[21px] font-semibold text-[#ffffff]/95">
                  {product.flavourNote} — 5 calories, zero sugar, 100mg unextreme caffeine.
                </p>
                <div className="pt-2">
                  <Link href={`/products/${product.slug}`} className="ld-btn ld-btn-outline-white">
                    SHOP {product.name}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center">
                <picture>
                  <source srcSet={product.webp} type="image/webp" />
                  <img
                    src={product.image}
                    alt={product.alt}
                    width={439}
                    height={568}
                    loading="lazy"
                    className="h-[290px] sm:h-[390px] lg:h-[440px] w-auto object-contain"
                  />
                </picture>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Carousel Controls: >= 44x44px Touch Targets */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous hero slide"
        className="absolute left-3 sm:left-6 bottom-2 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 w-11 h-11 bg-[#000000]/80 text-[#ffffff] border border-[#ffffff] flex items-center justify-center hover:bg-[#c9a227] hover:text-[#000000] hover:border-[#c9a227] transition-colors cursor-pointer z-20"
      >
        ←
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next hero slide"
        className="absolute right-3 sm:right-6 bottom-2 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 w-11 h-11 bg-[#000000]/80 text-[#ffffff] border border-[#ffffff] flex items-center justify-center hover:bg-[#c9a227] hover:text-[#000000] hover:border-[#c9a227] transition-colors cursor-pointer z-20"
      >
        →
      </button>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-0 z-20">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Go to hero slide ${idx + 1}`}
            aria-current={active === idx ? 'true' : undefined}
            className="w-11 h-11 flex items-center justify-center cursor-pointer"
          >
            <span
              className={`w-3 h-3 border border-[#ffffff] transition-colors block ${
                active === idx ? 'bg-[#c9a227] border-[#c9a227]' : 'bg-transparent'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
