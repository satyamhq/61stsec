// ============================================================
// 61st Sec — 4-Can Flavour Composite Panel (F6)
// Uses ONLY the 4 supplied Sparkling Energy can assets on their flavour surfaces.
// Keeps hero cover.png exclusive to Homepage Hero Slide 1.
// ============================================================

import { PRODUCTS } from '@/data/products';

export function FourCanBanner() {
  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-4 border-[3px] border-[#ffffff] overflow-hidden"
      aria-label="61st Sec Sparkling Energy 4-flavour lineup"
    >
      {PRODUCTS.map((product) => (
        <div
          key={product.slug}
          className="flex flex-col items-center justify-between p-4 sm:p-5 text-center"
          style={{ backgroundColor: product.colors.surface }}
        >
          <picture>
            <source srcSet={product.cardWebp} type="image/webp" />
            <img
              src={product.image}
              alt={product.alt}
              width={260}
              height={336}
              className="h-[150px] sm:h-[180px] w-auto object-contain"
            />
          </picture>
          <p className="mt-2 font-display text-[15px] leading-none uppercase text-[#ffffff] tracking-[0.04em]">
            {product.name}
          </p>
        </div>
      ))}
    </div>
  );
}
