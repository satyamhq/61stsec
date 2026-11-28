// ============================================================
// 61st Sec — Email Popup Modal (§7C & §11 Exact Spec)
// Max width 520px, black bg, 3px gold border, padding 38px,
// stacked wordmark logo on top (no icon), gold CTA, exact decline text.
// ============================================================
'use client';

import { useEffect } from 'react';
import { useSite } from '@/components/providers/SiteProvider';
import { IMAGES } from '@/data/images';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export function EmailPopup() {
  const { isPopupOpen, closePopup } = useSite();

  useEffect(() => {
    if (!isPopupOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePopup();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isPopupOpen, closePopup]);

  if (!isPopupOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Join the 61st Sec email list"
    >
      <div className="relative w-full max-w-[520px] bg-[#000000] text-[#ffffff] border-[3px] border-[#c9a227] p-[38px] text-center space-y-5">
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close popup"
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[#000000] text-[#ffffff] hover:bg-[#c9a227] hover:text-[#000000] border-[3px] border-[#c9a227] font-black cursor-pointer transition-colors duration-150"
        >
          ✕
        </button>

        <img
          src={IMAGES.LOGO_STACKED.src}
          alt={IMAGES.LOGO_STACKED.alt}
          className="h-[110px] w-auto min-w-[110px] mx-auto object-contain"
        />

        <div className="flex justify-center">
          <ZeroBadge />
        </div>

        <h2 className="ld-h2 text-[#ffffff]">
          BAD NEWS: THERE IS NO 61ST SECOND.
        </h2>

        <p className="text-[16px] text-[#f4f1ea]/85 leading-[1.55]">
          GOOD NEWS: THERE WILL BE BEER FOR IT. Drop your email for first-batch access — all 3 flavours are Out of Stock until Batch 1.
        </p>

        <NotifyMeForm
          formType="notify"
          buttonLabel="I WANT IN"
          placeholder="you@email.com"
          onSuccessCallback={() => setTimeout(closePopup, 1400)}
        />

        <button
          type="button"
          onClick={closePopup}
          className="inline-block text-[13.5px] font-semibold text-[#f4f1ea]/70 hover:text-[#c9a227] underline underline-offset-4 cursor-pointer"
        >
          No thanks, 60 seconds is enough for me
        </button>
      </div>
    </div>
  );
}
