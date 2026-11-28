// ============================================================
// 61st Sec — Product Card (§6 Exact Spec)
// White bg, 3px black border, radius 0.
// Can image height 340px desktop / 280px mobile, object-cover.
// Body padding 20px. Full-width stacked buttons, gap 10px.
// Hover: card lifts with hard shadow 8px 8px 0 #000 (150ms).
// ============================================================
'use client';

import Link from 'next/link';
import type { Product } from '@/data/products';
import { SITE_CONFIG } from '@/lib/site-config';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';

export function ProductCard({
  product,
  id,
  showDescription = false,
}: {
  product: Product;
  id?: string;
  showDescription?: boolean;
}) {
  const frontImage = product.gallery[0];
  const hoverImage = product.gallery[1] || product.gallery[0];

  return (
    <article
      id={id}
      className="group flex flex-col bg-[#ffffff] text-[#0a0a0a] border-[3px] border-[#000000] ld-card-hover"
    >
      {/* Can Image Stage: 340px desktop / 280px mobile, object-contain + 3/4 hover swap */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block h-[280px] md:h-[340px] w-full bg-[#090909] border-b-[3px] border-[#000000] overflow-hidden"
      >
        <img
          src={frontImage.src}
          alt={frontImage.alt}
          loading="lazy"
          className="h-full w-full object-contain py-2 transition-opacity duration-200 group-hover:opacity-0"
        />
        <img
          src={hoverImage.src}
          alt={hoverImage.alt}
          loading="lazy"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-contain py-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <ZeroBadge />
          <OutOfStockBadge />
        </div>
      </Link>

      {/* Body Padding 20px */}
      <div className="p-[20px] flex-1 flex flex-col justify-between gap-[16px]">
        <div>
          <p className="text-[12.5px] font-black uppercase tracking-[0.2em] text-[#8a6d35] mb-1">
            {SITE_CONFIG.canSize} · NON-ALCOHOLIC BEER
          </p>
          <Link href={`/products/${product.slug}`} className="hover:text-[#8a6d35] transition-colors duration-150">
            <h3 className="ld-h3 text-[#0a0a0a]">{product.name}</h3>
          </Link>
          <p className="text-[14px] text-[#151515] mt-1">{product.style}</p>

          {product.price !== null && (
            <p className="mt-2 font-display text-[22px] font-black text-[#0a0a0a]">
              {SITE_CONFIG.currencySymbol}{product.price.toFixed(2)}
            </p>
          )}

          {showDescription && (
            <p className="mt-3 text-[15px] text-[#151515] leading-[1.5]">
              {product.description}
            </p>
          )}
        </div>

        {/* Full-width stacked controls, gap 10px */}
        <div className="flex flex-col gap-[10px]">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="btn-disabled w-full"
          >
            OUT OF STOCK
          </button>

          <NotifyMeForm
            formType="notify"
            productSlug={product.slug}
            buttonLabel="NOTIFY ME"
            placeholder="you@email.com"
            variant="light"
            compactBorder
          />
        </div>
      </div>
    </article>
  );
}
