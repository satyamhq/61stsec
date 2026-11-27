// ============================================================
// 61st Sec — Product Gallery (5 Images, Thumbnails, Prev/Next)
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
      <div className="relative aspect-[4/5] w-full bg-[#111111] border border-white/15 overflow-hidden">
        <img
          src={current.src}
          alt={current.alt}
          className="w-full h-full object-contain p-4"
        />

        <button
          type="button"
          onClick={prev}
          aria-label="Previous product image"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/80 border border-white/25 text-white hover:border-[#C9A227] hover:text-[#C9A227] flex items-center justify-center cursor-pointer"
        >
          ←
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next product image"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/80 border border-white/25 text-white hover:border-[#C9A227] hover:text-[#C9A227] flex items-center justify-center cursor-pointer"
        >
          →
        </button>

        <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/80 border border-white/15 text-[11px] font-mono text-white/80">
          {activeIndex + 1} / {images.length} · {current.label}
        </span>
      </div>

      {/* 5 Thumbnails */}
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {images.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${img.label}`}
            className={`aspect-square bg-[#111111] border overflow-hidden p-1 cursor-pointer transition-colors ${
              idx === activeIndex
                ? 'border-[#C9A227]'
                : 'border-white/15 hover:border-white/40'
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
