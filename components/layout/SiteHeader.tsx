// ============================================================
// 61st Sec — Global Header
// Centred logo | Left nav (6 links) | Right: Account + Cart (0)
// ============================================================
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { IMAGES } from '@/data/images';
import { useSite } from '@/components/providers/SiteProvider';

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { openCart } = useSite();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Mobile Hamburger */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="p-2 text-white hover:text-[#C9A227] cursor-pointer"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Left Nav */}
        <nav className="hidden lg:flex items-center gap-5 flex-1" aria-label="Main navigation">
          {SITE_CONFIG.navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                  active ? 'text-[#C9A227]' : 'text-white/85 hover:text-[#C9A227]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Centred Logo */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <Link href="/" className="flex items-center gap-2 group" aria-label="61st Sec Home">
            <img
              src={IMAGES.IMG_01.src}
              alt={IMAGES.IMG_01.alt}
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Right: Account + Cart (always 0) */}
        <div className="flex items-center justify-end gap-3 sm:gap-4 lg:flex-1">
          <Link
            href="/account/login"
            aria-label="Account login"
            className="p-2 text-white/85 hover:text-[#C9A227] transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
            </svg>
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open cart drawer (0 items)"
            className="relative flex items-center gap-1.5 px-2.5 py-1.5 border border-white/20 text-white hover:border-[#C9A227] hover:text-[#C9A227] transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <path d="M3 6h18M16 10a4 4 0 01-8 0" />
            </svg>
            <span className="text-xs font-bold tabular-nums" data-testid="cart-count">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden border-t border-white/15 bg-[#0A0A0A] px-6 py-5 space-y-3"
          aria-label="Mobile navigation"
        >
          {SITE_CONFIG.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 font-display text-xl uppercase tracking-wider ${
                pathname === item.href ? 'text-[#C9A227]' : 'text-white hover:text-[#C9A227]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/account/login"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-display text-xl uppercase tracking-wider text-white/80 hover:text-[#C9A227]"
          >
            Account
          </Link>
        </nav>
      )}
    </header>
  );
}
