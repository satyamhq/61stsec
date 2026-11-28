// ============================================================
// 61st Sec — Page 2: Drinks (/collections/beverages, §§6–7 Spec)
// Title block + 3 tiles (image 300px, footer row 18px pad) + Notify (max 520px)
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
    <div className="bg-[#ffffff] text-[#0a0a0a]">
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

      <section className="ld-container ld-section space-y-12">
        <div className="space-y-4 max-w-[640px]">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">0.0% NON-ALCOHOLIC BEER</p>
          <h1 className="ld-h1-page text-[#000000]">DRINKS</h1>
          <p className="ld-lead text-[#151515]">
            Exactly three 0.0% alcohol non-alcoholic beers in {SITE_CONFIG.canSize} tallboy aluminium cans. Currently Out of Stock — choose a drink and join Notify Me.
          </p>
        </div>

        {/* 3 Category Tiles (§6: white bg, 3px black border, image 300px, footer 18px pad) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group flex flex-col bg-[#ffffff] border-[3px] border-[#000000] ld-card-hover overflow-hidden"
            >
              <div className="relative h-[300px] w-full bg-[#000000] border-b-[3px] border-[#000000] overflow-hidden">
                <img
                  src={product.tileImage.src}
                  alt={product.tileImage.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <OutOfStockBadge />
                </div>
              </div>

              <div className="p-[18px] flex items-center justify-between gap-3 bg-[#ffffff]">
                <div>
                  <h2 className="ld-h3 text-[#000000]">{product.name}</h2>
                  <p className="ld-caption text-[#6b6b6b] mt-1">{product.style}</p>
                </div>
                <ZeroBadge className="shrink-0" />
              </div>
            </Link>
          ))}
        </div>

        {/* Side-by-side Spec Table (AEO) */}
        <div className="pt-6 space-y-4">
          <p className="ld-kicker text-[#8a6d35]">SPEC SHEET</p>
          <h2 className="ld-h2 text-[#000000]">COMPARE ALL 3 BEERS</h2>
          <div className="overflow-x-auto border-[3px] border-[#000000] bg-[#ffffff]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-[3px] border-[#000000] bg-[#000000] text-[#c9a227] text-[12.5px] font-black uppercase tracking-[0.14em]">
                  <th className="py-3.5 px-4">Drink</th>
                  <th className="py-3.5 px-4">Style</th>
                  <th className="py-3.5 px-4">ABV</th>
                  <th className="py-3.5 px-4">Format</th>
                  <th className="py-3.5 px-4">Colourway</th>
                  <th className="py-3.5 px-4">Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#e5e0d3] text-[15px]">
                {PRODUCTS.map((p) => (
                  <tr key={p.id} className="hover:bg-[#f4f1ea]">
                    <td className="py-4 px-4 font-black uppercase text-[#000000]">
                      <Link href={`/products/${p.slug}`} className="underline decoration-2 underline-offset-4 hover:text-[#8a6d35]">
                        {p.name}
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-[#151515]">{p.style}</td>
                    <td className="py-4 px-4 font-black text-[#000000]">{p.abv} Alcohol</td>
                    <td className="py-4 px-4 text-[#151515]">{SITE_CONFIG.canSize} Tallboy</td>
                    <td className="py-4 px-4 text-[#151515]">{p.colourway.name}</td>
                    <td className="py-4 px-4 font-black uppercase text-[#8e1f1f]">OUT OF STOCK</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Notify Form Strip (max-width 520px §7) */}
      <section className="bg-[#f4f1ea] border-t-[3px] border-[#000000] ld-section-tight">
        <div className="ld-container text-center space-y-5">
          <p className="ld-kicker text-[#8a6d35]">BATCH 1 ALERT</p>
          <h2 className="ld-h2 text-[#000000]">GET FIRST ACCESS TO ALL 3 DRINKS</h2>
          <NotifyMeForm
            formType="notify"
            buttonLabel="NOTIFY ME"
            placeholder="you@email.com"
            variant="light"
            className="max-w-[520px] mx-auto"
          />
        </div>
      </section>
    </div>
  );
}
