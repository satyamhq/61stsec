// ============================================================
// 61st Sec — Empty Cart Drawer (Page 18)
// Permanently empty; Notify Me field inside.
// ============================================================
'use client';

import { useSite } from '@/components/providers/SiteProvider';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export function CartDrawer() {
  const { isCartOpen, closeCart } = useSite();

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div className="flex-1" onClick={closeCart} />
      <aside className="w-full max-w-md bg-[#0A0A0A] border-l border-white/20 p-6 flex flex-col justify-between h-full overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-white/15">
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
              className="p-2 text-white/70 hover:text-[#C9A227] cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="py-12 text-center space-y-4">
            <p className="font-display text-2xl uppercase text-[#C9A227]">
              NOTHING HERE YET.
            </p>
            <p className="text-sm text-white/75 leading-relaxed">
              Your cart is living in the 61st second too — nothing here yet. All 3 drinks are currently Out of Stock.
            </p>
          </div>
        </div>

        <div className="border-t border-white/15 pt-6 space-y-3">
          <p className="font-display text-lg uppercase tracking-wide text-white">
            GET FIRST ACCESS TO BATCH 1
          </p>
          <NotifyMeForm formType="notify" buttonLabel="NOTIFY ME" placeholder="you@email.com" />
        </div>
      </aside>
    </div>
  );
}
