// ============================================================
// 61st Sec — Dormant §9 On-Site Beverage Purchase Block (§16.2)
// Rendered ONLY when SITE_CONFIG.BEVERAGE_ONSITE_SALES === true.
// While false, it is never mounted, linked, or indexed.
// ============================================================
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PLACEHOLDERS, SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS, getProductClaims, type BeverageProduct } from '@/data/products';
import { useSite } from '@/components/providers/SiteProvider';

export function BeverageOnsitePurchase({ product }: { product: BeverageProduct }) {
  const { addToCart } = useSite();
  const [pack, setPack] = useState<'single' | '12-pack'>('single');
  const [purchaseType, setPurchaseType] = useState<'one-time' | 'subscribe'>('one-time');
  const [qty, setQty] = useState(1);
  const [openAcc, setOpenAcc] = useState<string | null>('description');

  const claims = getProductClaims(product);
  const related = PRODUCTS.filter((p) => p.slug !== product.slug);
  const unitPrice = pack === '12-pack' ? product.packPrice : product.price;

  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <div className="ld-container py-6 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6b6b6b]">
        <Link href="/" className="hover:text-[#000000]">Home</Link> /{' '}
        <Link href="/collections/beverages" className="hover:text-[#000000]">Beverages</Link> /{' '}
        <span className="text-[#000000]">{product.name}</span>
      </div>

      <div className="ld-container pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div
          className="lg:col-span-6 h-[560px] border-[3px] border-[#000000] flex items-center justify-center p-8"
          style={{ backgroundColor: product.colors.surface }}
        >
          <img src={product.image} alt={product.alt} className="h-[440px] w-auto object-contain" />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <p className="ld-kicker">SPARKLING ENERGY — THE EASY-DRINKING ENERGY DRINK</p>
          <h1 className="ld-h1-page">{product.name}</h1>
          <p className="text-[16px] font-bold">{product.flavourNote}</p>
          <p className="font-display text-[28px]">
            {unitPrice !== null ? `$${unitPrice.toFixed(2)}` : PLACEHOLDERS.PRICE}
          </p>

          <div className="space-y-3">
            {(['single', '12-pack'] as const).map((option) => (
              <label
                key={option}
                className={`flex items-center justify-between p-4 border-2 cursor-pointer ${
                  pack === option ? 'border-[#000000] bg-[#f4f1ea]' : 'border-[#e5e0d3]'
                }`}
              >
                <span className="flex items-center gap-3 font-bold uppercase text-[14px]">
                  <input
                    type="radio"
                    checked={pack === option}
                    onChange={() => setPack(option)}
                    className="accent-[#000000]"
                  />
                  {option === 'single' ? '12oz Single Can' : '12oz — 12 Pack'}
                </span>
                <span>{unitPrice !== null ? `$${unitPrice.toFixed(2)}` : PLACEHOLDERS.PRICE}</span>
              </label>
            ))}

            <label className="flex items-center justify-between p-4 border-2 border-[#e5e0d3] cursor-pointer">
              <span className="flex items-center gap-3 font-bold uppercase text-[14px]">
                <input
                  type="checkbox"
                  checked={purchaseType === 'subscribe'}
                  onChange={(e) => setPurchaseType(e.target.checked ? 'subscribe' : 'one-time')}
                  className="accent-[#000000]"
                />
                Subscribe &amp; Save ({product.subscribeDiscount || PLACEHOLDERS.SUBSCRIBE_DISCOUNT})
              </span>
            </label>
          </div>

          <div className="flex gap-3">
            <div className="inline-flex items-center border-[3px] border-[#000000] h-[56px]">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="w-12 h-full font-bold cursor-pointer">−</button>
              <span className="w-12 text-center font-bold">{qty}</span>
              <button type="button" onClick={() => setQty(qty + 1)} className="w-12 h-full font-bold cursor-pointer">+</button>
            </div>
            <button
              type="button"
              onClick={() =>
                addToCart(
                  {
                    id: product.id,
                    slug: product.slug,
                    name: product.name,
                    variant: `${pack === 'single' ? '12oz Single' : '12oz 12-Pack'} (${purchaseType})`,
                    image: product.image,
                    surfaceColor: product.colors.surface,
                    price: unitPrice,
                  },
                  qty
                )
              }
              className="ld-btn ld-btn-black flex-1"
            >
              ADD TO CART
            </button>
          </div>

          <ul className="space-y-1.5 text-[14px]">
            {claims.map((c) => (
              <li key={c}>• {c}</li>
            ))}
          </ul>
          <p className="text-[13px] text-[#6b6b6b]">{SITE_CONFIG.caffeineNote}</p>
        </div>
      </div>

      {/* Accordions */}
      <div className="ld-container pb-16 max-w-[900px]">
        {[
          { id: 'description', title: 'Description', body: `${SITE_CONFIG.sharedDescription} Flavour note: ${product.flavourNote}.` },
          { id: 'nutrition', title: 'Ingredients & Nutrition', body: `5 calories, Zero Sugar, 100mg Caffeine. Full nutrition facts: ${product.nutrition}.` },
          { id: 'caffeine', title: 'Caffeine & Vitamins', body: `Unextreme Caffeine (100mg) = 1 Coffee. Essential Vitamins + L-Theanine. ${SITE_CONFIG.caffeineNote}` },
          { id: 'shipping', title: 'Shipping & Returns', body: 'Shipping opens at launch; rates shown at checkout.' },
        ].map((acc) => (
          <div key={acc.id} className="border-t-[3px] border-[#000000]">
            <button
              type="button"
              onClick={() => setOpenAcc(openAcc === acc.id ? null : acc.id)}
              className="w-full py-5 flex items-center justify-between font-display text-[22px] uppercase text-left cursor-pointer"
            >
              <span>{acc.title}</span>
              <span>{openAcc === acc.id ? '−' : '+'}</span>
            </button>
            {openAcc === acc.id && <p className="pb-5 text-[15.5px]">{acc.body}</p>}
          </div>
        ))}
      </div>

      {/* Related */}
      <div className="ld-container pb-16">
        <h2 className="ld-h2 mb-6">YOU MAY ALSO LIKE</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((r) => (
            <Link key={r.slug} href={`/products/${r.slug}`} className="border-[3px] border-[#000000] p-5 space-y-2">
              <img src={r.image} alt={r.alt} className="h-[220px] mx-auto object-contain" />
              <h3 className="ld-h3">{r.name}</h3>
            </Link>
          ))}
        </div>
      </div>

      {/* Reviews empty state */}
      <div className="ld-container pb-16 border-t border-[#e5e0d3] pt-10">
        <h2 className="ld-h3">REVIEWS</h2>
        <p className="text-[15px] text-[#6b6b6b] mt-2">No reviews yet — be the first when sales launch.</p>
      </div>
    </div>
  );
}
