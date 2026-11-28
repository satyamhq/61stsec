// ============================================================
// 61st Sec — Empty Cart Drawer (§1C & §5 Exact Spec)
// Width 420px (92vw mobile), 300ms ease, dark overlay behind.
// Always empty at launch; uses clean tallboy can + Notify Me.
// Closes on overlay click, x button, or Esc.
// ============================================================
'use client';

import { useEffect } from 'react';
import { useSite } from '@/components/providers/SiteProvider';
import { IMAGES } from '@/data/images';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export function CartDrawer() {
  const { isCartOpen, closeCart } = useSite();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, closeCart]);

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-300 ${
        isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isCartOpen}
      aria-label="Shopping cart"
    >
      {/* Dark backdrop */}
      <div
        className="flex-1 bg-[#000000]/75 transition-opacity duration-300"
        onClick={closeCart}
      />

      {/* Slide-out panel: 420px wide (92vw mobile), 300ms ease */}
      <aside
        className={`w-[420px] max-w-[92vw] bg-[#ffffff] text-[#0a0a0a] border-l-[3px] border-[#000000] flex flex-col justify-between h-full overflow-y-auto transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="p-6 flex items-center justify-between border-b-[3px] border-[#000000] bg-[#f4f1ea]">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-[24px] font-black uppercase leading-none text-[#000000]">
                CART (0)
              </h2>
              <ZeroBadge />
            </div>
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart"
              className="w-[40px] h-[40px] border-[3px] border-[#000000] bg-[#ffffff] text-[#000000] hover:bg-[#c9a227] font-black flex items-center justify-center cursor-pointer transition-colors duration-150"
            >
              ✕
            </button>
          </div>

          <div className="px-6 py-10 text-center space-y-5">
            <div className="w-32 h-44 mx-auto bg-[#000000] border-[3px] border-[#000000] overflow-hidden">
              <img
                src={IMAGES.IMG_05.src}
                alt={IMAGES.IMG_05.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-display text-[26px] font-black uppercase leading-[1.05] text-[#000000]">
              NOTHING HERE YET.
            </p>
            <p className="text-[16px] text-[#151515] leading-[1.55] max-w-xs mx-auto">
              Your cart is living in the 61st second too — nothing here yet.
            </p>
          </div>
        </div>

        <div className="p-6 border-t-[3px] border-[#000000] bg-[#f4f1ea] space-y-4">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="btn-disabled w-full"
          >
            OUT OF STOCK
          </button>
          <div className="space-y-2">
            <p className="text-[12.5px] font-black uppercase tracking-[0.2em] text-[#8a6d35]">
              GET FIRST ACCESS TO BATCH 1
            </p>
            <NotifyMeForm
              formType="notify"
              buttonLabel="NOTIFY ME"
              placeholder="you@email.com"
              variant="light"
            />
          </div>
        </div>
      </aside>
    </div>
  );
}
