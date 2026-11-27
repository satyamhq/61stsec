// ============================================================
// 61st Sec — Liquid Death Style Product Gallery
// 5 Images, Large Studio Frame, Keyboard Prev/Next, Thumbnails
// ============================================================
'use client';

import { useState } from 'react';
import type { ProductImage } from '@/data/products';

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = images[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/5] w-full bg-[#080808] border-2 border-white/20 overflow-hidden shadow-[6px_6px_0_rgba(203,161,79,0.22)]">
        <img
          src={current.src}
          alt={current.alt}
          className="w-full h-full object-contain p-4 sm:p-6"
        />

        <button
          type="button"
          onClick={prev}
          aria-label="Previous product image"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/90 border-2 border-white/30 text-white hover:border-[#CBA14F] hover:bg-[#CBA14F] hover:text-black flex items-center justify-center font-bold cursor-pointer transition-colors"
        >
          ←
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next product image"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/90 border-2 border-white/30 text-white hover:border-[#CBA14F] hover:bg-[#CBA14F] hover:text-black flex items-center justify-center font-bold cursor-pointer transition-colors"
        >
          →
        </button>

        <span className="absolute bottom-3 left-3 px-3 py-1 bg-black/90 border border-[#CBA14F]/50 font-display text-xs tracking-[0.16em] text-[#CBA14F]">
          0{activeIndex + 1} / 0{images.length} · {current.label}
        </span>
      </div>

      {/* 5 Thumbnails */}
      <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
        {images.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${img.label}`}
            className={`aspect-square bg-[#0C0C0C] border-2 overflow-hidden p-1.5 cursor-pointer transition-all ${
              idx === activeIndex
                ? 'border-[#CBA14F] scale-105'
                : 'border-white/20 hover:border-white/60 opacity-75 hover:opacity-100'
            }`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
