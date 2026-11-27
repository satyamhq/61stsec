// ============================================================
// 61st Sec — Global UI State Provider
// Manages Cart Drawer (always 0), Cookie Consent, Email Popup
// ============================================================
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type CookieConsentStatus = 'accepted' | 'essential' | null;

interface SiteContextValue {
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  cookieConsent: CookieConsentStatus;
  isCookieSettingsOpen: boolean;
  openCookieSettings: () => void;
  closeCookieSettings: () => void;
  acceptCookies: (mode: 'accepted' | 'essential') => void;
  isPopupOpen: boolean;
  closePopup: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const COOKIE_STORAGE_KEY = '61stsec_cookie_consent';
const POPUP_SESSION_KEY = '61stsec_popup_dismissed';

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cookieConsent, setCookieConsent] = useState<CookieConsentStatus>('accepted');
  const [cookieLoaded, setCookieLoaded] = useState(false);
  const [isCookieSettingsOpen, setIsCookieSettingsOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Hydrate cookie consent from localStorage
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
        if (saved === 'accepted' || saved === 'essential') {
          setCookieConsent(saved);
        } else {
          setCookieConsent(null);
        }
      } catch {
        setCookieConsent(null);
      }
      setCookieLoaded(true);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  // Show email popup once per session: after cookie banner is dismissed AND >= 12s
  useEffect(() => {
    if (!cookieLoaded || cookieConsent === null) return;
    try {
      if (sessionStorage.getItem(POPUP_SESSION_KEY) === '1') return;
    } catch {
      // ignore
    }

    const timer = setTimeout(() => {
      try {
        if (sessionStorage.getItem(POPUP_SESSION_KEY) !== '1') {
          setIsPopupOpen(true);
        }
      } catch {
        setIsPopupOpen(true);
      }
    }, 12000);

    return () => clearTimeout(timer);
  }, [cookieLoaded, cookieConsent]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const acceptCookies = useCallback((mode: 'accepted' | 'essential') => {
    setCookieConsent(mode);
    setIsCookieSettingsOpen(false);
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, mode);
    } catch {
      // ignore
    }
  }, []);

  const openCookieSettings = useCallback(() => setIsCookieSettingsOpen(true), []);
  const closeCookieSettings = useCallback(() => setIsCookieSettingsOpen(false), []);

  const closePopup = useCallback(() => {
    setIsPopupOpen(false);
    try {
      sessionStorage.setItem(POPUP_SESSION_KEY, '1');
    } catch {
      // ignore
    }
  }, []);

  return (
    <SiteContext.Provider
      value={{
        isCartOpen,
        openCart,
        closeCart,
        cookieConsent: cookieLoaded ? cookieConsent : 'accepted',
        isCookieSettingsOpen,
        openCookieSettings,
        closeCookieSettings,
        acceptCookies,
        isPopupOpen,
        closePopup,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
