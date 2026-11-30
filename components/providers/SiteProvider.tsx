// ============================================================
// 61st Sec — Global Client Context (Cart, Notify Modal, Cookie Preferences, Account Preview)
// ============================================================
'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { FormType } from '@/app/api/forms/route';

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  variant: string;
  image: string;
  surfaceColor: string;
  price: number | null;
  quantity: number;
}

export interface AccountSession {
  email: string;
  name: string;
  signedInAt: string;
}

export interface CookieConsent {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  savedAt: string;
}

interface NotifyModalState {
  open: boolean;
  title: string;
  subtitle: string;
  formType: FormType;
  productSlug?: string;
}

interface SiteContextValue {
  cartItems: CartItem[];
  totalItems: number;
  subtotal: number | null;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  updateQuantity: (id: string, variant: string, quantity: number) => void;
  removeItem: (id: string, variant: string) => void;
  clearCart: () => void;

  notifyModal: NotifyModalState;
  openNotifyModal: (opts?: Partial<Omit<NotifyModalState, 'open'>>) => void;
  closeNotifyModal: () => void;

  cookieSettingsOpen: boolean;
  openCookieSettings: () => void;
  closeCookieSettings: () => void;
  cookieConsent: CookieConsent | null;
  saveCookieConsent: (consent: Omit<CookieConsent, 'necessary' | 'savedAt'>) => void;

  accountSession: AccountSession | null;
  signIn: (session: AccountSession) => void;
  signOut: () => void;
}

const CART_KEY = '61stsec_cart_v2';
const COOKIE_KEY = '61stsec_cookies_v2';
const ACCOUNT_KEY = '61stsec_account_v2';

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartHydrated, setCartHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [cookieConsent, setCookieConsent] = useState<CookieConsent | null>(null);
  const [accountSession, setAccountSession] = useState<AccountSession | null>(null);

  const [notifyModal, setNotifyModal] = useState<NotifyModalState>({
    open: false,
    title: 'GET NOTIFIED AT LAUNCH',
    subtitle: 'Join the 61st Sec list to hear first when batch drops go live.',
    formType: 'notify',
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const savedCart = localStorage.getItem(CART_KEY);
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCartItems(parsed);
        }
        const savedCookie = localStorage.getItem(COOKIE_KEY);
        if (savedCookie) setCookieConsent(JSON.parse(savedCookie));

        const savedAccount = localStorage.getItem(ACCOUNT_KEY);
        if (savedAccount) setAccountSession(JSON.parse(savedAccount));
      } catch {
        // Ignore corrupt storage
      } finally {
        setCartHydrated(true);
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!cartHydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore quota errors
    }
  }, [cartItems, cartHydrated]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback((item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((i) => i.id === item.id && i.variant === item.variant);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { ...item, quantity }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((id: string, variant: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((i) => !(i.id === id && i.variant === variant)));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === id && i.variant === variant ? { ...i, quantity } : i))
    );
  }, []);

  const removeItem = useCallback((id: string, variant: string) => {
    setCartItems((prev) => prev.filter((i) => !(i.id === id && i.variant === variant)));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const allPriced = cartItems.length > 0 && cartItems.every((item) => item.price !== null);
  const subtotal = allPriced
    ? cartItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0)
    : null;

  const openNotifyModal = useCallback((opts?: Partial<Omit<NotifyModalState, 'open'>>) => {
    setNotifyModal({
      open: true,
      title: opts?.title || 'GET NOTIFIED AT LAUNCH',
      subtitle:
        opts?.subtitle || 'Join the 61st Sec list to hear first when batch drops go live.',
      formType: opts?.formType || 'notify',
      productSlug: opts?.productSlug,
    });
  }, []);

  const closeNotifyModal = useCallback(() => {
    setNotifyModal((prev) => ({ ...prev, open: false }));
  }, []);

  const openCookieSettings = useCallback(() => setCookieSettingsOpen(true), []);
  const closeCookieSettings = useCallback(() => setCookieSettingsOpen(false), []);

  const saveCookieConsent = useCallback(
    (consent: Omit<CookieConsent, 'necessary' | 'savedAt'>) => {
      const full: CookieConsent = {
        necessary: true,
        analytics: consent.analytics,
        marketing: consent.marketing,
        savedAt: new Date().toISOString(),
      };
      setCookieConsent(full);
      try {
        localStorage.setItem(COOKIE_KEY, JSON.stringify(full));
      } catch {
        // Ignore storage error
      }
      setCookieSettingsOpen(false);
    },
    []
  );

  const signIn = useCallback((session: AccountSession) => {
    setAccountSession(session);
    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage error
    }
  }, []);

  const signOut = useCallback(() => {
    setAccountSession(null);
    try {
      localStorage.removeItem(ACCOUNT_KEY);
    } catch {
      // Ignore storage error
    }
  }, []);

  return (
    <SiteContext.Provider
      value={{
        cartItems,
        totalItems,
        subtotal,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        notifyModal,
        openNotifyModal,
        closeNotifyModal,
        cookieSettingsOpen,
        openCookieSettings,
        closeCookieSettings,
        cookieConsent,
        saveCookieConsent,
        accountSession,
        signIn,
        signOut,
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
