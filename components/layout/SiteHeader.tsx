// ============================================================
// 61st Sec — Global Header (§15.A & §16.3)
// Transparent over Home hero (white logo/text), solid white on scroll & all other pages.
// Logo FAR LEFT (44px desktop / 34px mobile), 6 nav items CENTRED, Account + Cart FAR RIGHT.
// No announcement bar, no search icon. Plain white second-row dropdown bars (no images).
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

  const logoSrc = isTransparent ? '/images/logo-white.png' : '/images/logo-black.png';

  return (
    <header
      className={`${headerPositionClass} z-40 w-full transition-colors duration-200 ${headerThemeClass}`}
      onMouseLeave={handleLeave}
    >
      <div className="ld-container h-[64px] lg:h-[88px] flex items-center justify-between gap-4">
        {/* Mobile Left: Hamburger (<=1024px) */}
        <div className="flex items-center lg:hidden">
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
        <div className="flex items-center justify-center lg:justify-start shrink-0">
          <Link
            href="/"
            onClick={() => {
              setActiveMenu(null);
              setMobileOpen(false);
            }}
            aria-label="61st Sec Home"
            className="inline-flex items-center py-2 px-1"
          >
            <img
              src={logoSrc}
              alt="61st Sec wordmark"
              className="h-[34px] lg:h-[44px] w-auto min-w-[110px] object-contain"
            />
          </Link>
        </div>

        {/* Desktop Centred Navigation (6 exact links per §15.A & §16.3) */}
        <nav
          className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 flex-1"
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
                className="relative flex items-center"
                onMouseEnter={() => {
                  if (item.dropdown) handleEnter(item.dropdown);
                  else setActiveMenu(null);
                }}
              >
                <Link
                  href={item.href}
                  onClick={() => setActiveMenu(null)}
                  className={`text-[14px] font-extrabold leading-none tracking-[0.06em] uppercase whitespace-nowrap py-3 transition-colors duration-150 inline-flex items-center gap-1 ${
                    isActive || isDropdownOpen
                      ? 'text-[#c9a227]'
                      : isTransparent
                        ? 'text-[#ffffff] hover:text-[#c9a227]'
                        : 'text-[#0a0a0a] hover:text-[#c9a227]'
                  }`}
                >
                  {item.label}
                  {item.dropdown && (
                    <span className="text-[10px]" aria-hidden="true">
                      ▾
                    </span>
                  )}
                </Link>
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
            aria-label={`Open cart (${totalItems} items)`}
            className={`relative w-[44px] h-[44px] inline-flex items-center justify-center transition-colors cursor-pointer ${
              isTransparent ? 'text-[#ffffff] hover:text-[#c9a227]' : 'text-[#0a0a0a] hover:text-[#c9a227]'
            }`}
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7V6a3 3 0 0 1 6 0v1" />
            </svg>
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 min-w-[20px] h-[20px] px-1 bg-[#c9a227] text-[#000000] text-[11px] font-black leading-none flex items-center justify-center border border-[#000000]"
            >
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* §15.A & §16.3: Plain White Second-Row Dropdown Bar (Centred Black Condensed Caps, NO Images) */}
      {activeMenu === 'beverages' && (
        <div
          className="hidden lg:block w-full bg-[#ffffff] text-[#000000] border-t border-[#e5e0d3] border-b-[3px] border-b-[#000000]"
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
              className="font-display text-[17px] tracking-[0.06em] uppercase text-[#8a6d35] underline underline-offset-4 hover:text-[#000000] transition-colors"
            >
              Shop All
            </Link>
          </div>
        </div>
      )}

      {activeMenu === 'merch' && (
        <div
          className="hidden lg:block w-full bg-[#ffffff] text-[#000000] border-t border-[#e5e0d3] border-b-[3px] border-b-[#000000]"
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
          className="lg:hidden fixed inset-x-0 top-[64px] bottom-0 bg-[#000000] text-[#ffffff] z-50 overflow-y-auto flex flex-col justify-between p-6"
          role="dialog"
          aria-label="Mobile menu"
        >
          <nav className="space-y-4" aria-label="Mobile navigation">
            {SITE_CONFIG.navLinks.map((item) => {
              if (item.dropdown === 'beverages') {
                const expanded = mobileSubmenu === 'beverages';
                return (
                  <div key={item.href} className="border-b border-[#2a2a2a] pb-3">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-display text-[36px] leading-none uppercase text-[#ffffff] hover:text-[#c9a227]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileSubmenu(expanded ? null : 'beverages')}
                        aria-label="Toggle beverages links"
                        className="w-10 h-10 border border-[#ffffff] text-[#ffffff] flex items-center justify-center font-bold cursor-pointer"
                      >
                        {expanded ? '−' : '+'}
                      </button>
                    </div>
                    {expanded && (
                      <div className="mt-3 pl-3 space-y-2">
                        {PRODUCTS.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/products/${p.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="block text-[16px] font-bold uppercase tracking-[0.06em] text-[#f4f1ea] hover:text-[#c9a227]"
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
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-display text-[36px] leading-none uppercase text-[#ffffff] hover:text-[#c9a227]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileSubmenu(expanded ? null : 'merch')}
                        aria-label="Toggle merch categories"
                        className="w-10 h-10 border border-[#ffffff] text-[#ffffff] flex items-center justify-center font-bold cursor-pointer"
                      >
                        {expanded ? '−' : '+'}
                      </button>
                    </div>
                    {expanded && (
                      <div className="mt-3 pl-3 grid grid-cols-2 gap-2">
                        {SITE_CONFIG.merchCategories.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={
                              cat.slug === 'all'
                                ? '/collections/merch-store'
                                : `/collections/merch-store?category=${cat.slug}`
                            }
                            onClick={() => setMobileOpen(false)}
                            className="block text-[14px] font-bold uppercase tracking-[0.05em] text-[#f4f1ea] hover:text-[#c9a227]"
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
                    className="block font-display text-[36px] leading-none uppercase text-[#ffffff] hover:text-[#c9a227]"
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}

            <div className="pt-2">
              <Link
                href={accountSession ? '/account' : '/account/login'}
                onClick={() => setMobileOpen(false)}
                className="inline-block text-[15px] font-extrabold uppercase tracking-[0.08em] text-[#c9a227] hover:underline"
              >
                {accountSession ? 'My Account' : 'Sign In / Account'}
              </Link>
            </div>
          </nav>

          {/* Bottom Socials + Email (§4.4 & §11) */}
          <div className="pt-8 border-t border-[#2a2a2a] space-y-3">
            <div className="flex items-center gap-6">
              <a
                href={SITE_CONFIG.socials.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-extrabold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#c9a227]"
              >
                Instagram {SITE_CONFIG.socials.instagram.handle}
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-extrabold uppercase tracking-[0.08em] text-[#ffffff] hover:text-[#c9a227]"
              >
                LinkedIn {SITE_CONFIG.socials.linkedin.handle}
              </a>
            </div>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="block text-[14px] font-semibold text-[#c9a227]"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
