// ============================================================
// 61st Sec — Product Card (Tallboy, Out of Stock, Notify Me)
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

  return (
    <article
      id={id}
      className="flex flex-col border border-white/15 bg-[#0F0F0F] p-5 sm:p-6 transition-colors hover:border-[#C9A227]/60"
    >
      {/* Badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <ZeroBadge variant="dark" />
        <OutOfStockBadge />
      </div>

      {/* Tallboy Can Image */}
      <Link
        href={`/products/${product.slug}`}
        className="group relative block aspect-[3/4] w-full overflow-hidden bg-[#0A0A0A] border border-white/10 mb-5"
      >
        <img
          src={frontImage.src}
          alt={frontImage.alt}
          loading="lazy"
          className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Title & Style */}
      <div className="mb-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A227] font-semibold mb-1">
          {SITE_CONFIG.canSize} · NON-ALCOHOLIC BEER
        </p>
        <Link href={`/products/${product.slug}`} className="hover:text-[#C9A227] transition-colors">
          <h3 className="font-display text-2xl sm:text-3xl uppercase text-white tracking-wide">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-white/60 mt-1">{product.style}</p>
        {product.price !== null && (
          <p className="mt-2 font-display text-lg text-[#C9A227]">
            {SITE_CONFIG.currency} {product.price}
          </p>
        )}
        {showDescription && (
          <p className="mt-3 text-sm text-white/75 leading-relaxed">{product.description}</p>
        )}
      </div>

      {/* Disabled Buy Button + Working Notify Me */}
      <div className="mt-auto space-y-3 pt-2 border-t border-white/10">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="w-full py-2.5 px-4 text-xs font-display uppercase tracking-widest bg-white/10 text-white/45 border border-white/15 cursor-not-allowed"
        >
          OUT OF STOCK
        </button>

        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/70 mb-1.5 font-semibold">
            Notify me when {product.name} drops:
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
