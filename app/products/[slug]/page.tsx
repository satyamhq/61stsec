// ============================================================
// 61st Sec — Pages 3-5: Product Detail Page (/products/[slug], §§6–7 Spec)
// 2-col split (gallery | white buy box 26px pad, gap 44px)
// Swatches = 52px circles, 3px black border.
// Black sustainability banner (pad 30px) -> Cross-sell other 2 drinks.
// ============================================================

import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS, getProductBySlug, getOtherProducts } from '@/data/products';
import { IMAGES } from '@/data/images';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getProductSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ProductGallery } from '@/components/products/ProductGallery';
import { ProductCard } from '@/components/products/ProductCard';
import { PdpPurchaseOptionsStub, PdpAccordions } from '@/components/products/PdpAccordions';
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
    return buildPageMetadata({
      title: '61st Sec: Not Found — Non-Alcoholic Beer, 0.0% Alcohol',
      description: 'Product not found.',
      path: '/collections/beverages',
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `61st Sec: ${product.name} — Non-Alcoholic Beer, 0.0% Alcohol`,
    description: `${product.name} is a ${product.style.toLowerCase()} with 0.0% alcohol in a ${SITE_CONFIG.canSize} tallboy can. ${product.description}`,
    path: `/products/${product.slug}`,
    image: product.gallery[0].src,
    imageAlt: product.gallery[0].alt,
    keywords: [product.name, product.style, '0.0% ABV beer', 'alcohol-free tallboy'],
  });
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
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getProductSchema(product),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Drinks', path: '/collections/beverages' },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
        ]}
      />

      {/* Main Product 2-Col Split (gap 44px) */}
      <section className="ld-container ld-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[44px] items-start">
          {/* Left: Product Gallery */}
          <div className="lg:sticky lg:top-[110px]">
            <ProductGallery images={product.gallery} />
          </div>

          {/* Right: White Buy Box (3px black border, padding 26px §6) */}
          <div className="bg-[#ffffff] border-[3px] border-[#000000] p-[26px] space-y-6">
            <div className="space-y-3">
              <p className="ld-kicker text-[#8a6d35]">
                NON-ALCOHOLIC BEER · {SITE_CONFIG.canSize} TALLBOY
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <ZeroBadge />
                <OutOfStockBadge />
              </div>
              <h1 className="ld-h1-page text-[#000000]">{product.name}</h1>
              <p className="ld-lead text-[#151515]">{product.style}</p>
              {product.price !== null && (
                <p className="font-display text-[28px] font-black text-[#000000]">
                  {SITE_CONFIG.currencySymbol}{product.price.toFixed(2)}{' '}
                  <span className="text-[14px] font-bold tracking-[0.12em] text-[#6b6b6b]">
                    {SITE_CONFIG.currency}
                  </span>
                </p>
              )}
            </div>

            {/* Drink Swatches: 52px circles, 3px black border (§6) */}
            <div className="space-y-3 pt-4 border-t-[3px] border-[#e5e0d3]">
              <p className="text-[12.5px] font-black uppercase tracking-[0.18em] text-[#151515]">
                CHOOSE FLAVOUR
              </p>
              <div className="flex flex-wrap items-center gap-4">
                {PRODUCTS.map((p) => {
                  const isCurrent = p.slug === product.slug;
                  return (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      aria-label={p.name}
                      title={p.name}
                      className="flex flex-col items-center gap-1.5 group"
                    >
                      <span
                        className={`swatch-circle w-[52px] h-[52px] border-[3px] border-[#000000] block transition-transform duration-150 group-hover:scale-105 ${
                          isCurrent ? 'ring-[3px] ring-[#c9a227] ring-offset-2' : ''
                        }`}
                        style={{ backgroundColor: p.colourway.canBg }}
                      />
                      <span
                        className={`text-[11px] font-black uppercase tracking-[0.08em] ${
                          isCurrent ? 'text-[#8a6d35] underline' : 'text-[#151515]'
                        }`}
                      >
                        {p.shortName}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quick Spec DL */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#f4f1ea] border-[3px] border-[#000000] text-[13.5px]">
              <div>
                <dt className="font-black uppercase text-[#6b6b6b] text-[11px]">ABV</dt>
                <dd className="font-black text-[#000000] mt-0.5">{product.abv} Alcohol</dd>
              </div>
              <div>
                <dt className="font-black uppercase text-[#6b6b6b] text-[11px]">Format</dt>
                <dd className="font-semibold text-[#000000] mt-0.5">{SITE_CONFIG.canSize}</dd>
              </div>
              <div>
                <dt className="font-black uppercase text-[#6b6b6b] text-[11px]">Colourway</dt>
                <dd className="font-semibold text-[#000000] mt-0.5">{product.colourway.name}</dd>
              </div>
              <div>
                <dt className="font-black uppercase text-[#6b6b6b] text-[11px]">Stock</dt>
                <dd className="font-black text-[#8e1f1f] mt-0.5">0 (Out of Stock)</dd>
              </div>
            </dl>

            <PdpPurchaseOptionsStub />

            {/* Disabled Size & Quantity (52px height §6) */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[12.5px] font-black uppercase tracking-[0.12em] text-[#151515] mb-1.5">
                  CAN SIZE
                </label>
                <select
                  disabled
                  aria-disabled="true"
                  defaultValue={SITE_CONFIG.canSize}
                  className="w-full h-[52px] px-[14px] text-[15px] bg-[#f4f1ea] border-[3px] border-[#9a958a] text-[#6b6b6b] cursor-not-allowed"
                >
                  <option value={SITE_CONFIG.canSize}>{SITE_CONFIG.canSize} Tallboy</option>
                </select>
              </div>
              <div>
                <label className="block text-[12.5px] font-black uppercase tracking-[0.12em] text-[#151515] mb-1.5">
                  QUANTITY
                </label>
                <input
                  type="number"
                  disabled
                  aria-disabled="true"
                  value={0}
                  readOnly
                  className="w-full h-[52px] px-[14px] text-[15px] bg-[#f4f1ea] border-[3px] border-[#9a958a] text-[#6b6b6b] cursor-not-allowed"
                />
              </div>
            </div>

            {/* Disabled Buy Button (height 56px, exact label OUT OF STOCK) */}
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="btn-disabled w-full"
            >
              OUT OF STOCK
            </button>

            {/* Notify Me Box */}
            <div className="p-4 bg-[#f4f1ea] border-[3px] border-[#000000] space-y-2.5">
              <p className="text-[12.5px] font-black uppercase tracking-[0.16em] text-[#8a6d35]">
                NOTIFY ME WHEN {product.shortName} DROPS
              </p>
              <NotifyMeForm
                formType="notify"
                productSlug={product.slug}
                buttonLabel="NOTIFY ME"
                placeholder="you@email.com"
                variant="light"
                compactBorder
              />
            </div>

            <Link href="/pages/where-to-buy" className="btn-primary w-full">
              FIND IN STORE →
            </Link>

            <PdpAccordions
              description={product.description}
              tastingNotes={product.tastingNotes}
            />
          </div>
        </div>
      </section>

      {/* Black Sustainability Banner (padding 30px §7) */}
      <section className="bg-[#000000] text-[#ffffff] py-[30px] border-y-[3px] border-[#000000]">
        <div className="ld-container flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="ld-kicker">ALUMINIUM OVER PLASTIC</p>
            <h2 className="ld-h2 text-[#ffffff]">
              KILL PLASTIC. CAN EVERYTHING.
            </h2>
          </div>
          <Link href="/pages/kill-plastic" className="btn-gold shrink-0">
            READ THE MISSION →
          </Link>
        </div>
      </section>

      {/* Cross-Sell Grid: Other 2 Drinks */}
      <section className="bg-[#f4f1ea] text-[#0a0a0a] ld-section">
        <div className="ld-container space-y-10">
          <div className="space-y-2 max-w-[640px]">
            <p className="ld-kicker text-[#8a6d35]">MORE 0.0% BEERS</p>
            <h2 className="ld-h2 text-[#000000]">BUT WAIT, THERE&apos;S MORE…</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {others.map((other) => (
              <ProductCard key={other.id} product={other} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
