// ============================================================
// 61st Sec — Global Footer (§10 Exact Structure, Liquid Death Aesthetic)
// ============================================================
'use client';

import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS } from '@/data/products';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { TornEdge, WatchWatermark } from '@/components/brand/TornEdge';
import { useSite } from '@/components/providers/SiteProvider';

function SocialIcon({ id }: { id: 'instagram' | 'tiktok' | 'youtube' | 'x' }) {
  switch (id) {
    case 'instagram':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case 'youtube':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'x':
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      );
  }
}

export function SiteFooter() {
  const { openCookieSettings } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#050505] bg-ld-grain text-white overflow-hidden">
      <TornEdge fill="#050505" className="bg-[#CBA14F]/20" />

      {/* Decorative Background Watch Crest */}
      <WatchWatermark
        className="absolute -right-24 -bottom-24 w-[420px] h-[420px]"
        strokeColor="#CBA14F"
        opacity={0.05}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-14">
        {/* Top Row: Social Callout + Email Capture + Link Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* 1. Social Block + 2. Sign up for emails */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="font-display text-lg uppercase tracking-[0.16em] text-[#CBA14F] mb-3">
                FOR A GOOD TIME, WATCH THE CLOCK:
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {SITE_CONFIG.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    aria-label={`${SITE_CONFIG.brandName} on ${s.label}`}
                    data-social-id={s.id}
                    className="w-11 h-11 flex items-center justify-center border-2 border-white/25 bg-[#0D0D0D] text-white hover:border-[#CBA14F] hover:bg-[#CBA14F] hover:text-[#050505] transition-colors"
                  >
                    <SocialIcon id={s.id} />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3 max-w-md">
              <p className="font-display text-2xl uppercase tracking-wider text-white">
                SIGN UP FOR EMAILS
              </p>
              <NotifyMeForm
                formType="notify"
                buttonLabel="SUBMIT"
                placeholder="you@email.com"
              />
              <p className="text-[11px] text-white/50 leading-relaxed">
                By submitting your email, you agree to the{' '}
                <Link href="/pages/terms-and-conditions" className="underline hover:text-[#CBA14F]">
                  Terms &amp; Conditions
                </Link>{' '}
                and{' '}
                <Link href="/pages/privacy-policy" className="underline hover:text-[#CBA14F]">
                  Privacy Policy
                </Link>
                , and agree to get shouted at the second Batch 1 drops. Zero alcohol. Zero spam.
              </p>
            </div>
          </div>

          {/* 3. Column INFORMATION */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm uppercase tracking-[0.22em] text-[#CBA14F] mb-4 border-b border-[#CBA14F]/30 pb-2">
              INFORMATION
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.footerInformation.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-[#CBA14F] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              {SITE_CONFIG.giftCards && (
                <li>
                  <Link href="/pages/gift-cards" className="text-white/80 hover:text-[#CBA14F] transition-colors">
                    Gift Card Balance
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* 4. Column COMPANY */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm uppercase tracking-[0.22em] text-[#CBA14F] mb-4 border-b border-[#CBA14F]/30 pb-2">
              COMPANY
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {SITE_CONFIG.footerCompany.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-[#CBA14F] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. Column THE 3 DRINKS */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm uppercase tracking-[0.22em] text-[#CBA14F] mb-4 border-b border-[#CBA14F]/30 pb-2">
              0.0% DRINKS
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link href={`/products/${p.slug}`} className="text-white/80 hover:text-[#CBA14F] transition-colors">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Meta Compliance Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-xs text-white/60">
          <div className="space-y-2">
            <p>
              Contact: <span className="text-[#CBA14F] font-mono">{SITE_CONFIG.contactEmail}</span> · Launch Region:{' '}
              <span className="font-mono text-white/80">{SITE_CONFIG.country}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <span className="font-semibold text-white/80">© {year} {SITE_CONFIG.brandName}</span>
              <Link href="/pages/privacy-policy" className="hover:text-[#CBA14F] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/pages/terms-and-conditions" className="hover:text-[#CBA14F] transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link href="/pages/legal" className="hover:text-[#CBA14F] transition-colors">
                Legal
              </Link>
              <button
                type="button"
                onClick={openCookieSettings}
                className="hover:text-[#CBA14F] transition-colors cursor-pointer underline underline-offset-2"
              >
                Cookie Settings / Your Privacy Choices
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <ZeroBadge variant="gold" />
            <p className="text-white/85 font-semibold">
              61st Sec is a non-alcoholic beer. 0.0% alcohol. 100% yours.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
