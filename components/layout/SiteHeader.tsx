// ============================================================
// 61st Sec — Liquid Death Style Global Header + Mega Menu
// Centred logo | Left nav + Mega-menus | Right: Account + Cart (0)
// No search bar (per reference structure).
// ============================================================
'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { IMAGES } from '@/data/images';
import { PRODUCTS } from '@/data/products';
import { useSite } from '@/components/providers/SiteProvider';
import { ZeroBadge, OutOfStockBadge } from '@/components/brand/ZeroBadge';

const ABOUT_SUBLINKS = [
  { label: 'About & Manifesto', href: '/pages/manifesto', tag: 'Our Story' },
  { label: 'Kill Plastic', href: '/pages/kill-plastic', tag: 'Aluminium Cans' },
  { label: 'Sell 61st Sec', href: '/pages/sell-61st-sec', tag: 'Wholesale' },
  { label: 'FAQ', href: '/pages/faq', tag: 'Straight Answers' },
  { label: 'Careers', href: '/pages/careers', tag: 'Team' },
  { label: 'Contact Us', href: '/pages/contact', tag: 'Reach Out' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'drinks' | 'about' | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const { openCart } = useSite();

  const handleEnter = (menu: 'drinks' | 'about') => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setActiveMenu(menu);
  };

  const handleLeave = () => {
    closeTimeout.current = setTimeout(() => setActiveMenu(null), 160);
  };

  return (
    <header
      className="sticky top-0 z-40 w-full bg-[#050505]/95 backdrop-blur-md border-b-2 border-[#CBA14F]/35"
      onMouseLeave={handleLeave}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 sm:h-22 flex items-center justify-between gap-4">
        {/* Mobile Hamburger */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="p-2 border border-white/25 text-white hover:border-[#CBA14F] hover:text-[#CBA14F] cursor-pointer"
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

        {/* Desktop Left Nav with Mega Menu Triggers */}
        <nav className="hidden lg:flex items-center gap-5 flex-1" aria-label="Main navigation">
          {SITE_CONFIG.navLinks.map((item) => {
            const active = pathname === item.href || (item.href === '/collections/beverages' && pathname.startsWith('/products/'));
            const isDrinks = item.href === '/collections/beverages';
            const isAbout = item.href === '/pages/manifesto';

            if (isDrinks || isAbout) {
              const menuKey = isDrinks ? 'drinks' : 'about';
              return (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={() => handleEnter(menuKey)}
                >
                  <Link
                    href={item.href}
                    onClick={() => setActiveMenu(null)}
                    className={`font-display text-sm font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-colors py-2 flex items-center gap-1 ${
                      active || activeMenu === menuKey ? 'text-[#CBA14F]' : 'text-white hover:text-[#CBA14F]'
                    }`}
                  >
                    {item.label}
                    <span className="text-[10px] opacity-70" aria-hidden="true">▾</span>
                  </Link>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setActiveMenu(null)}
                className={`font-display text-sm font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-colors py-2 ${
                  active ? 'text-[#CBA14F]' : 'text-white hover:text-[#CBA14F]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Centred Gothic Wordmark Logo */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <Link
            href="/"
            onClick={() => {
              setActiveMenu(null);
              setMobileOpen(false);
            }}
            className="flex items-center gap-2 group"
            aria-label="61st Sec Home"
          >
            <img
              src={IMAGES.IMG_01.src}
              alt={IMAGES.IMG_01.alt}
              className="h-11 sm:h-14 w-auto object-contain transition-transform duration-150 group-hover:scale-105"
            />
          </Link>
        </div>

        {/* Right: 0.0% Seal + Account + Cart (always 0) */}
        <div className="flex items-center justify-end gap-2.5 sm:gap-3.5 lg:flex-1">
          <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#CBA14F]/45 text-[#CBA14F] font-display text-[11px] tracking-[0.18em]">
            0.0% ALCOHOL
          </span>

          <Link
            href="/account/login"
            aria-label="Account login"
            className="p-2 border border-white/20 text-white hover:border-[#CBA14F] hover:text-[#CBA14F] transition-colors"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open cart drawer (0 items)"
            className="relative flex items-center gap-2 px-3 py-2 border-2 border-[#CBA14F] bg-[#0B0B0B] text-white hover:bg-[#CBA14F] hover:text-[#050505] transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <path d="M3 6h18M16 10a4 4 0 01-8 0" />
            </svg>
            <span className="font-display text-xs font-bold tabular-nums tracking-wider" data-testid="cart-count">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu: DRINKS (Exactly 3 Cans) */}
      {activeMenu === 'drinks' && (
        <div
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#070707] border-b-2 border-[#CBA14F] shadow-2xl z-50 bg-ld-grain"
          onMouseEnter={() => handleEnter('drinks')}
        >
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/15">
              <div className="flex items-center gap-3">
                <span className="font-display text-xl text-white tracking-wider">
                  0.0% ALCOHOL NON-ALCOHOLIC BEER
                </span>
                <ZeroBadge variant="dark" />
              </div>
              <Link
                href="/collections/beverages"
                onClick={() => setActiveMenu(null)}
                className="font-display text-xs tracking-[0.2em] text-[#CBA14F] hover:text-white underline underline-offset-4"
              >
                VIEW ALL 3 DRINKS →
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {PRODUCTS.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  onClick={() => setActiveMenu(null)}
                  className="group flex items-center gap-5 p-4 border-2 border-white/15 bg-[#0E0E0E] hover:border-[#CBA14F] transition-colors"
                >
                  <div className="w-20 h-28 bg-black border border-white/10 shrink-0 overflow-hidden p-1.5">
                    <img
                      src={p.gallery[0].src}
                      alt={p.gallery[0].alt}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <OutOfStockBadge className="!text-[10px] !px-2 !py-0.5" />
                    <h3 className="font-display text-2xl text-white group-hover:text-[#CBA14F] transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-xs text-white/65 line-clamp-2">{p.style}</p>
                    <p className="font-display text-[11px] tracking-[0.16em] text-[#CBA14F]">
                      NOTIFY ME →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Mega-Menu: ABOUT / EXPLORE */}
      {activeMenu === 'about' && (
        <div
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#070707] border-b-2 border-[#CBA14F] shadow-2xl z-50 bg-ld-grain"
          onMouseEnter={() => handleEnter('about')}
        >
          <div className="max-w-7xl mx-auto px-6 py-7 grid grid-cols-4 gap-5">
            <div className="col-span-1 border-r border-white/15 pr-5 space-y-2">
              <p className="font-display text-xs tracking-[0.2em] text-[#CBA14F]">61ST SEC</p>
              <p className="font-gothic text-3xl text-white leading-none">
                Steal the Extra Second.
              </p>
              <p className="text-xs text-white/65">
                0.0% alcohol brewed for any clock, any room, Batch 1 launching in {SITE_CONFIG.country}.
              </p>
            </div>
            <div className="col-span-3 grid grid-cols-3 gap-4">
              {ABOUT_SUBLINKS.map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  onClick={() => setActiveMenu(null)}
                  className="p-4 border border-white/15 bg-[#0F0F0F] hover:border-[#CBA14F] group transition-colors"
                >
                  <p className="text-[10px] font-display tracking-[0.2em] text-[#CBA14F]">
                    {sub.tag}
                  </p>
                  <p className="font-display text-lg text-white group-hover:text-[#CBA14F] mt-1">
                    {sub.label} →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Full-Screen Metal Poster Drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden absolute left-0 right-0 top-full h-[calc(100dvh-4.5rem)] z-50 bg-[#050505] bg-ld-grain overflow-y-auto px-6 py-6 flex flex-col justify-between border-t border-white/15"
          aria-label="Mobile navigation"
        >
          <div className="space-y-6">
            <div className="space-y-2">
              {SITE_CONFIG.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2 border-b border-white/10 font-display text-3xl uppercase tracking-wider ${
                    pathname === item.href ? 'text-[#CBA14F]' : 'text-white hover:text-[#CBA14F]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/account/login"
                onClick={() => setMobileOpen(false)}
                className="block py-2 border-b border-white/10 font-display text-2xl uppercase tracking-wider text-white/80 hover:text-[#CBA14F]"
              >
                Account
              </Link>
            </div>

            {/* Mobile Quick 3 Drinks Strip */}
            <div className="space-y-2">
              <p className="font-display text-xs tracking-[0.2em] text-[#CBA14F]">
                THE 3 DRINKS · OUT OF STOCK
              </p>
              <div className="grid grid-cols-3 gap-2">
                {PRODUCTS.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="p-2 border border-white/15 bg-[#0F0F0F] text-center space-y-1"
                  >
                    <img
                      src={p.gallery[0].src}
                      alt={p.gallery[0].alt}
                      className="h-16 w-auto mx-auto object-contain"
                    />
                    <p className="font-display text-xs text-white truncate">{p.shortName}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/15 flex items-center justify-between">
            <ZeroBadge variant="dark" />
            <span className="text-xs text-white/55 font-display tracking-widest">
              61ST SEC · 0.0%
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
