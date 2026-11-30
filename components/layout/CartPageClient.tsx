// ============================================================
// 61st Sec — Full Cart Page (/cart) synced with CartDrawer (§10)
// ============================================================
'use client';

import Link from 'next/link';
import { useSite } from '@/components/providers/SiteProvider';

export function CartPageClient() {
  const { cartItems, subtotal, updateQuantity, removeItem, clearCart } = useSite();

  return (
    <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
      <div className="ld-container max-w-[980px] space-y-8">
        <div className="flex items-end justify-between border-b-[3px] border-[#000000] pb-4">
          <h1 className="ld-h1-page">YOUR CART</h1>
          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-[13px] font-bold uppercase underline hover:text-[#b00020] cursor-pointer"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="border-[3px] border-[#000000] bg-[#f4f1ea] p-12 text-center space-y-5">
            <picture>
              <source srcSet="/images/logo-black-300.webp" type="image/webp" />
              <img
                src="/images/logo-black.png"
                alt="61st Sec wordmark"
                width={300}
                height={88}
                className="h-[48px] w-auto min-w-[110px] mx-auto object-contain"
              />
            </picture>
            <h2 className="ld-h3">Your cart is dead empty.</h2>
            <p className="text-[16px] text-[#6b6b6b] max-w-[460px] mx-auto">
              Explore our four Sparkling Energy flavours or join the Merch waitlist for Batch 1 apparel drops.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/collections/beverages" className="ld-btn ld-btn-black">
                SHOP ENERGY
              </Link>
              <Link href="/collections/merch-store" className="ld-btn ld-btn-outline">
                VIEW MERCH
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.variant}`}
                  className="border-[3px] border-[#000000] p-5 flex items-center gap-5"
                >
                  <div
                    className="w-24 h-28 shrink-0 border-2 border-[#000000] flex items-center justify-center p-2"
                    style={{ backgroundColor: item.surfaceColor || '#f4f1ea' }}
                  >
                    <img src={item.image} alt={item.name} className="h-full w-auto object-contain" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h2 className="ld-h3">{item.name}</h2>
                    <p className="text-[14px] text-[#6b6b6b]">{item.variant}</p>
                    <p className="text-[15px] font-bold">
                      {item.price !== null ? `$${item.price.toFixed(2)}` : 'Price announced at launch'}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <div className="inline-flex items-center border-2 border-[#000000]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.variant, item.quantity - 1)}
                        className="w-9 h-9 font-bold cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-9 text-center font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.variant, item.quantity + 1)}
                        className="w-9 h-9 font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id, item.variant)}
                      className="text-[12px] font-bold uppercase underline hover:text-[#b00020] cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 border-[3px] border-[#000000] bg-[#f4f1ea] p-6 space-y-4 h-fit">
              <h2 className="ld-h3">ORDER SUMMARY</h2>
              <div className="flex justify-between text-[15px] font-bold border-t border-[#e5e0d3] pt-4">
                <span>SUBTOTAL</span>
                <span>{subtotal !== null ? `$${subtotal.toFixed(2)}` : 'Price announced at launch'}</span>
              </div>
              <button type="button" disabled className="ld-btn ld-btn-black w-full">
                CHECKOUT OPENS AT LAUNCH
              </button>
              <Link href="/pages/country-club" className="block text-center text-[13.5px] font-bold underline">
                Join Country Club waitlist
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
