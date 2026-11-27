// ============================================================
// 61st Sec — Cookie Banner & Cookie Settings Modal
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
          className="fixed bottom-0 inset-x-0 z-50 bg-[#0A0A0A] border-t border-[#C9A227]/50 px-4 sm:px-6 py-4"
          role="region"
          aria-label="Cookie consent"
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-white/80">
              We use cookies to keep the 61st second ticking smoothly and remember your preferences.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openCookieSettings}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-white hover:border-[#C9A227] hover:text-[#C9A227] transition-colors cursor-pointer"
              >
                Cookie Settings
              </button>
              <button
                type="button"
                onClick={() => acceptCookies('accepted')}
                className="px-5 py-2 text-xs font-display uppercase tracking-wider bg-[#C9A227] text-[#0A0A0A] hover:bg-white transition-colors cursor-pointer"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}

      {isCookieSettingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Settings"
        >
          <div className="w-full max-w-md bg-[#0F0F0F] border border-white/20 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl uppercase text-white">COOKIE SETTINGS</h2>
              <button
                type="button"
                onClick={closeCookieSettings}
                aria-label="Close cookie settings"
                className="p-1 text-white/70 hover:text-[#C9A227] cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-white/75 leading-relaxed">
              Essential storage is used for your cookie preference and session popup state. No third-party ad trackers are active.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => acceptCookies('essential')}
                className="flex-1 py-2.5 px-4 text-xs font-bold uppercase tracking-wider border border-white/25 text-white hover:border-[#C9A227] cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => acceptCookies('accepted')}
                className="flex-1 py-2.5 px-4 text-xs font-display uppercase tracking-wider bg-[#C9A227] text-[#0A0A0A] hover:bg-white cursor-pointer"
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
