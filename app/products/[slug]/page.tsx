// ============================================================
// 61st Sec — Pages 3-5: Product Page Template (/products/[slug])
// ============================================================

import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS, getProductBySlug, getOtherProducts } from '@/data/products';
import { IMAGES } from '@/data/images';
import { SITE_CONFIG } from '@/lib/site-config';
import { ProductGallery } from '@/components/products/ProductGallery';
import { ProductCard } from '@/components/products/ProductCard';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: '61st Sec: Not Found — Non-Alcoholic Beer, 0.0% Alcohol',
    };
  }
  return {
    title: `61st Sec: ${product.name} — Non-Alcoholic Beer, 0.0% Alcohol`,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const others = getOtherProducts(product.slug);

  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* 2. Gallery (5 images) */}
          <div className="lg:col-span-6">
            <ProductGallery images={product.gallery} />
          </div>

          {/* 3. Buy Box & 4. Description */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227] mb-2">
                NON-ALCOHOLIC BEER / {product.shortName}
              </p>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <ZeroBadge variant="gold" />
                <OutOfStockBadge />
              </div>
              <h1 className="font-display text-4xl sm:text-6xl uppercase text-white">
                {product.name}
              </h1>
              <p className="text-sm text-white/65 mt-1">{product.style}</p>
              {product.price !== null && (
                <p className="mt-3 font-display text-2xl text-[#C9A227]">
                  {SITE_CONFIG.currency} {product.price}
                </p>
              )}
            </div>

            {/* Drink Switcher (Swatches) */}
            <div className="space-y-2 pt-2 border-t border-white/15">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">
                SWITCH FLAVOUR
              </p>
              <div className="flex flex-wrap gap-3">
                {PRODUCTS.map((p) => {
                  const isCurrent = p.slug === product.slug;
                  return (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors ${
                        isCurrent
                          ? 'border-[#C9A227] bg-[#C9A227]/15 text-[#C9A227]'
                          : 'border-white/20 text-white/80 hover:border-white/50'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/30"
                        style={{ backgroundColor: p.colourway.canBg }}
                        aria-hidden="true"
                      />
                      {p.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Disabled Size & Quantity */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-1.5">
                  CAN SIZE
                </label>
                <select
                  disabled
                  aria-disabled="true"
                  defaultValue={SITE_CONFIG.canSize}
                  className="w-full px-3 py-2.5 text-sm bg-white/5 border border-white/15 text-white/50 cursor-not-allowed"
                >
                  <option value={SITE_CONFIG.canSize}>{SITE_CONFIG.canSize} Tallboy</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.16em] text-white/60 mb-1.5">
                  QUANTITY
                </label>
                <input
                  type="number"
                  disabled
                  aria-disabled="true"
                  value={0}
                  readOnly
                  className="w-full px-3 py-2.5 text-sm bg-white/5 border border-white/15 text-white/50 cursor-not-allowed"
                />
              </div>
            </div>

            {/* Disabled Main Buy Button */}
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full py-4 px-6 bg-white/10 text-white/45 border border-white/15 font-display text-xl uppercase tracking-widest cursor-not-allowed"
            >
              OUT OF STOCK
            </button>

            {/* Working Notify Me */}
            <div className="p-5 bg-[#111111] border border-[#C9A227]/40 space-y-2.5">
              <p className="font-display text-lg uppercase tracking-wide text-[#C9A227]">
                NOTIFY ME WHEN {product.shortName} DROPS
              </p>
              <NotifyMeForm
                formType="notify"
                productSlug={product.slug}
                buttonLabel="NOTIFY ME"
                placeholder="you@email.com"
              />
            </div>

            <Link
              href="/pages/where-to-buy"
              className="block w-full text-center py-3 px-4 border border-white/25 text-xs font-bold uppercase tracking-[0.18em] text-white hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
            >
              FIND IN STORE
            </Link>

            {/* 4. Description */}
            <div className="pt-4 border-t border-white/15 space-y-3">
              <h2 className="font-display text-2xl uppercase text-white">ABOUT THIS BREW</h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {product.description}
              </p>
              <ul className="space-y-1.5 text-xs text-white/65 list-disc list-inside">
                {product.tastingNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sustainability Banner (IMG-31) */}
      <section className="border-y border-white/15 bg-[#0F0F0F]">
        <Link href="/pages/kill-plastic" className="block relative overflow-hidden group">
          <img
            src={IMAGES.IMG_31.src}
            alt={IMAGES.IMG_31.alt}
            loading="lazy"
            className="w-full h-44 sm:h-56 object-cover opacity-75 group-hover:opacity-95 transition-opacity"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-black/40">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227]">
              ALUMINIUM OVER PLASTIC
            </p>
            <p className="font-display text-2xl sm:text-4xl uppercase text-white mt-1">
              WHY WE BREW IN INFINITELY RECYCLABLE CANS →
            </p>
          </div>
        </Link>
      </section>

      {/* 7. "BUT WAIT, THERE'S MORE..." Cross-Sell */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-display text-3xl sm:text-5xl uppercase text-white mb-8">
          BUT WAIT, THERE&apos;S MORE…
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {others.map((other) => (
            <ProductCard key={other.id} product={other} />
          ))}
        </div>
      </section>

      {/* 8. Email Signup */}
      <section className="bg-[#F4F1EA] text-[#111111] py-14 px-4 sm:px-6 border-t border-black/15">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl uppercase">
            DON&apos;T MISS THE 61ST SECOND
          </h2>
          <NotifyMeForm
            formType="notify"
            productSlug={product.slug}
            buttonLabel="NOTIFY ME"
            placeholder="you@email.com"
            variant="light"
            className="max-w-md mx-auto"
          />
        </div>
      </section>
    </div>
  );
}
