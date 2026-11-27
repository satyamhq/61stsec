// ============================================================
// 61st Sec — Email Popup (Once per session, after cookies or 12s)
// No discount claims — first access only.
// ============================================================
'use client';

import { useSite } from '@/components/providers/SiteProvider';
import { IMAGES } from '@/data/images';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';

export function EmailPopup() {
  const { isPopupOpen, closePopup } = useSite();

  if (!isPopupOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Join the 61st Sec email list"
    >
      <div className="relative w-full max-w-2xl bg-[#0A0A0A] border border-[#C9A227] grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close popup"
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-black/80 text-white hover:text-[#C9A227] border border-white/20 cursor-pointer"
        >
          ✕
        </button>

        <div className="relative aspect-[4/5] bg-[#111111]">
          <img
            src={IMAGES.IMG_49.src}
            alt={IMAGES.IMG_49.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A227]">
            0.0% ALCOHOL · FIRST ACCESS
          </p>
          <h2 className="font-display text-3xl uppercase leading-none text-white">
            BAD NEWS: THERE IS NO 61ST SECOND.
          </h2>
          <p className="font-display text-xl uppercase text-[#C9A227]">
            GOOD NEWS: THERE WILL BE BEER FOR IT.
          </p>
          <p className="text-sm text-white/75">
            Be first in line when Batch 1 drops. No fake discounts — just first dibs.
          </p>

          <NotifyMeForm
            formType="notify"
            buttonLabel="I WANT IN"
            placeholder="you@email.com"
          />

          <button
            type="button"
            onClick={closePopup}
            className="text-left text-xs text-white/50 hover:text-white underline underline-offset-2 cursor-pointer"
          >
            No thanks, 60 seconds is enough for me
          </button>
        </div>
      </div>
    </div>
  );
}
