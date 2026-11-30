// ============================================================
// 61st Sec — Global Header (§15.A, §16.3, F4, §7.2 Mobile)
// Transparent over Home hero (white logo/text), solid white on scroll & all other pages.
// Logo FAR LEFT (44px desktop / 34px mobile), 6 nav items CENTRED, Account + Cart FAR RIGHT.
// Keyboard-accessible dropdown toggles & full-screen 390px mobile drawer with >=44px targets.
// ============================================================
'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS } from '@/data/products';
import { useSite } from '@/components/providers/SiteProvider';

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { totalItems, openCart, accountSession } = useSite();

  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'beverages' | 'merch' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<'beverages' | 'merch' | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const justOpenedByHover = useRef<'beverages' | 'merch' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const handleEnter = (menu: 'beverages' | 'merch') => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (activeMenu !== menu) {
      justOpenedByHover.current = menu;
      setTimeout(() => {
        if (justOpenedByHover.current === menu) {
          justOpenedByHover.current = null;
        }
      }, 350);
    }
    setActiveMenu(menu);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 130);
  };

  const isTransparent = isHome && !scrolled && !activeMenu && !mobileOpen;
  const headerPositionClass = isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0';
  const headerThemeClass = isTransparent
    ? 'bg-transparent text-[#ffffff] border-b border-transparent'
    : 'bg-[#ffffff] text-[#0a0a0a] border-b-[3px] border-[#000000]';

  const logoWebp = isTransparent
    ? '/images/logo-white-300.webp'
    : '/images/logo-black-300.webp';
  const logoFallback = isTransparent ? '/images/logo-white.png' : '/images/logo-black.png';

  return (
    <header
      className={`${headerPositionClass} z-40 w-full transition-colors duration-200 ${headerThemeClass}`}
      onMouseLeave={handleLeave}
    >
      <div className="ld-container h-[64px] min-[1025px]:h-[88px] flex items-center justify-between gap-4">
        {/* Mobile Left: Hamburger (<=1024px) */}
        <div className="flex items-center min-[1025px]:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`w-[44px] h-[44px] flex items-center justify-center border-2 transition-colors cursor-pointer ${
              isTransparent
                ? 'border-[#ffffff] text-[#ffffff] hover:bg-[#ffffff] hover:text-[#000000]'
                : 'border-[#000000] text-[#000000] hover:bg-[#c9a227]'
            }`}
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

        {/* Desktop Left / Mobile Centred: Supplied Wordmark Logo (§2 & §15.A) */}
        <div className="flex items-center justify-center min-[1025px]:justify-start shrink-0">
          <Link
            href="/"
            onClick={() => {
              setActiveMenu(null);
              setMobileOpen(false);
            }}
            aria-label="61st Sec Home"
            className="inline-flex items-center py-2 px-1 min-h-[44px]"
          >
            <picture>
              <source srcSet={logoWebp} type="image/webp" />
              <img
                src={logoFallback}
                alt="61st Sec wordmark"
                width={300}
                height={90}
                className="h-[34px] min-[1025px]:h-[44px] w-auto min-w-[110px] object-contain"
              />
            </picture>
          </Link>
        </div>

        {/* Desktop Centred Navigation (6 exact links per §15.A & §16.3, collapses <=1024px) */}
        <nav
          className="hidden min-[1025px]:flex items-center justify-center gap-6 xl:gap-8 flex-1"
          aria-label="Primary navigation"
        >
          {SITE_CONFIG.navLinks.map((item) => {
            const isProductPage = pathname.startsWith('/products/') && !pathname.startsWith('/products/merch-');
            const isMerchPdp = pathname.startsWith('/products/merch-');
            const isActive =
              pathname === item.href ||
              (item.href === '/collections/beverages' && isProductPage) ||
              (item.href === '/collections/merch-store' && isMerchPdp);
            const isDropdownOpen = item.dropdown && activeMenu === item.dropdown;

            return (
              <div
                key={item.href}
                className="relative flex items-center gap-0.5"
                onMouseEnter={() => {
                  if (item.dropdown) handleEnter(item.dropdown);
                  else setActiveMenu(null);
                }}
              >
                <Link
                  href={item.href}
                  onClick={() => setActiveMenu(null)}
                  className={`text-[14px] font-extrabold leading-none tracking-[0.06em] uppercase whitespace-nowrap py-3 transition-colors duration-150 inline-flex items-center ${
                    isActive || isDropdownOpen
                      ? isTransparent
                        ? 'text-[#c9a227]'
                        : 'text-[#72561e]'
                      : isTransparent
                        ? 'text-[#ffffff] hover:text-[#c9a227]'
                        : 'text-[#0a0a0a] hover:text-[#72561e]'
                  }`}
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} submenu`}
                    aria-expanded={Boolean(isDropdownOpen)}
                    onClick={() => {
                      if (justOpenedByHover.current === item.dropdown) {
                        justOpenedByHover.current = null;
                        return;
                      }
                      setActiveMenu((prev) =>
                        prev === item.dropdown ? null : (item.dropdown as 'beverages' | 'merch')
                      );
                    }}
                    className={`w-7 h-7 flex items-center justify-center text-[11px] leading-none cursor-pointer transition-colors ${
                      isActive || isDropdownOpen
                        ? isTransparent
                          ? 'text-[#c9a227]'
                          : 'text-[#72561e]'
                        : isTransparent
                          ? 'text-[#ffffff] hover:text-[#c9a227]'
                          : 'text-[#0a0a0a] hover:text-[#72561e]'
                    }`}
                  >
                    ▾
                  </button>
                )}
              </div>
            );
          })}
        </nav>

        {/* Far Right Icons: Account + Cart Bag (NO search icon per §15.A & §16.3) */}
        <div className="flex items-center justify-end gap-2 lg:gap-3 shrink-0">
          <Link
            href={accountSession ? '/account' : '/account/login'}
            onClick={() => {
              setActiveMenu(null);
              setMobileOpen(false);
            }}
            aria-label={accountSession ? 'Account dashboard' : 'Account sign in'}
            className={`hidden sm:inline-flex w-[44px] h-[44px] items-center justify-center transition-colors ${
              isTransparent ? 'text-[#ffffff] hover:text-[#c9a227]' : 'text-[#0a0a0a] hover:text-[#c9a227]'
            }`}
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={openCart}
            className={`relative w-[44px] h-[44px] inline-flex items-center justify-center transition-colors cursor-pointer ${
              isTransparent ? 'text-[#ffffff] hover:text-[#c9a227]' : 'text-[#0a0a0a] hover:text-[#72561e]'
            }`}
          >
            <span className="sr-only">Open cart (</span>
            <svg
              aria-hidden="true"
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7V6a3 3 0 0 1 6 0v1" />
            </svg>
            <span
              className="absolute -top-0.5 -right-0.5 min-w-[20px] h-[20px] px-1 bg-[#c9a227] text-[#000000] text-[11px] font-black leading-none flex items-center justify-center border border-[#000000]"
            >
              {totalItems}
            </span>
            <span className="sr-only"> items)</span>
          </button>
        </div>
      </div>

      {/* §15.A & §16.3: Plain White Second-Row Dropdown Bar (Centred Black Condensed Caps, NO Images) */}
      {activeMenu === 'beverages' && (
        <div
          className="hidden min-[1025px]:block w-full bg-[#ffffff] text-[#000000] border-t border-[#e5e0d3] border-b-[3px] border-b-[#000000]"
          onMouseEnter={() => handleEnter('beverages')}
        >
          <div className="ld-container py-4 flex items-center justify-center gap-8 flex-wrap">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                onClick={() => setActiveMenu(null)}
                className="font-display text-[17px] tracking-[0.06em] uppercase text-[#0a0a0a] hover:text-[#c9a227] transition-colors"
              >
                {product.name}
              </Link>
            ))}
            <Link
              href="/collections/beverages"
              onClick={() => setActiveMenu(null)}
              className="font-display text-[17px] tracking-[0.06em] uppercase text-[#72561e] underline underline-offset-4 hover:text-[#000000] transition-colors"
            >
              Shop All
            </Link>
          </div>
        </div>
      )}

      {activeMenu === 'merch' && (
        <div
          className="hidden min-[1025px]:block w-full bg-[#ffffff] text-[#000000] border-t border-[#e5e0d3] border-b-[3px] border-b-[#000000]"
          onMouseEnter={() => handleEnter('merch')}
        >
          <div className="ld-container py-4 flex items-center justify-center gap-6 flex-wrap">
            {SITE_CONFIG.merchCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={
                  cat.slug === 'all'
                    ? '/collections/merch-store'
                    : `/collections/merch-store?category=${cat.slug}`
                }
                onClick={() => setActiveMenu(null)}
                className="font-display text-[16px] tracking-[0.06em] uppercase text-[#0a0a0a] hover:text-[#c9a227] transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Full-Screen Mobile Menu (<=1024px) */}
      {mobileOpen && (
        <div
          className="min-[1025px]:hidden fixed inset-x-0 top-[64px] h-[calc(100dvh-64px)] bg-[#000000] text-[#ffffff] z-50 overflow-y-auto overscroll-contain flex flex-col justify-between p-6 pb-[max(24px,env(safe-area-inset-bottom))]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <nav className="space-y-3" aria-label="Mobile navigation">
            {SITE_CONFIG.navLinks.map((item) => {
              if (item.dropdown === 'beverages') {
                const expanded = mobileSubmenu === 'beverages';
                return (
                  <div key={item.href} className="border-b border-[#2a2a2a] pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-display text-[34px] leading-none uppercase text-[#ffffff] hover:text-[#c9a227] min-h-[44px] flex items-center flex-1"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileSubmenu(expanded ? null : 'beverages')}
                        aria-label="Toggle beverages links"
                        aria-expanded={expanded}
                        className="w-11 h-11 border border-[#ffffff] text-[#ffffff] flex items-center justify-center font-bold cursor-pointer shrink-0"
                      >
                        {expanded ? '−' : '+'}
                      </button>
                    </div>
                    {expanded && (
                      <div className="mt-2 pl-3 space-y-1">
                        {PRODUCTS.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/products/${p.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="min-h-[44px] flex items-center text-[16px] font-bold uppercase tracking-[0.06em] text-[#f4f1ea] hover:text-[#c9a227]"
                          >
                            {p.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              if (item.dropdown === 'merch') {
                const expanded = mobileSubmenu === 'merch';
                return (
                  <div key={item.href} className="border-b border-[#2a2a2a] pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-display text-[34px] leading-none uppercase text-[#ffffff] hover:text-[#c9a227] min-h-[44px] flex items-center flex-1"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileSubmenu(expanded ? null : 'merch')}
                        aria-label="Toggle merch categories"
                        aria-expanded={expanded}
                        className="w-11 h-11 border border-[#ffffff] text-[#ffffff] flex items-center justify-center font-bold cursor-pointer shrink-0"
                      >
                        {expanded ? '−' : '+'}
                      </button>
                    </div>
                    {expanded && (
                      <div className="mt-2 pl-3 grid grid-cols-2 gap-1">
                        {SITE_CONFIG.merchCategories.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={
                              cat.slug === 'all'
                                ? '/collections/merch-store'
                                : `/collections/merch-store?category=${cat.slug}`
                            }
                            onClick={() => setMobileOpen(false)}
                            className="min-h-[44px] flex items-center text-[14px] font-bold uppercase tracking-[0.05em] text-[#f4f1ea] hover:text-[#c9a227]"
                          >
                            {cat.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div key={item.href} className="border-b border-[#2a2a2a] pb-3">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[44px] flex items-center font-display text-[34px] leading-none uppercase text-[#ffffff] hover:text-[#c9a227]"
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}

            <div className="pt-1">
              <Link
                href={accountSession ? '/account' : '/account/login'}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] inline-flex items-center text-[15px] font-extrabold uppercase tracking-[0.08em] text-[#c9a227] hover:underline"
              >
                {accountSession ? 'My Account' : 'Sign In / Account'}
              </Link>
            </div>
          </nav>

          {/* Bottom Socials + Email (§4.4 & §11) */}
          <div className="pt-6 border-t border-[#2a2a2a] space-y-2">
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={SITE_CONFIG.socials.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center text-[14px] font-extrabold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#c9a227]"
              >
                Instagram {SITE_CONFIG.socials.instagram.handle}
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center text-[14px] font-extrabold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#c9a227]"
              >
                LinkedIn {SITE_CONFIG.socials.linkedin.handle}
              </a>
            </div>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="min-h-[44px] inline-flex items-center text-[14px] font-semibold text-[#c9a227]"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
