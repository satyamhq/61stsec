// ============================================================
// 61st Sec — Page 2: Drinks / Shop All (/collections/beverages)
// Strictly 3 non-alcoholic beers + AEO side-by-side comparison table
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { IMAGES } from '@/data/images';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getProductListSchema,
  getWebPageSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { TornEdge } from '@/components/brand/TornEdge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Drinks — Non-Alcoholic Beer Lineup, 0.0% Alcohol',
  description:
    'Explore all 3 61st Sec 0.0% alcohol non-alcoholic beers: 61st Original lager-style, 61st Red amber-style, and 61st Frost crisp ice wheat-style in 500 ml tallboys.',
  path: '/collections/beverages',
  image: IMAGES.IMG_20.src,
  imageAlt: IMAGES.IMG_20.alt,
});

export default function BeveragesPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white">
      <JsonLd
        data={[
          getWebPageSchema({
            type: 'CollectionPage',
            name: '61st Sec Drinks — Non-Alcoholic Beer Lineup (0.0% Alcohol)',
            description:
              'Complete lineup of all 3 61st Sec 0.0% alcohol non-alcoholic beers in 500 ml tallboy aluminium cans.',
            path: '/collections/beverages',
          }),
          getProductListSchema(PRODUCTS, '61st Sec Non-Alcoholic Beers'),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Drinks', path: '/collections/beverages' },
          ]),
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-18 space-y-12">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">DRINKS</span>
        </nav>

        <div className="space-y-4 border-b border-white/15 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <ZeroBadge variant="gold" />
            <OutOfStockBadge />
          </div>
          <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
            Drinks
          </h1>
          <p className="text-base sm:text-xl text-white/75 max-w-2xl font-slab">
            Exactly three 0.0% alcohol non-alcoholic beers in {SITE_CONFIG.canSize} tallboy cans. Currently Out of Stock — inspect a can and join the Notify Me list.
          </p>
        </div>

        {/* 3 Large Category Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group flex flex-col border-2 border-white/20 bg-[#0C0C0C] overflow-hidden hover:border-[#CBA14F] transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_rgba(203,161,79,0.28)]"
            >
              <div className="aspect-[4/3] bg-[#050505] overflow-hidden relative border-b border-white/15">
                <img
                  src={product.tileImage.src}
                  alt={product.tileImage.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <ZeroBadge variant="dark" />
                  <OutOfStockBadge />
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-display text-xs tracking-[0.2em] text-[#CBA14F] mb-1">
                    {SITE_CONFIG.canSize} TALLBOY
                  </p>
                  <h2 className="font-gothic text-4xl text-white group-hover:text-[#CBA14F] transition-colors">
                    {product.name}
                  </h2>
                  <p className="text-sm text-white/70 mt-1">{product.style}</p>
                </div>
                <p className="pt-3 border-t border-white/10 font-display text-xs uppercase tracking-[0.2em] text-[#CBA14F]">
                  VIEW DRINK &amp; NOTIFY ME →
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Semantic AEO Comparison Matrix */}
        <div className="pt-6 space-y-4">
          <div className="space-y-1">
            <p className="font-display text-xs tracking-[0.22em] text-[#CBA14F]">
              SIDE-BY-SIDE SPEC SHEET
            </p>
            <h2 className="font-gothic text-4xl sm:text-5xl text-white">
              Compare All 3 0.0% Beers
            </h2>
          </div>
          <div className="overflow-x-auto border-2 border-white/20 bg-[#0A0A0A]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-[#CBA14F]/40 bg-[#121212] font-display text-xs tracking-[0.18em] text-[#CBA14F]">
                  <th className="py-3.5 px-4">DRINK</th>
                  <th className="py-3.5 px-4">STYLE</th>
                  <th className="py-3.5 px-4">ABV</th>
                  <th className="py-3.5 px-4">FORMAT</th>
                  <th className="py-3.5 px-4">CAN COLOURWAY</th>
                  <th className="py-3.5 px-4">AVAILABILITY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {PRODUCTS.map((p) => (
                  <tr key={p.id} className="hover:bg-white/[0.03]">
                    <td className="py-4 px-4 font-display text-base text-white">
                      <Link href={`/products/${p.slug}`} className="hover:text-[#CBA14F] underline underline-offset-4">
                        {p.name}
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-white/80 font-slab">{p.style}</td>
                    <td className="py-4 px-4 font-mono text-[#CBA14F] font-bold">{p.abv} Alcohol</td>
                    <td className="py-4 px-4 text-white/75">{SITE_CONFIG.canSize} Tallboy</td>
                    <td className="py-4 px-4 text-white/75">{p.colourway.name}</td>
                    <td className="py-4 px-4 font-display text-xs tracking-wider text-[#FF7A7A]">
                      OUT OF STOCK
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Email Signup Block (Antique Bone Paper) */}
      <section className="relative bg-ld-bone-grain text-[#111111]">
        <TornEdge fill="#F5F0E1" className="bg-[#050505]" />
        <div className="max-w-2xl mx-auto py-16 sm:py-20 px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-gothic text-4xl sm:text-6xl leading-[0.92]">
            Get First Access to All 3 Drinks
          </h2>
          <p className="text-sm sm:text-base text-[#111111]/80 font-slab">
            Drop your email and we&apos;ll shout the second Batch 1 goes live in {SITE_CONFIG.country}.
          </p>
          <NotifyMeForm
            formType="notify"
            buttonLabel="NOTIFY ME"
            placeholder="you@email.com"
            variant="light"
            className="max-w-md mx-auto pt-2"
          />
        </div>
      </section>
    </div>
  );
}
