// ============================================================
// 61st Sec — Slide-Over Cart Drawer (§10, §15.D, F1, §7.6 Mobile)
// Zero [[PRICE]] tokens rendered; >=44px tap targets; full-width mobile + safe-area padding.
// ============================================================
'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { MERCH_ITEMS } from '@/data/merch';
import { useSite } from '@/components/providers/SiteProvider';

export function CartDrawer() {
  const {
    cartItems,
    totalItems,
    subtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    openNotifyModal,
  } = useSite();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const threshold = SITE_CONFIG.freeShippingThreshold;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div
        className="fixed inset-0 bg-[#000000]/65 transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full sm:w-[420px] max-w-full bg-[#ffffff] text-[#0a0a0a] h-full flex flex-col border-l-[3px] border-[#000000] pb-[env(safe-area-inset-bottom)]">
        {/* Header */}
        <div className="px-6 py-4 border-b-[3px] border-[#000000] flex items-center justify-between">
          <h2 className="font-display text-[28px] leading-none uppercase text-[#000000]">
            YOUR CART ({totalItems})
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-11 h-11 border-2 border-[#000000] flex items-center justify-center text-[#000000] hover:bg-[#c9a227] transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* §15.D: Omit free-shipping progress bar until threshold config is supplied */}
        {threshold !== null && subtotal !== null && (
          <div className="px-6 py-3 bg-[#f4f1ea] border-b border-[#e5e0d3] text-[13px] font-bold uppercase tracking-[0.04em]">
            {subtotal >= threshold
              ? 'You unlocked free shipping!'
              : `Add $${(threshold - subtotal).toFixed(2)} more for free shipping`}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain flex flex-col justify-between">
          {cartItems.length === 0 ? (
            <div className="p-8 text-center space-y-5 my-auto">
              <picture>
                <source srcSet="/images/logo-black-300.webp" type="image/webp" />
                <img
                  src="/images/logo-black.png"
                  alt="61st Sec wordmark"
                  width={300}
                  height={88}
                  className="h-[44px] w-auto min-w-[110px] mx-auto object-contain"
                />
              </picture>
              <p className="font-display text-[28px] leading-none uppercase text-[#000000]">
                Your cart is dead empty.
              </p>
              <p className="text-[15px] text-[#6b6b6b]">
                Explore the four Sparkling Energy flavours or get notified for upcoming merch drops.
              </p>
              <div className="pt-2">
                <Link
                  href="/collections/beverages"
                  onClick={closeCart}
                  className="ld-btn ld-btn-black w-full"
                >
                  SHOP NOW
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-6 space-y-5">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.variant}`}
                  className="flex gap-4 pb-5 border-b border-[#e5e0d3]"
                >
                  <div
                    className="w-20 h-24 shrink-0 flex items-center justify-center p-2 border-2 border-[#000000]"
                    style={{ backgroundColor: item.surfaceColor || '#f4f1ea' }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      width={260}
                      height={336}
                      className="h-full w-auto object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[20px] leading-tight uppercase">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id, item.variant)}
                        aria-label={`Remove ${item.name}`}
                        className="min-h-[44px] px-2 text-[12px] font-bold uppercase text-[#6b6b6b] hover:text-[#b00020] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-[13px] text-[#6b6b6b] mt-0.5">{item.variant}</p>
                    {item.price !== null && (
                      <p className="text-[14px] font-bold mt-1">${item.price.toFixed(2)}</p>
                    )}

                    <div className="mt-3 inline-flex items-center border-2 border-[#000000]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.variant, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-11 h-11 flex items-center justify-center font-bold hover:bg-[#f4f1ea] cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-10 text-center text-[14px] font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.variant, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-11 h-11 flex items-center justify-center font-bold hover:bg-[#f4f1ea] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* §15.D: Bottom Grey "BUT WAIT, THERE'S MORE!" Upsell Carousel (F1: no [[PRICE]]) */}
          <div className="bg-[#f4f1ea] border-t border-[#e5e0d3] p-6 space-y-4">
            <p className="font-display text-[22px] leading-none uppercase text-[#000000]">
              BUT WAIT, THERE&apos;S MORE!
            </p>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {MERCH_ITEMS.slice(0, 3).map((merch) => (
                <div
                  key={merch.slug}
                  className="w-[175px] shrink-0 bg-[#ffffff] border-2 border-[#000000] p-3 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="h-[88px] bg-[#000000] flex items-center justify-center p-3">
                      <picture>
                        <source srcSet="/images/logo-white-300.webp" type="image/webp" />
                        <img
                          src="/images/logo-white.png"
                          alt={`61st Sec ${merch.name}`}
                          width={300}
                          height={92}
                          className="h-[24px] w-auto object-contain"
                        />
                      </picture>
                    </div>
                    <p className="font-display text-[16px] leading-tight uppercase">
                      {merch.name}
                    </p>
                    <p className="text-[11px] font-black uppercase tracking-[0.08em] text-[#72561e]">
                      COMING SOON
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openNotifyModal({
                        title: `NOTIFY ME: ${merch.name.toUpperCase()}`,
                        subtitle: 'Get alerted the instant 61st Sec merch drops.',
                        formType: 'merch',
                        productSlug: merch.slug,
                      })
                    }
                    className="w-full min-h-[44px] border border-[#000000] font-display text-[13px] tracking-[0.06em] uppercase hover:bg-[#000000] hover:text-[#ffffff] transition-colors cursor-pointer"
                  >
                    NOTIFY ME
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cart Footer Summary */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t-[3px] border-[#000000] bg-[#ffffff] space-y-3">
            <div className="flex items-center justify-between text-[15px] font-bold">
              <span className="uppercase tracking-[0.06em]">Subtotal</span>
              <span>{subtotal !== null ? `$${subtotal.toFixed(2)}` : 'Announced at launch'}</span>
            </div>
            <button
              type="button"
              disabled
              className="ld-btn ld-btn-black w-full"
            >
              CHECKOUT OPENS AT LAUNCH
            </button>
            <div className="flex items-center justify-between text-[13px]">
              <Link
                href="/cart"
                onClick={closeCart}
                className="min-h-[44px] inline-flex items-center underline font-semibold hover:text-[#c9a227]"
              >
                View full cart
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="min-h-[44px] inline-flex items-center underline font-semibold hover:text-[#c9a227] cursor-pointer"
              >
                or continue shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
