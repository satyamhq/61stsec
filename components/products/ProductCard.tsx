// ============================================================
// 61st Sec — Liquid Death Style Product Card
// Hover image swap, drink spotlight glow, 0.0% + Out of Stock, Notify Me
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
      className="group relative flex flex-col border-2 border-white/20 bg-[#0A0A0A] p-5 sm:p-6 transition-all duration-200 hover:border-[#CBA14F] hover:-translate-y-1 hover:shadow-[8px_8px_0_rgba(203,161,79,0.3)]"
    >
      {/* Top Stamp Badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <ZeroBadge variant="dark" />
        <OutOfStockBadge />
      </div>

      {/* Tallboy Can Stage with Hover Swap & Colourway Glow */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[3/4] w-full overflow-hidden bg-[#050505] border border-white/15 mb-5"
      >
        <div
          className="absolute inset-0 opacity-30 group-hover:opacity-55 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at 50% 48%, ${product.colourway.accent}, transparent 72%)`,
          }}
          aria-hidden="true"
        />

        <img
          src={frontImage.src}
          alt={frontImage.alt}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain p-4 transition-all duration-300 group-hover:opacity-0 group-hover:scale-105"
        />
        <img
          src={hoverImage.src}
          alt={hoverImage.alt}
          loading="lazy"
          className="absolute inset-0 z-10 h-full w-full object-contain p-4 opacity-0 scale-95 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105"
        />

        <span className="absolute bottom-2.5 left-2.5 z-20 px-2 py-0.5 bg-black/80 border border-white/20 font-display text-[10px] tracking-[0.18em] text-[#CBA14F] opacity-0 group-hover:opacity-100 transition-opacity">
          VIEW PRODUCT →
        </span>
      </Link>

      {/* Title & Tasting Style */}
      <div className="mb-5">
        <div className="flex items-center justify-between gap-2 mb-1">
          <p className="font-display text-xs uppercase tracking-[0.2em] text-[#CBA14F]">
            {SITE_CONFIG.canSize} · NON-ALCOHOLIC BEER
          </p>
          <span
            className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0"
            style={{ backgroundColor: product.colourway.canBg }}
            aria-hidden="true"
          />
        </div>

        <Link href={`/products/${product.slug}`} className="hover:text-[#CBA14F] transition-colors">
          <h3 className="font-gothic text-3xl sm:text-4xl text-white tracking-wide leading-tight">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs sm:text-sm text-white/70 mt-1">{product.style}</p>

        {product.price !== null && (
          <p className="mt-2 font-display text-xl text-[#CBA14F]">
            {SITE_CONFIG.currency} {product.price}
          </p>
        )}

        {showDescription && (
          <p className="mt-3 text-sm text-white/75 leading-relaxed">{product.description}</p>
        )}
      </div>

      {/* Disabled Buy Button + Working Notify Me */}
      <div className="mt-auto space-y-3.5 pt-4 border-t border-white/15">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="w-full py-2.5 px-4 font-display text-xs uppercase tracking-[0.2em] bg-white/10 text-white/45 border-2 border-white/15 cursor-not-allowed"
        >
          OUT OF STOCK
        </button>

        <div>
          <p className="font-display text-[11px] uppercase tracking-[0.18em] text-[#CBA14F] mb-1.5">
            NOTIFY ME WHEN {product.shortName} DROPS:
          </p>
          <NotifyMeForm
            formType="notify"
            productSlug={product.slug}
            buttonLabel="NOTIFY ME"
            placeholder="you@email.com"
          />
        </div>
      </div>
    </article>
  );
}
