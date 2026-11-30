// ============================================================
// 61st Sec — Beverage PDP (§15.C, F2, §7.5 Mobile Stacking)
// Desktop: Left column (Title + Description + Flavour + Size + CTA), Right sticky Gallery.
// Mobile: Title -> Gallery (with touch swipe + 44x44 arrows) -> Description -> SELECT FLAVOR -> SELECT SIZE -> CTA -> SHOP IN STORE + Notify Me.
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

  const hasLiveAmazonUrl = Boolean(
    product.amazonUrl && /^https?:\/\//i.test(product.amazonUrl)
  );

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
        {/* 1. TITLE & CATEGORY BLOCK (Mobile #1 -> Desktop Top-Left) */}
        <div className="order-1 lg:col-span-6 lg:col-start-1 px-5 sm:px-10 lg:px-14 pt-8 lg:pt-14 pb-6 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/collections/beverages"
              className="inline-flex items-center min-h-[44px] border-2 border-[#000000] bg-[#ffffff] text-[#000000] px-4 text-[12px] font-black tracking-[0.14em] uppercase hover:bg-[#000000] hover:text-[#ffffff] transition-colors"
            >
              ENERGY
            </Link>
            {product.badge && (
              <span className="inline-flex items-center min-h-[44px] bg-[#e2231a] text-[#ffffff] px-3 text-[11px] font-black tracking-[0.12em] uppercase">
                {product.badge}
              </span>
            )}
          </div>

          <div className="space-y-2">
            <h1 className="ld-h1-page text-[#000000]">{product.name}</h1>
            <p className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#72561e]">
              {product.flavourNote} · {SITE_CONFIG.canSize}
            </p>
          </div>
        </div>

        {/* 2. GALLERY BLOCK (Mobile #2 right below title -> Desktop Sticky Right Column) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="order-2 lg:order-none lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-[88px] lg:h-[calc(100vh-88px)] relative min-h-[380px] sm:min-h-[460px] flex items-center justify-center p-8 sm:p-10 border-y-[3px] lg:border-y-0 lg:border-l-[3px] border-[#000000] transition-colors duration-200"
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
              className="h-[310px] sm:h-[420px] lg:h-[520px] w-auto object-contain"
            />
          </picture>

          <button
            type="button"
            onClick={() => setGalleryIdx((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Previous gallery view"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#ffffff] text-[#000000] border-2 border-[#000000] flex items-center justify-center hover:bg-[#c9a227] cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setGalleryIdx((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Next gallery view"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#ffffff] text-[#000000] border-2 border-[#000000] flex items-center justify-center hover:bg-[#c9a227] cursor-pointer"
          >
            →
          </button>
        </div>

        {/* 3. DESCRIPTION, SELECT FLAVOR, SELECT SIZE & CTA BLOCK (Mobile #3 -> Desktop Bottom-Left) */}
        <div className="order-3 lg:col-span-6 lg:col-start-1 px-5 sm:px-10 lg:px-14 pt-6 pb-12 lg:pt-0 lg:pb-14 space-y-7">
          {/* Product Description + §1 Claims Bullets */}
          <div className="space-y-3 border-t border-b border-[#e5e0d3] py-5">
            <h2 className="font-display text-[20px] uppercase tracking-[0.04em] text-[#000000]">
              Product Description
            </h2>
            <p className="text-[16px] leading-[1.55] text-[#151515]">
              {SITE_CONFIG.sharedDescription}
            </p>
            <ul className="space-y-1.5 text-[14.5px] text-[#151515] pt-2">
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

          {/* SELECT FLAVOR — Thumbnail row of the 4 cans */}
          <div className="space-y-3">
            <p className="text-[12.5px] font-black uppercase tracking-[0.16em] text-[#000000]">
              SELECT FLAVOR: <span className="text-[#72561e]">{product.name}</span>
            </p>
            <div className="grid grid-cols-4 gap-3 max-w-[360px]">
              {PRODUCTS.map((p) => {
                const isCurrent = p.slug === product.slug;
                return (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    aria-label={`Select ${p.name}`}
                    className={`p-2 min-h-[76px] bg-[#f4f1ea] flex items-center justify-center transition-colors ${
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
                        className="h-[72px] w-auto object-contain"
                      />
                    </picture>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* SELECT SIZE — Radios syncing ?size= to URL (§15.C & >=48px tap rows) */}
          <div className="space-y-3">
            <p className="text-[12.5px] font-black uppercase tracking-[0.16em] text-[#000000]">
              SELECT SIZE
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { value: '12oz-12pack' as const, label: '12oz - 12 pack' },
                { value: '12oz-single' as const, label: '12oz - Single' },
              ].map((opt) => {
                const active = selectedSize === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-3 px-4 min-h-[52px] border-2 cursor-pointer transition-colors ${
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
                      className="w-5 h-5 accent-[#000000]"
                    />
                    <span className="text-[14.5px] font-bold uppercase tracking-[0.04em]">
                      {opt.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* CTA: "Select Size" (disabled) -> "BUY ON AMAZON" (if live URL) or honest disabled "BUY ON AMAZON — COMING SOON" (F2) */}
          <div className="space-y-4 pt-2">
            {!selectedSize ? (
              <button type="button" disabled className="ld-btn w-full">
                SELECT SIZE
              </button>
            ) : hasLiveAmazonUrl ? (
              <a
                href={product.amazonUrl as string}
                target="_blank"
                rel="noopener noreferrer"
                className="ld-btn ld-btn-black w-full"
              >
                BUY ON AMAZON
              </a>
            ) : (
              <div className="space-y-4">
                <button type="button" disabled className="ld-btn w-full">
                  BUY ON AMAZON — COMING SOON
                </button>
                <div className="border-2 border-[#000000] bg-[#f4f1ea] p-4 sm:p-5 space-y-3">
                  <p className="text-[13px] font-black uppercase tracking-[0.12em] text-[#000000]">
                    NOTIFY ME WHEN {product.name} DROPS
                  </p>
                  <NotifyForm
                    formType="notify"
                    productSlug={product.slug}
                    buttonLabel="NOTIFY ME"
                  />
                </div>
              </div>
            )}

            <div className="text-center pt-1">
              <Link
                href="/pages/where-to-buy"
                className="inline-flex items-center justify-center min-h-[44px] px-4 text-[13.5px] font-black uppercase tracking-[0.1em] underline underline-offset-4 text-[#000000] hover:text-[#72561e]"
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
