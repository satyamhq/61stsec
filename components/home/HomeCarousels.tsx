// ============================================================
// 61st Sec — Homepage Beverage & Merch Carousels (§15.B.2, §15.B.4, F1, F4)
// Beverage cards: compact 260w WebP can image + name + "ENERGY" + "5 CALORIES PER 12 OZ CAN".
// Merch carousel: Coming Soon ONLY (zero [[PRICE]] placeholder text).
// ============================================================
'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { MERCH_ITEMS } from '@/data/merch';
import { useSite } from '@/components/providers/SiteProvider';

export function BeverageCarousel({ showShopAllButton = true }: { showShopAllButton?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 304, behavior: 'smooth' });
  };

  return (
    <section id="flavours" className="ld-section bg-[#ffffff] text-[#0a0a0a]">
      <div className="ld-container space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="ld-kicker">SPARKLING ENERGY DRINK</p>
            <h2 className="ld-h2 text-[#000000]">DEATH TO DROWSY</h2>
            <p className="text-[16px] text-[#6b6b6b]">
              The Easy-Drinking Energy Drink — 5 calories, zero sugar, 100mg unextreme caffeine.
            </p>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll flavours left"
              className="w-11 h-11 border border-[#000000] bg-[#ffffff] flex items-center justify-center hover:bg-[#000000] hover:text-[#ffffff] cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll flavours right"
              className="w-11 h-11 border border-[#000000] bg-[#ffffff] flex items-center justify-center hover:bg-[#000000] hover:text-[#ffffff] cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto lg:overflow-visible pb-2 snap-x snap-mandatory"
        >
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group w-[280px] sm:w-[300px] lg:w-auto shrink-0 snap-start border-[3px] border-[#000000] bg-[#ffffff] flex flex-col justify-between transition-transform duration-150 hover:-translate-y-1"
            >
              <div
                className="relative h-[340px] flex items-center justify-center p-6 border-b-[3px] border-[#000000]"
                style={{ backgroundColor: '#f4f1ea' }}
              >
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-[#e2231a] text-[#ffffff] px-2.5 py-1 text-[11px] font-black tracking-[0.09em] uppercase">
                    {product.badge}
                  </span>
                )}
                <picture>
                  <source srcSet={product.cardWebp} type="image/webp" />
                  <img
                    src={product.image}
                    alt={product.alt}
                    width={260}
                    height={336}
                    loading="lazy"
                    className="h-[265px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </picture>
              </div>

              <div className="p-5 space-y-1.5">
                <h3 className="ld-h3 text-[#000000] group-hover:text-[#8a6d35] transition-colors">
                  {product.name}
                </h3>
                <p className="text-[12px] font-black tracking-[0.14em] uppercase text-[#72561e]">
                  ENERGY
                </p>
                <p className="text-[13.5px] font-semibold text-[#151515] uppercase tracking-[0.04em]">
                  5 CALORIES PER 12 OZ CAN
                </p>
              </div>
            </Link>
          ))}
        </div>

        {showShopAllButton && (
          <div className="text-center pt-2">
            <Link href="/collections/beverages" className="ld-btn ld-btn-outline">
              SHOP NOW
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function MerchCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { openNotifyModal } = useSite();

  const scrollTrack = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 314, behavior: 'smooth' });
  };

  return (
    <section className="ld-section bg-[#f4f1ea] text-[#0a0a0a]">
      <div className="ld-container space-y-10">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="ld-kicker">APPAREL &amp; GEAR</p>
            <h2 className="ld-h2 text-[#000000]">61ST SEC MERCH</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous merch items"
              className="w-11 h-11 border border-[#000000] bg-[#ffffff] flex items-center justify-center hover:bg-[#000000] hover:text-[#ffffff] cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Next merch items"
              className="w-11 h-11 border border-[#000000] bg-[#ffffff] flex items-center justify-center hover:bg-[#000000] hover:text-[#ffffff] cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto pb-2 snap-x snap-mandatory"
        >
          {MERCH_ITEMS.map((item) => {
            const darkTile = item.surface === 'black';
            return (
              <div
                key={item.slug}
                className="w-[290px] sm:w-[310px] shrink-0 snap-start border-[3px] border-[#000000] bg-[#ffffff] flex flex-col justify-between"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className={`relative h-[280px] flex flex-col items-center justify-center p-6 border-b-[3px] border-[#000000] ${
                    darkTile ? 'bg-[#000000] text-[#ffffff]' : 'bg-[#ffffff] text-[#000000]'
                  }`}
                >
                  <span className="absolute top-3 left-3 bg-[#c9a227] text-[#000000] px-2.5 py-1 text-[11px] font-black tracking-[0.09em] uppercase">
                    {item.status}
                  </span>
                  <picture>
                    <source
                      srcSet={darkTile ? '/images/logo-white-300.webp' : '/images/logo-black-300.webp'}
                      type="image/webp"
                    />
                    <img
                      src={darkTile ? '/images/logo-white.png' : '/images/logo-black.png'}
                      alt={`61st Sec ${item.name}`}
                      width={300}
                      height={90}
                      loading="lazy"
                      className="h-[46px] w-auto min-w-[110px] object-contain"
                    />
                  </picture>
                  <span className="mt-4 text-[12px] font-black uppercase tracking-[0.18em] opacity-75">
                    {item.category}
                  </span>
                </Link>

                <div className="p-5 space-y-4">
                  <div>
                    <Link href={`/products/${item.slug}`} className="hover:text-[#72561e] block py-1">
                      <h3 className="ld-h3">{item.name}</h3>
                    </Link>
                    {/* F1: No price element rendered while merch is Coming Soon */}
                    <p className="text-[14px] font-bold text-[#6b6b6b] mt-1">
                      Coming Soon
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openNotifyModal({
                        title: `NOTIFY ME: ${item.name.toUpperCase()}`,
                        subtitle: 'Get first alert when Batch 1 merch goes live.',
                        formType: 'merch',
                        productSlug: item.slug,
                      })
                    }
                    className="ld-btn ld-btn-outline w-full h-[46px] text-[14px]"
                  >
                    NOTIFY ME
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <Link href="/collections/merch-store" className="ld-btn ld-btn-outline">
            EXPLORE MERCH STORE
          </Link>
        </div>
      </div>
    </section>
  );
}
