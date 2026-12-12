// ============================================================
// 61st Sec — Beverage PDP (§15.C, F2, §7.5 Mobile Stacking)
// Desktop: Left column (Title + Description + Flavour + Size + CTA), Right sticky Gallery.
// Mobile: Title -> Gallery (with touch swipe + 44x44 arrows) -> Description -> SELECT FLAVOR -> SELECT SIZE -> BUY NOW -> Sold Out / New Drop Notify -> SHOP IN STORE.
// ============================================================
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS, getProductClaims, type BeverageProduct } from '@/data/products';
import { NotifyForm } from '@/components/forms/NotifyModal';

type SizeChoice = '12oz-12pack' | '12oz-single' | null;

export function BeveragePdpClient({ product }: { product: BeverageProduct }) {
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState<SizeChoice>(null);
  const [buyNowClicked, setBuyNowClicked] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(0); // 0 = flavour backdrop, 1 = solid black studio
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const sizeParam = new URLSearchParams(window.location.search).get('size');
      if (sizeParam === '12oz-12pack' || sizeParam === '12oz-single') {
        setSelectedSize(sizeParam);
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const claims = getProductClaims(product);

  const handleSizeSelect = (size: '12oz-12pack' | '12oz-single') => {
    setSelectedSize(size);
    router.replace(`/products/${product.slug}?size=${size}`, { scroll: false });
  };

  const galleryBackground = galleryIdx === 0 ? product.colors.surface : '#000000';

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    if (Math.abs(endX - touchStartX.current) > 40) {
      setGalleryIdx((prev) => (prev === 0 ? 1 : 0));
    }
    touchStartX.current = null;
  };

  return (
    <section className="bg-[#ffffff] text-[#0a0a0a]">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
        {/* 1. TITLE & CATEGORY BLOCK (Mobile #1 -> Desktop Top-Left ~590px column) */}
        <div className="order-1 lg:col-span-6 lg:col-start-1 px-5 sm:px-10 lg:pl-[max(48px,calc((100vw-1440px)/2+112px))] lg:pr-10 pt-8 lg:pt-12 pb-5">
          <div className="max-w-[590px] space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/collections/beverages"
                className="inline-flex items-center min-h-[44px] border border-[#000000] bg-[#ffffff] text-[#000000] px-4 text-[12px] font-black tracking-[0.14em] uppercase hover:bg-[#000000] hover:text-[#ffffff] transition-colors"
              >
                ENERGY
              </Link>
              {product.badge && (
                <span className="inline-flex items-center min-h-[44px] bg-[#e2231a] text-[#ffffff] px-3 text-[11px] font-black tracking-[0.12em] uppercase">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <h1 className="ld-h1-page text-[#000000]">{product.name}</h1>
              <p className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#72561e]">
                {product.flavourNote} · {SITE_CONFIG.canSize}
              </p>
            </div>
          </div>
        </div>

        {/* 2. GALLERY BLOCK (Mobile #2 -> Desktop Neutral Right Panel + Flavour Accent Inner Card) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="order-2 lg:order-none lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-0 lg:h-screen relative min-h-[380px] sm:min-h-[480px] bg-[#f4f1ea] flex items-center justify-center p-6 sm:p-10 border-y border-[#e5e0d3] lg:border-y-0 lg:border-l"
        >
          <div
            className="w-full max-w-[440px] aspect-[4/5] max-h-[600px] flex items-center justify-center p-6 border-[2px] border-[#000000] transition-colors duration-200"
            style={{ backgroundColor: galleryBackground }}
          >
            <picture>
              <source srcSet={product.webp} type="image/webp" />
              <img
                src={product.image}
                alt={product.alt}
                width={439}
                height={568}
                fetchPriority="high"
                decoding="sync"
                className="h-[300px] sm:h-[400px] lg:h-[470px] w-auto object-contain"
              />
            </picture>
          </div>

          <button
            type="button"
            onClick={() => setGalleryIdx((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Previous gallery view"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#ffffff] text-[#000000] border border-[#000000] flex items-center justify-center hover:bg-[#c9a227] cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setGalleryIdx((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Next gallery view"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#ffffff] text-[#000000] border border-[#000000] flex items-center justify-center hover:bg-[#c9a227] cursor-pointer"
          >
            →
          </button>
        </div>

        {/* 3. DESCRIPTION, SELECT FLAVOR, SELECT SIZE & CTA BLOCK (Mobile #3 -> Desktop ~590px Left Column) */}
        <div className="order-3 lg:col-span-6 lg:col-start-1 px-5 sm:px-10 lg:pl-[max(48px,calc((100vw-1440px)/2+112px))] lg:pr-10 pt-5 pb-12 lg:pt-0 lg:pb-14">
          <div className="max-w-[590px] space-y-6">
            {/* Description + §1 Claims Bullets (no heading per §10) */}
            <div className="space-y-3 border-t border-b border-[#e5e0d3] py-4">
              <p className="text-[15.5px] leading-[1.55] text-[#151515]">
                {SITE_CONFIG.sharedDescription}
              </p>
              <ul className="space-y-1.5 text-[14.5px] text-[#151515] pt-1">
                {claims.map((claim) => (
                  <li key={claim} className="flex items-start gap-2">
                    <span className="font-black text-[#000000]" aria-hidden="true">
                      •
                    </span>
                    <span>{claim}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2 text-[#6b6b6b] pt-1">
                  <span className="font-black" aria-hidden="true">
                    •
                  </span>
                  <span>{SITE_CONFIG.caffeineNote}</span>
                </li>
              </ul>
            </div>

            {/* SELECT FLAVOR — Tall cards ~115x190px per §10 */}
            <div className="space-y-3">
              <p className="text-[12.5px] font-black uppercase tracking-[0.16em] text-[#000000]">
                SELECT FLAVOR: <span className="text-[#72561e]">{product.name}</span>
              </p>
              <div className="grid grid-cols-4 gap-3 max-w-[496px]">
                {PRODUCTS.map((p) => {
                  const isCurrent = p.slug === product.slug;
                  return (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      aria-label={`Select ${p.name}`}
                      className={`aspect-[115/185] p-2 bg-[#f4f1ea] flex items-center justify-center transition-colors ${
                        isCurrent
                          ? 'border-[3px] border-[#000000]'
                          : 'border border-[#e5e0d3] hover:border-[#000000]'
                      }`}
                    >
                      <picture>
                        <source srcSet={p.cardWebp} type="image/webp" />
                        <img
                          src={p.image}
                          alt={p.name}
                          width={260}
                          height={336}
                          className="h-[82%] w-auto object-contain"
                        />
                      </picture>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* SELECT SIZE — Tile radios ~145x90px, two-up row per §10 */}
            <div className="space-y-3">
              <p className="text-[12.5px] font-black uppercase tracking-[0.16em] text-[#000000]">
                SELECT SIZE
              </p>
              <div className="grid grid-cols-2 gap-3 max-w-[310px]">
                {[
                  { value: '12oz-12pack' as const, label: '12oz - 12 pack' },
                  { value: '12oz-single' as const, label: '12oz - Single' },
                ].map((opt) => {
                  const active = selectedSize === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`flex flex-col justify-between p-3.5 min-h-[86px] border-2 cursor-pointer transition-colors ${
                        active
                          ? 'border-[#000000] bg-[#f4f1ea]'
                          : 'border-[#e5e0d3] bg-[#ffffff] hover:border-[#000000]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="size"
                        value={opt.value}
                        checked={active}
                        onChange={() => handleSizeSelect(opt.value)}
                        className="w-4 h-4 accent-[#000000]"
                      />
                      <span className="text-[13.5px] font-bold uppercase tracking-[0.04em] leading-tight">
                        {opt.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* CTA: "BUY NOW" -> on click reveals Sold Out + New Drop email signup + full-width SHOP IN STORE */}
            <div className="space-y-3 pt-1">
              {!buyNowClicked ? (
                <button
                  type="button"
                  onClick={() => setBuyNowClicked(true)}
                  className="ld-btn ld-btn-black w-full"
                >
                  BUY NOW
                </button>
              ) : (
                <div className="space-y-3" aria-live="polite">
                  <button
                    type="button"
                    disabled
                    className="ld-btn w-full"
                  >
                    SOLD OUT
                  </button>
                  <div className="border-[3px] border-[#000000] bg-[#f4f1ea] p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-[#e2231a] text-[#ffffff] px-2.5 py-1 text-[11px] font-black tracking-[0.12em] uppercase">
                        SOLD OUT
                      </span>
                      <span className="text-[12px] font-black uppercase tracking-[0.14em] text-[#72561e]">
                        NEW DROP COMING SOON
                      </span>
                    </div>
                    <p className="text-[15px] font-bold text-[#000000] leading-[1.45]">
                      {product.name} is currently sold out. Enter your email to get notified when the new drop lands.
                    </p>
                    <NotifyForm
                      formType="notify"
                      productSlug={product.slug}
                      buttonLabel="NOTIFY ME"
                      placeholder="Enter your email for the new drop"
                    />
                  </div>
                </div>
              )}

              <Link
                href="/pages/where-to-buy"
                className="ld-btn ld-btn-outline w-full"
              >
                SHOP IN STORE
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
