// ============================================================
// 61st Sec — Pages 3-5: Product Page Template (/products/[slug])
// Full Schema.org Product + OutOfStock Offer + BreadcrumbList + <dl> AEO facts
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
import { TornEdge } from '@/components/brand/TornEdge';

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
    <div className="bg-[#050505] bg-ld-grain text-white">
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

      {/* Breadcrumb Bar */}
      <div className="border-b border-white/10 bg-[#080808]">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 font-display text-xs tracking-[0.18em] text-white/60"
        >
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <Link href="/collections/beverages" className="hover:text-[#CBA14F]">DRINKS</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky 5-Image Gallery on Desktop */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <ProductGallery images={product.gallery} />
          </div>

          {/* Right Buy Box */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-display text-xs uppercase tracking-[0.22em] text-[#CBA14F] mb-2">
                NON-ALCOHOLIC BEER · {SITE_CONFIG.canSize} TALLBOY
              </p>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <ZeroBadge variant="gold" />
                <OutOfStockBadge />
              </div>
              <h1 className="font-gothic text-5xl sm:text-7xl leading-[0.9] text-white">
                {product.name}
              </h1>
              <p className="text-sm sm:text-base text-white/75 mt-2 font-slab">
                {product.style}
              </p>
              {product.price !== null && (
                <p className="mt-3 font-display text-2xl text-[#CBA14F]">
                  {SITE_CONFIG.currency} {product.price}
                </p>
              )}
            </div>

            {/* Structured Quick Specs <dl> for AI & Search Engines */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#0B0B0B] border border-white/15 text-xs">
              <div>
                <dt className="font-display tracking-[0.16em] text-white/50">ABV</dt>
                <dd className="font-mono text-[#CBA14F] font-bold mt-0.5">{product.abv} Alcohol</dd>
              </div>
              <div>
                <dt className="font-display tracking-[0.16em] text-white/50">FORMAT</dt>
                <dd className="text-white mt-0.5">{SITE_CONFIG.canSize} Can</dd>
              </div>
              <div>
                <dt className="font-display tracking-[0.16em] text-white/50">COLOURWAY</dt>
                <dd className="text-white mt-0.5">{product.colourway.name}</dd>
              </div>
              <div>
                <dt className="font-display tracking-[0.16em] text-white/50">STOCK</dt>
                <dd className="text-[#FF7A7A] font-semibold mt-0.5">Out of Stock (0)</dd>
              </div>
            </dl>

            {/* Drink Switcher Swatches */}
            <div className="space-y-2.5 pt-4 border-t border-white/15">
              <p className="font-display text-xs uppercase tracking-[0.18em] text-white/70">
                CHOOSE FLAVOUR
              </p>
              <div className="flex flex-wrap gap-3">
                {PRODUCTS.map((p) => {
                  const isCurrent = p.slug === product.slug;
                  return (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      className={`inline-flex items-center gap-2.5 px-4 py-2.5 font-display text-xs uppercase tracking-[0.16em] border-2 transition-colors ${
                        isCurrent
                          ? 'border-[#CBA14F] bg-[#CBA14F]/15 text-[#CBA14F]'
                          : 'border-white/20 text-white/80 hover:border-white'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/40"
                        style={{ backgroundColor: p.colourway.canBg }}
                        aria-hidden="true"
                      />
                      {p.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <PdpPurchaseOptionsStub />

            {/* Disabled Size & Quantity */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-display text-xs uppercase tracking-[0.18em] text-white/60 mb-1.5">
                  CAN FORMAT
                </label>
                <select
                  disabled
                  aria-disabled="true"
                  defaultValue={SITE_CONFIG.canSize}
                  className="w-full px-3.5 py-2.5 text-sm bg-white/5 border-2 border-white/15 text-white/50 cursor-not-allowed"
                >
                  <option value={SITE_CONFIG.canSize}>{SITE_CONFIG.canSize} Tallboy</option>
                </select>
              </div>
              <div>
                <label className="block font-display text-xs uppercase tracking-[0.18em] text-white/60 mb-1.5">
                  QUANTITY
                </label>
                <input
                  type="number"
                  disabled
                  aria-disabled="true"
                  value={0}
                  readOnly
                  className="w-full px-3.5 py-2.5 text-sm bg-white/5 border-2 border-white/15 text-white/50 cursor-not-allowed"
                />
              </div>
            </div>

            {/* Disabled Main Buy Button */}
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full py-4 px-6 bg-white/10 text-white/45 border-2 border-white/15 font-display text-xl uppercase tracking-[0.22em] cursor-not-allowed"
            >
              OUT OF STOCK
            </button>

            {/* Working Notify Me Box */}
            <div className="p-5 sm:p-6 bg-[#0E0E0E] border-2 border-[#CBA14F] shadow-[6px_6px_0_rgba(203,161,79,0.22)] space-y-3">
              <p className="font-display text-lg uppercase tracking-wider text-[#CBA14F]">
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
              className="btn-ld-outline w-full py-3.5 text-sm"
            >
              FIND IN STORE →
            </Link>

            <PdpAccordions
              description={product.description}
              tastingNotes={product.tastingNotes}
            />
          </div>
        </div>
      </section>

      {/* Sustainability Banner (IMG-31) */}
      <section className="border-y-2 border-[#CBA14F]/40 bg-black">
        <Link href="/pages/kill-plastic" className="block relative overflow-hidden group">
          <img
            src={IMAGES.IMG_31.src}
            alt={IMAGES.IMG_31.alt}
            loading="lazy"
            className="w-full h-52 sm:h-64 object-cover opacity-70 group-hover:opacity-90 transition-opacity"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-black/45">
            <p className="font-display text-xs tracking-[0.24em] text-[#CBA14F]">
              ALUMINIUM OVER PLASTIC
            </p>
            <p className="font-gothic text-3xl sm:text-5xl text-white mt-1">
              Why we brew in infinitely recyclable cans →
            </p>
          </div>
        </Link>
      </section>

      {/* "BUT WAIT, THERE'S MORE..." Cross-Sell */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <h2 className="font-gothic text-4xl sm:text-6xl text-white mb-8">
          But Wait, There&apos;s More…
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {others.map((other) => (
            <ProductCard key={other.id} product={other} />
          ))}
        </div>
      </section>

      {/* Antique Bone Bottom Email Capture */}
      <section className="relative bg-ld-bone-grain text-[#111111]">
        <TornEdge fill="#F5F0E1" className="bg-[#050505]" />
        <div className="max-w-2xl mx-auto py-16 px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-gothic text-4xl sm:text-5xl text-[#0A0A0A]">
            Don&apos;t Miss the 61st Second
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
