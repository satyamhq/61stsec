// ============================================================
// 61st Sec — Shared Sustainability Banner (§15.B.3, §15.C.4, F4)
// Full-bleed dark poster banner -> /pages/death-to-plastic
// Uses lightweight 260w WebP can derivatives with explicit width/height.
// ============================================================

import Link from 'next/link';
import { PRODUCTS } from '@/data/products';

export function SustainabilityBanner() {
  return (
    <section
      aria-label="Sustainability — Death to Plastic"
      className="relative w-full min-h-[420px] lg:min-h-[504px] flex items-center bg-[#000000] text-[#ffffff] overflow-hidden border-t-[3px] border-b-[3px] border-[#000000]"
    >
      <div
        className="absolute inset-0 flex items-center justify-around opacity-20 pointer-events-none select-none px-4"
        aria-hidden="true"
      >
        {PRODUCTS.map((p) => (
          <picture key={p.id}>
            <source srcSet={p.cardWebp} type="image/webp" />
            <img
              src={p.image}
              alt=""
              width={260}
              height={336}
              loading="lazy"
              className="h-[240px] sm:h-[320px] w-auto object-contain"
            />
          </picture>
        ))}
      </div>

      <div className="relative z-10 ld-container py-16 sm:py-20 text-center max-w-[780px] mx-auto space-y-5">
        <p className="ld-kicker">INFINITELY RECYCLABLE ALUMINUM</p>
        <h2 className="font-display text-[28px] sm:text-[34px] leading-[1.08] uppercase text-[#ffffff]">
          DEATH TO SINGLE-USE PLASTIC
        </h2>
        <p className="text-[16px] sm:text-[17px] leading-[1.55] text-[#f4f1ea] max-w-[620px] mx-auto">
          Plastic bottles pile into landfills for centuries. Every 12 fl oz can of 61st Sec Sparkling Energy comes in infinitely recyclable aluminum built to go back on the shelf again and again.
        </p>
        <div className="pt-2">
          <Link href="/pages/death-to-plastic" className="ld-btn ld-btn-outline-white">
            LEARN MORE<span className="sr-only"> about Death to Plastic</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
