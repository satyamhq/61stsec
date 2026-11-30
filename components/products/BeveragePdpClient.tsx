// ============================================================
// 61st Sec — Beverage PDP (§15.C & §16.2 Default Template)
// Left column: ENERGY selector button, H1, Product Description + bullets,
// SELECT FLAVOR thumbnails, SELECT SIZE (?size=), Select Size -> BUY ON AMAZON + SHOP IN STORE.
// Right column: Large supplied can gallery on flavour colour + prev/next arrows, NO thumb strip.
// ============================================================
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS, getProductClaims, type BeverageProduct } from '@/data/products';

type SizeChoice = '12oz-12pack' | '12oz-single' | null;

export function BeveragePdpClient({ product }: { product: BeverageProduct }) {
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState<SizeChoice>(null);
  const [galleryIdx, setGalleryIdx] = useState(0); // 0 = flavour backdrop, 1 = solid black backdrop
  const [amazonNotice, setAmazonNotice] = useState(false);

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
    setAmazonNotice(false);
    router.replace(`/products/${product.slug}?size=${size}`, { scroll: false });
  };

  const hasLiveAmazonUrl =
    product.amazonUrl && !product.amazonUrl.includes('[[');

  const galleryBackground =
    galleryIdx === 0 ? product.colors.surface : '#000000';

  return (
    <section className="bg-[#ffffff] text-[#0a0a0a]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN (§15.C) */}
        <div className="lg:col-span-6 px-5 sm:px-10 lg:px-14 py-10 lg:py-14 space-y-7">
          {/* Category Selector Button */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/collections/beverages"
              className="inline-block border-2 border-[#000000] bg-[#ffffff] text-[#000000] px-4 py-1.5 text-[12px] font-black tracking-[0.14em] uppercase hover:bg-[#000000] hover:text-[#ffffff] transition-colors"
            >
              ENERGY
            </Link>
            {product.badge && (
              <span className="inline-block bg-[#e2231a] text-[#ffffff] px-3 py-1.5 text-[11px] font-black tracking-[0.12em] uppercase">
                {product.badge}
              </span>
            )}
          </div>

          {/* H1 Flavour Name */}
          <div className="space-y-2">
            <h1 className="ld-h1-page text-[#000000]">{product.name}</h1>
            <p className="text-[14px] font-bold uppercase tracking-[0.12em] text-[#8a6d35]">
              {product.flavourNote} · {SITE_CONFIG.canSize}
            </p>
          </div>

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
              SELECT FLAVOR: <span className="text-[#8a6d35]">{product.name}</span>
            </p>
            <div className="grid grid-cols-4 gap-3 max-w-[360px]">
              {PRODUCTS.map((p) => {
                const isCurrent = p.slug === product.slug;
                return (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    aria-label={`Select ${p.name}`}
                    className={`p-2 bg-[#f4f1ea] flex items-center justify-center transition-colors ${
                      isCurrent
                        ? 'border-[3px] border-[#000000]'
                        : 'border border-[#e5e0d3] hover:border-[#000000]'
                    }`}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-[72px] w-auto object-contain"
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* SELECT SIZE — Radios syncing ?size= to URL (§15.C) */}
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
                    className={`flex items-center gap-3 px-4 py-3.5 border-2 cursor-pointer transition-colors ${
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
                    <span className="text-[14.5px] font-bold uppercase tracking-[0.04em]">
                      {opt.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* CTA: "Select Size" (disabled) -> "BUY ON AMAZON" + "SHOP IN STORE" */}
          <div className="space-y-3 pt-2">
            {!selectedSize ? (
              <button type="button" disabled className="ld-btn w-full">
                SELECT SIZE
              </button>
            ) : hasLiveAmazonUrl ? (
              <a
                href={product.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ld-btn ld-btn-black w-full"
              >
                BUY ON AMAZON
              </a>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setAmazonNotice(true)}
                  className="ld-btn ld-btn-black w-full"
                >
                  BUY ON AMAZON
                </button>
                {amazonNotice && (
                  <p className="text-[13.5px] font-semibold bg-[#f4f1ea] border-2 border-[#000000] p-3">
                    Amazon listing for {product.name} ({selectedSize}) launches soon ({product.amazonUrl}). Join the{' '}
                    <Link href="/pages/country-club" className="underline font-bold">
                      Country Club waitlist
                    </Link>{' '}
                    to hear first.
                  </p>
                )}
              </>
            )}

            <div className="text-center pt-1">
              <Link
                href="/pages/where-to-buy"
                className="inline-block text-[13.5px] font-black uppercase tracking-[0.1em] underline underline-offset-4 text-[#000000] hover:text-[#c9a227]"
              >
                SHOP IN STORE
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Large Supplied Can Gallery + Prev/Next Arrows, NO Thumb Strip (§15.C) */}
        <div
          className="lg:col-span-6 lg:sticky lg:top-[88px] lg:h-[calc(100vh-88px)] relative min-h-[440px] flex items-center justify-center p-10 border-t-[3px] lg:border-t-0 lg:border-l-[3px] border-[#000000] transition-colors duration-200"
          style={{ backgroundColor: galleryBackground }}
        >
          <picture>
            <source srcSet={product.webp} type="image/webp" />
            <img
              src={product.image}
              alt={product.alt}
              width={439}
              height={568}
              className="h-[380px] sm:h-[480px] lg:h-[540px] w-auto object-contain"
            />
          </picture>

          <button
            type="button"
            onClick={() => setGalleryIdx((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Previous gallery view"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#ffffff] text-[#000000] border-2 border-[#000000] flex items-center justify-center hover:bg-[#c9a227] cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setGalleryIdx((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Next gallery view"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#ffffff] text-[#000000] border-2 border-[#000000] flex items-center justify-center hover:bg-[#c9a227] cursor-pointer"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
