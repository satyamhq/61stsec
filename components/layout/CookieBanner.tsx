// ============================================================
// 61st Sec — Cookie Banner & Settings Modal (§6 Exact Spec)
// Fixed bottom, inset 16px, white bg, 3px black border, hard shadow,
// Accept button height 48px; never reappears after accept.
// ============================================================
'use client';

import { useSite } from '@/components/providers/SiteProvider';

export function CookieBanner() {
  const {
    cookieConsent,
    isCookieSettingsOpen,
    openCookieSettings,
    closeCookieSettings,
    acceptCookies,
  } = useSite();

  return (
    <>
      {cookieConsent === null && (
        <div
          className="fixed bottom-[16px] left-[16px] right-[16px] sm:max-w-3xl sm:mx-auto z-50 bg-[#ffffff] text-[#0a0a0a] border-[3px] border-[#000000] ld-hard-shadow px-5 py-4"
          role="region"
          aria-label="Cookie consent"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-[14px] font-semibold leading-[1.45] text-[#151515]">
              We use essential cookies to keep the 61st second ticking and remember your preferences.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openCookieSettings}
                className="h-[48px] px-5 border-[3px] border-[#000000] bg-[#ffffff] text-[#000000] text-[13px] font-black uppercase tracking-[0.08em] hover:bg-[#f4f1ea] transition-colors duration-150 cursor-pointer"
              >
                Settings
              </button>
              <button
                type="button"
                onClick={() => acceptCookies('accepted')}
                className="h-[48px] px-6 border-[3px] border-[#000000] bg-[#000000] text-[#ffffff] text-[13px] font-black uppercase tracking-[0.08em] hover:bg-[#c9a227] hover:text-[#000000] transition-colors duration-150 cursor-pointer"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}

      {isCookieSettingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Settings"
        >
          <div className="w-full max-w-md bg-[#ffffff] text-[#0a0a0a] border-[3px] border-[#000000] ld-hard-shadow p-6 space-y-5">
            <div className="flex items-center justify-between border-b-[3px] border-[#000000] pb-3">
              <h2 className="font-display text-[26px] font-black uppercase text-[#000000]">
                COOKIE SETTINGS
              </h2>
              <button
                type="button"
                onClick={closeCookieSettings}
                aria-label="Close cookie settings"
                className="w-9 h-9 border-[3px] border-[#000000] text-[#000000] hover:bg-[#c9a227] font-black flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-[16px] text-[#151515] leading-[1.55]">
              Essential storage is used only to remember your cookie consent and once-per-session popup state.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => acceptCookies('essential')}
                className="flex-1 h-[48px] px-4 border-[3px] border-[#000000] bg-[#ffffff] text-[#000000] text-[13px] font-black uppercase tracking-[0.08em] hover:bg-[#f4f1ea] cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => acceptCookies('accepted')}
                className="flex-1 h-[48px] px-4 border-[3px] border-[#000000] bg-[#000000] text-[#ffffff] text-[13px] font-black uppercase tracking-[0.08em] hover:bg-[#c9a227] hover:text-[#000000] cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
