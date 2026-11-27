// ============================================================
// 61st Sec — Global Footer (§10 Exact Structure)
// ============================================================
'use client';

import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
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
    <footer className="bg-[#0A0A0A] text-white border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* 1. Social Block + 2. Sign up for emails */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <p className="font-display text-lg uppercase tracking-wider text-[#C9A227] mb-3">
                FOR A GOOD TIME, WATCH THE CLOCK:
              </p>
              <div className="flex items-center gap-3">
                {SITE_CONFIG.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    aria-label={`${SITE_CONFIG.brandName} on ${s.label}`}
                    data-social-id={s.id}
                    className="w-10 h-10 flex items-center justify-center border border-white/20 text-white hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
                  >
                    <SocialIcon id={s.id} />
                  </a>
                ))}
              </div>
            </div>

            <div className="max-w-md">
              <p className="font-display text-lg uppercase tracking-wider text-white mb-2">
                SIGN UP FOR EMAILS
              </p>
              <NotifyMeForm
                formType="notify"
                buttonLabel="SUBMIT"
                placeholder="you@email.com"
              />
            </div>
          </div>

          {/* 3. Column INFORMATION */}
          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.2em] text-[#C9A227] mb-4">
              INFORMATION
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.footerInformation.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/75 hover:text-[#C9A227] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              {SITE_CONFIG.giftCards && (
                <li>
                  <Link href="/pages/gift-cards" className="text-white/75 hover:text-[#C9A227] transition-colors">
                    Gift Card Balance
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* 4. Column COMPANY */}
          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.2em] text-[#C9A227] mb-4">
              COMPANY
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.footerCompany.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/75 hover:text-[#C9A227] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Meta */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <div className="space-y-2">
            <p>
              Contact: <span className="text-white/85 font-mono">{SITE_CONFIG.contactEmail}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>© {year} {SITE_CONFIG.brandName}</span>
              <Link href="/pages/privacy-policy" className="hover:text-[#C9A227] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/pages/terms-and-conditions" className="hover:text-[#C9A227] transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link href="/pages/legal" className="hover:text-[#C9A227] transition-colors">
                Legal
              </Link>
              <button
                type="button"
                onClick={openCookieSettings}
                className="hover:text-[#C9A227] transition-colors cursor-pointer underline underline-offset-2"
              >
                Cookie Settings
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <ZeroBadge variant="dark" />
            <p className="text-white/80 font-semibold">
              61st Sec is a non-alcoholic beer. 0.0% alcohol.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
