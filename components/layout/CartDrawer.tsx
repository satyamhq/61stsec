// ============================================================
// 61st Sec — Liquid Death Style Empty Cart Drawer (Page 18)
// Permanently 0 items (all out of stock); Notify Me capture inside.
// ============================================================
'use client';

import Link from 'next/link';
import { useSite } from '@/components/providers/SiteProvider';
import { PRODUCTS } from '@/data/products';
import { IMAGES } from '@/data/images';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';

export function CartDrawer() {
  const { isCartOpen, closeCart } = useSite();

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div className="flex-1" onClick={closeCart} />
      <aside className="w-full max-w-md bg-[#080808] bg-ld-grain border-l-2 border-[#CBA14F] flex flex-col justify-between h-full overflow-y-auto">
        <div>
          {/* Top Header */}
          <div className="p-6 flex items-center justify-between border-b border-white/15 bg-[#050505]">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl uppercase tracking-wider text-white">
                YOUR CART (0)
              </h2>
              <ZeroBadge variant="dark" />
            </div>
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart"
              className="w-9 h-9 border border-white/25 text-white hover:border-[#CBA14F] hover:text-[#CBA14F] flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Launch Stock Status Bar */}
          <div className="px-6 py-3 bg-[#141414] border-b border-white/10">
            <div className="flex items-center justify-between text-[11px] font-display tracking-[0.16em] text-[#CBA14F] mb-1.5">
              <span>BATCH 1 INVENTORY</span>
              <span>0 IN STOCK</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 overflow-hidden">
              <div className="w-0 h-full bg-[#CBA14F]" />
            </div>
          </div>

          {/* Empty Cart State */}
          <div className="px-6 py-10 text-center space-y-4">
            <img
              src={IMAGES.IMG_03.src}
              alt={IMAGES.IMG_03.alt}
              className="w-16 h-16 mx-auto object-contain opacity-90"
            />
            <p className="font-display text-3xl uppercase text-[#CBA14F]">
              NOTHING HERE YET.
            </p>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs mx-auto">
              Your cart is living in the 61st second too. All 3 0.0% alcohol drinks are Out of Stock until Batch 1 drops.
            </p>
          </div>

          {/* Pre-Launch Lineup Preview */}
          <div className="px-6 pb-6 space-y-2.5">
            <p className="font-display text-xs tracking-[0.2em] text-white/60">
              WAITLIST DRINKS
            </p>
            {PRODUCTS.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                onClick={closeCart}
                className="flex items-center justify-between p-2.5 border border-white/15 bg-[#101010] hover:border-[#CBA14F] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={p.gallery[0].src}
                    alt={p.gallery[0].alt}
                    className="w-8 h-12 object-contain"
                  />
                  <div>
                    <p className="font-display text-sm text-white">{p.name}</p>
                    <p className="text-[11px] text-white/55">0.0% Alcohol</p>
                  </div>
                </div>
                <OutOfStockBadge className="!text-[9px] !px-1.5 !py-0.5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Sticky Footer inside Drawer */}
        <div className="p-6 border-t border-white/15 bg-[#050505] space-y-4">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="w-full py-3 px-4 bg-white/10 text-white/40 border border-white/15 font-display text-sm tracking-[0.18em] cursor-not-allowed"
          >
            CHECKOUT LOCKED · 0 IN CART
          </button>
          <div className="space-y-2">
            <p className="font-display text-sm uppercase tracking-wider text-[#CBA14F]">
              GET FIRST ACCESS TO BATCH 1
            </p>
            <NotifyMeForm formType="notify" buttonLabel="NOTIFY ME" placeholder="you@email.com" />
          </div>
        </div>
      </aside>
    </div>
  );
}
