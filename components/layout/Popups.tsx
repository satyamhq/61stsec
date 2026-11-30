// ============================================================
// 61st Sec — Cookie Banner & Preferences Modal + Email Popup (§7 & §15.F)
// >=44px tap targets on mobile; WebP logo with explicit dims; safe-area bottom spacing.
// ============================================================
'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useSite } from '@/components/providers/SiteProvider';
import { NotifyForm } from '@/components/forms/NotifyModal';

export function CookieBanner() {
  const {
    cookieConsent,
    cookieSettingsOpen,
    openCookieSettings,
    closeCookieSettings,
    saveCookieConsent,
  } = useSite();

  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (!cookieSettingsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCookieSettings();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cookieSettingsOpen, closeCookieSettings]);

  const showBanner = cookieConsent === null && !cookieSettingsOpen;

  return (
    <>
      {showBanner && (
        <div
          className="fixed bottom-3 left-3 right-3 md:left-auto md:right-5 md:max-w-[420px] z-40 bg-[#ffffff] text-[#0a0a0a] border-2 border-[#000000] ld-hard-shadow px-4 py-3 mb-[env(safe-area-inset-bottom)] space-y-2.5"
          role="region"
          aria-label="Cookie consent"
        >
          <p className="text-[12.5px] leading-[1.4]">
            We use essential cookies to run 61st Sec and optional cookies to measure traffic.{' '}
            <Link href="/policies/privacy-policy" className="underline font-bold">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => saveCookieConsent({ analytics: true, marketing: true })}
              className="ld-btn ld-btn-black min-h-[44px] h-[44px] px-4 text-[12px]"
            >
              ACCEPT ALL
            </button>
            <button
              type="button"
              onClick={() => saveCookieConsent({ analytics: false, marketing: false })}
              className="ld-btn ld-btn-outline min-h-[44px] h-[44px] px-4 text-[12px]"
            >
              ESSENTIAL
            </button>
            <button
              type="button"
              onClick={openCookieSettings}
              className="min-h-[44px] px-2 text-[12.5px] font-bold underline cursor-pointer"
            >
              Settings
            </button>
          </div>
        </div>
      )}

      {cookieSettingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/75"
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Settings"
          onClick={closeCookieSettings}
        >
          <div
            className="bg-[#ffffff] text-[#0a0a0a] border-[3px] border-[#000000] ld-hard-shadow max-w-[500px] w-full p-8 space-y-5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeCookieSettings}
              aria-label="Close cookie settings"
              className="absolute top-4 right-4 w-11 h-11 border-2 border-[#000000] flex items-center justify-center hover:bg-[#c9a227] cursor-pointer"
            >
              ✕
            </button>
            <h2 className="ld-h3">COOKIE SETTINGS &amp; PRIVACY CHOICES</h2>
            <div className="space-y-3 text-[14.5px]">
              <div className="p-3 border-2 border-[#000000] bg-[#f4f1ea] flex items-center justify-between">
                <div>
                  <p className="font-bold">Strictly Necessary</p>
                  <p className="text-[13px] text-[#6b6b6b]">Required for cart and navigation state.</p>
                </div>
                <span className="text-[12px] font-black uppercase">ALWAYS ON</span>
              </div>
              <label className="p-3 border-2 border-[#000000] flex items-center justify-between cursor-pointer min-h-[56px]">
                <div>
                  <p className="font-bold">Analytics</p>
                  <p className="text-[13px] text-[#6b6b6b]">Helps us improve site speed and experience.</p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="w-5 h-5 accent-[#000000]"
                />
              </label>
              <label className="p-3 border-2 border-[#000000] flex items-center justify-between cursor-pointer min-h-[56px]">
                <div>
                  <p className="font-bold">Marketing</p>
                  <p className="text-[13px] text-[#6b6b6b]">Used for launch announcements.</p>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="w-5 h-5 accent-[#000000]"
                />
              </label>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => saveCookieConsent({ analytics, marketing })}
                className="ld-btn ld-btn-black flex-1 h-[48px]"
              >
                SAVE PREFERENCES
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function EmailPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // F7: Never show on PDPs, cart, account, or checkout routes
  const blockedRoute =
    pathname.startsWith('/products') ||
    pathname.startsWith('/account') ||
    pathname.startsWith('/cart') ||
    pathname.startsWith('/checkout');

  useEffect(() => {
    if (blockedRoute) return;
    try {
      if (sessionStorage.getItem('61stsec_email_popup_shown')) return;
    } catch {
      return;
    }

    const mountedAt = Date.now();
    let lastInteractionAt = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const noteActivity = () => {
      lastInteractionAt = Date.now();
    };

    const tryTrigger = () => {
      try {
        if (sessionStorage.getItem('61stsec_email_popup_shown')) return;
      } catch {
        return;
      }
      const now = Date.now();
      // Never within first 10s, and never interrupt active clicking/scrolling/typing
      if (now - mountedAt < 10000) return;
      const idleSince = now - lastInteractionAt;
      if (lastInteractionAt > 0 && idleSince < 3500) {
        timer = setTimeout(tryTrigger, 3500 - idleSince + 100);
        return;
      }
      try {
        sessionStorage.setItem('61stsec_email_popup_shown', '1');
      } catch {
        // Ignore
      }
      setOpen(true);
    };

    timer = setTimeout(tryTrigger, 12000);
    window.addEventListener('pointerdown', noteActivity, { passive: true });
    window.addEventListener('keydown', noteActivity, { passive: true });
    window.addEventListener('scroll', noteActivity, { passive: true });
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 4 && Date.now() - mountedAt >= 10000) tryTrigger();
    };
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('pointerdown', noteActivity);
      window.removeEventListener('keydown', noteActivity);
      window.removeEventListener('scroll', noteActivity);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [blockedRoute]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open || blockedRoute) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/80"
      role="dialog"
      aria-modal="true"
      aria-label="Join the Country Club email popup"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-[#000000] text-[#ffffff] border-[3px] border-[#c9a227] max-w-[540px] w-full p-8 sm:p-10 relative space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close popup"
          className="absolute top-4 right-4 w-11 h-11 border-2 border-[#ffffff] text-[#ffffff] flex items-center justify-center hover:bg-[#c9a227] hover:text-[#000000] cursor-pointer"
        >
          ✕
        </button>
        <picture>
          <source srcSet="/images/logo-white-300.webp" type="image/webp" />
          <img
            src="/images/logo-white.png"
            alt="61st Sec white wordmark"
            width={300}
            height={92}
            className="h-[36px] w-auto object-contain"
          />
        </picture>
        <p className="ld-kicker">DEATH TO DROWSY</p>
        <h2 className="ld-h2 text-[#ffffff]">JOIN THE COUNTRY CLUB</h2>
        <p className="text-[16px] text-[#f4f1ea]/90">
          Get first access when all 4 Sparkling Energy flavours and Batch 1 merch go live. Zero sugar, 5 calories, 100mg unextreme caffeine.
        </p>
        <NotifyForm formType="newsletter" buttonLabel="HELL YES" dark />
      </div>
    </div>
  );
}
