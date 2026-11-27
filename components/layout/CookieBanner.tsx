// ============================================================
// 61st Sec — Liquid Death Style Cookie Banner & Settings Modal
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
          className="fixed bottom-0 inset-x-0 z-50 bg-[#050505] border-t-2 border-[#CBA14F] px-4 sm:px-6 py-4 shadow-2xl"
          role="region"
          aria-label="Cookie consent"
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-white/85">
              We use essential cookies to keep the 61st second ticking cleanly and remember your preferences.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openCookieSettings}
                className="px-4 py-2 font-display text-xs uppercase tracking-[0.16em] border-2 border-white/30 text-white hover:border-[#CBA14F] hover:text-[#CBA14F] transition-colors cursor-pointer"
              >
                Cookie Settings
              </button>
              <button
                type="button"
                onClick={() => acceptCookies('accepted')}
                className="px-5 py-2 font-display text-xs uppercase tracking-[0.16em] bg-[#CBA14F] text-[#050505] border-2 border-[#CBA14F] hover:bg-white hover:border-white transition-colors cursor-pointer"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}

      {isCookieSettingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Settings"
        >
          <div className="w-full max-w-md bg-[#0A0A0A] border-2 border-[#CBA14F] p-6 space-y-5 shadow-[8px_8px_0_rgba(203,161,79,0.28)]">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <h2 className="font-display text-2xl uppercase text-white">COOKIE SETTINGS</h2>
              <button
                type="button"
                onClick={closeCookieSettings}
                aria-label="Close cookie settings"
                className="w-8 h-8 border border-white/25 text-white hover:border-[#CBA14F] hover:text-[#CBA14F] flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Essential storage is used only to save your cookie preference and session popup status. No third-party ad tracking is active.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => acceptCookies('essential')}
                className="flex-1 py-2.5 px-4 font-display text-xs uppercase tracking-[0.16em] border-2 border-white/30 text-white hover:border-[#CBA14F] cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => acceptCookies('accepted')}
                className="flex-1 py-2.5 px-4 font-display text-xs uppercase tracking-[0.16em] bg-[#CBA14F] text-[#050505] border-2 border-[#CBA14F] hover:bg-white cursor-pointer"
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
