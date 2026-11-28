// ============================================================
// 61st Sec — Product Gallery PDP (§6 Exact Spec)
// Main image height 560px desktop / 420px mobile, 3.5px black border.
// 5 thumbnails 76x76, 2.5px border, active thumb gold border. Prev/Next arrows.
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
      <div className="relative h-[420px] md:h-[560px] w-full bg-[#000000] border-[3.5px] border-[#000000] overflow-hidden">
        <img
          src={current.src}
          alt={current.alt}
          className="w-full h-full object-contain p-4"
        />

        <button
          type="button"
          onClick={prev}
          aria-label="Previous product image"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#ffffff] border-[3px] border-[#000000] text-[#000000] hover:bg-[#c9a227] flex items-center justify-center font-black cursor-pointer transition-colors duration-150"
        >
          ←
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next product image"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#ffffff] border-[3px] border-[#000000] text-[#000000] hover:bg-[#c9a227] flex items-center justify-center font-black cursor-pointer transition-colors duration-150"
        >
          →
        </button>

        <span className="absolute bottom-3 left-3 px-3 py-1.5 bg-[#000000] border-2 border-[#c9a227] text-[12px] font-black uppercase tracking-[0.14em] text-[#c9a227]">
          0{activeIndex + 1} / 0{images.length} · {current.label}
        </span>
      </div>

      {/* 5 Thumbnails 76x76px, 2.5px border, active gold */}
      <div className="flex flex-wrap gap-3">
        {images.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${img.label}`}
            className={`w-[76px] h-[76px] bg-[#000000] border-[2.5px] overflow-hidden p-1 cursor-pointer transition-colors duration-150 ${
              idx === activeIndex
                ? 'border-[#c9a227]'
                : 'border-[#000000] opacity-75 hover:opacity-100'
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
