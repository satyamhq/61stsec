// ============================================================
// 61st Sec — Liquid Death Style Email Popup Modal
// Shows once per session after cookies dismissed & >= 12s.
// ============================================================
'use client';

import { useSite } from '@/components/providers/SiteProvider';
import { IMAGES } from '@/data/images';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export function EmailPopup() {
  const { isPopupOpen, closePopup } = useSite();

  if (!isPopupOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Join the 61st Sec email list"
    >
      <div className="relative w-full max-w-2xl bg-[#080808] bg-ld-grain border-2 border-[#CBA14F] shadow-[10px_10px_0_rgba(203,161,79,0.28)] grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close popup"
          className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center bg-black text-white hover:bg-[#CBA14F] hover:text-black border-2 border-white/30 hover:border-[#CBA14F] transition-colors cursor-pointer"
        >
          ✕
        </button>

        <div className="relative aspect-[4/5] bg-[#111111] border-b-2 md:border-b-0 md:border-r-2 border-white/15">
          <img
            src={IMAGES.IMG_49.src}
            alt={IMAGES.IMG_49.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <ZeroBadge variant="gold" />
          </div>
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className="font-display text-xs tracking-[0.22em] text-[#CBA14F]">
            FIRST ACCESS · ZERO ALCOHOL
          </p>
          <h2 className="font-gothic text-4xl leading-[0.95] text-white">
            Bad news: there is no 61st second.
          </h2>
          <p className="font-display text-xl uppercase text-[#CBA14F]">
            GOOD NEWS: THERE WILL BE BEER FOR IT.
          </p>
          <p className="text-sm text-white/75">
            Drop your email to be first in line when Batch 1 of 61st Original, 61st Red, and 61st Frost drops.
          </p>

          <NotifyMeForm
            formType="notify"
            buttonLabel="I WANT IN"
            placeholder="you@email.com"
          />

          <button
            type="button"
            onClick={closePopup}
            className="text-left text-xs text-white/50 hover:text-[#CBA14F] underline underline-offset-4 cursor-pointer"
          >
            No thanks, 60 seconds is enough for me
          </button>
        </div>
      </div>
    </div>
  );
}
