// ============================================================
// 61st Sec — Global Header (§1C & §5 Exact Spec)
// Sticky top, Light (#ffffff) bg, 3px black bottom border.
// Height 88px desktop / 64px mobile. Collapses at <= 1024px.
// Drinks & Merch open full-width white dropdown panels on hover.
// Centre: logo-black-on-light.svg (44px desktop / 34px mobile).
// Right: Account + Cart (0). NO search icon or page.
// ============================================================
'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { IMAGES } from '@/data/images';
import { PRODUCTS } from '@/data/products';
import { useSite } from '@/components/providers/SiteProvider';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'drinks' | 'merch' | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const { openCart } = useSite();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleEnter = (menu: 'drinks' | 'merch') => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setActiveMenu(menu);
  };

  const handleLeave = () => {
    closeTimeout.current = setTimeout(() => setActiveMenu(null), 120);
  };

  return (
    <header
      className="sticky top-0 z-40 w-full bg-[#ffffff] text-[#0a0a0a] border-b-[3px] border-[#000000]"
      onMouseLeave={handleLeave}
    >
      <div className="ld-container h-[64px] lg:h-[88px] flex items-center justify-between gap-4">
        {/* Mobile Hamburger (<=1024px) */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="w-[44px] h-[44px] flex items-center justify-center border-[3px] border-[#000000] bg-[#ffffff] text-[#000000] hover:bg-[#c9a227] transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Left Nav (6 items, >1024px) */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 flex-1" aria-label="Main navigation">
          {SITE_CONFIG.navLinks.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === '/collections/beverages' && pathname.startsWith('/products/'));
            const isDrinks = item.href === '/collections/beverages';
            const isMerch = item.href === '/collections/merch-store';

            if (isDrinks || isMerch) {
              const menuKey = isDrinks ? 'drinks' : 'merch';
              return (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={() => handleEnter(menuKey)}
                >
                  <Link
                    href={item.href}
                    onClick={() => setActiveMenu(null)}
                    aria-expanded={activeMenu === menuKey}
                    className={`text-[14px] font-extrabold leading-none tracking-[0.06em] uppercase whitespace-nowrap py-3 transition-colors duration-150 flex items-center gap-1 ${
                      active || activeMenu === menuKey
                        ? 'text-[#8a6d35] underline decoration-[3px] underline-offset-4'
                        : 'text-[#0a0a0a] hover:text-[#c9a227]'
                    }`}
                  >
                    {item.label}
                    <span className="text-[10px]" aria-hidden="true">▾</span>
                  </Link>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setActiveMenu(null)}
                className={`text-[14px] font-extrabold leading-none tracking-[0.06em] uppercase whitespace-nowrap py-3 transition-colors duration-150 ${
                  active
                    ? 'text-[#8a6d35] underline decoration-[3px] underline-offset-4'
                    : 'text-[#0a0a0a] hover:text-[#c9a227]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Centred Logo (44px desktop / 34px mobile, min width 110px) */}
        <div className="flex-shrink-0 flex items-center justify-center px-2">
          <Link
            href="/"
            onClick={() => {
              setActiveMenu(null);
              setMobileOpen(false);
            }}
            aria-label="61st Sec Home"
            className="block"
          >
            <img
              src={IMAGES.LOGO_BLACK_LIGHT.src}
              alt={IMAGES.LOGO_BLACK_LIGHT.alt}
              className="h-[34px] lg:h-[44px] w-auto min-w-[110px] object-contain"
            />
          </Link>
        </div>

        {/* Right: Account Icon + Cart (0) */}
        <div className="flex items-center justify-end gap-3 lg:flex-1">
          <Link
            href="/account/login"
            aria-label="Account login"
            className="hidden sm:flex w-[44px] h-[44px] items-center justify-center border-[3px] border-[#000000] bg-[#ffffff] text-[#000000] hover:bg-[#c9a227] transition-colors duration-150"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open cart drawer (0 items)"
            className="h-[44px] px-3 sm:px-4 flex items-center gap-2 border-[3px] border-[#000000] bg-[#000000] text-[#ffffff] hover:bg-[#c9a227] hover:text-[#000000] transition-colors duration-150 cursor-pointer"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 2L3 6v14h18V6l-3-4z" />
              <path d="M3 6h18M16 10a4 4 0 01-8 0" />
            </svg>
            <span className="text-[13px] font-black uppercase tracking-[0.06em] whitespace-nowrap">
              Cart (<span data-testid="cart-count">0</span>)
            </span>
          </button>
        </div>
      </div>

      {/* Drinks Hover Dropdown Panel (White bg, 3px black bottom border, 28px padding, <=150ms) */}
      {activeMenu === 'drinks' && (
        <div
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#ffffff] text-[#0a0a0a] border-b-[3px] border-[#000000] p-[28px] z-50 ld-hard-shadow transition-opacity duration-150"
          onMouseEnter={() => handleEnter('drinks')}
        >
          <div className="ld-container !px-0 grid grid-cols-4 gap-6 items-stretch">
            {PRODUCTS.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                onClick={() => setActiveMenu(null)}
                className="group flex items-center gap-4 p-4 border-[3px] border-[#000000] bg-[#f4f1ea] hover:bg-[#c9a227] transition-colors duration-150"
              >
                <img
                  src={p.gallery[0].src}
                  alt={p.gallery[0].alt}
                  className="w-16 h-24 object-contain bg-[#000000] p-1 border-2 border-[#000000] shrink-0"
                />
                <div className="space-y-1.5">
                  <ZeroBadge className="!text-[10px]" />
                  <p className="text-[16px] font-extrabold leading-tight uppercase text-[#0a0a0a]">
                    {p.name}
                  </p>
                  <p className="text-[12px] font-semibold text-[#151515] group-hover:text-[#000000]">
                    Out of Stock · Notify Me
                  </p>
                </div>
              </Link>
            ))}

            <Link
              href="/collections/beverages"
              onClick={() => setActiveMenu(null)}
              className="flex flex-col justify-between p-5 border-[3px] border-[#000000] bg-[#000000] text-[#ffffff] hover:bg-[#c9a227] hover:text-[#000000] transition-colors duration-150"
            >
              <span className="text-[12px] font-black tracking-[0.2em] uppercase text-[#c9a227] group-hover:text-[#000000]">
                0.0% ALCOHOL
              </span>
              <span className="text-[16px] font-extrabold uppercase tracking-[0.06em]">
                Shop All 3 Drinks →
              </span>
            </Link>
          </div>
        </div>
      )}

      {/* Merch Hover Dropdown Panel: One "Coming soon" link (§5) */}
      {activeMenu === 'merch' && (
        <div
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#ffffff] text-[#0a0a0a] border-b-[3px] border-[#000000] p-[28px] z-50 ld-hard-shadow transition-opacity duration-150"
          onMouseEnter={() => handleEnter('merch')}
        >
          <div className="ld-container !px-0 flex items-center justify-between gap-6">
            <div>
              <p className="text-[12px] font-black tracking-[0.24em] uppercase text-[#8a6d35] mb-1">
                61ST SEC MERCH STORE
              </p>
              <Link
                href="/collections/merch-store"
                onClick={() => setActiveMenu(null)}
                className="text-[16px] font-extrabold uppercase tracking-[0.06em] text-[#0a0a0a] hover:text-[#c9a227] underline decoration-[3px] underline-offset-4 transition-colors duration-150"
              >
                Coming soon →
              </Link>
            </div>
            <Link
              href="/collections/merch-store"
              onClick={() => setActiveMenu(null)}
              className="btn-primary"
            >
              Notify Me When Merch Drops
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer (<=1024px) */}
      {mobileOpen && (
        <nav
          className="lg:hidden absolute left-0 right-0 top-full h-[calc(100dvh-64px)] z-50 bg-[#ffffff] text-[#0a0a0a] border-t-[3px] border-[#000000] overflow-y-auto px-[20px] py-6 flex flex-col justify-between"
          aria-label="Mobile navigation"
        >
          <div className="space-y-3">
            {SITE_CONFIG.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-3 border-b-2 border-[#e5e0d3] text-[22px] font-black uppercase tracking-[0.04em] ${
                  pathname === item.href ? 'text-[#8a6d35]' : 'text-[#0a0a0a] hover:text-[#c9a227]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/account/login"
              onClick={() => setMobileOpen(false)}
              className="block py-3 border-b-2 border-[#e5e0d3] text-[20px] font-extrabold uppercase tracking-[0.04em] text-[#151515]"
            >
              Account
            </Link>
          </div>

          <div className="pt-6 border-t-[3px] border-[#000000] flex items-center justify-between">
            <ZeroBadge />
            <span className="text-[12px] font-extrabold uppercase tracking-[0.12em]">
              0.0% Beer · Out of Stock
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
