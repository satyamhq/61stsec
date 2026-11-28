// ============================================================
// 61st Sec — Global Footer (§1B, §12, §14.2, §14.5 Exact Spec)
// Footer logo 56px (wordmark-only logo-gold-on-black.svg).
// Social block: Instagram (@61stsec) & LinkedIn (61st Sec) only.
// Columns: SHOP / COMPANY / LEGAL (incl. Cookie Preferences)
// Legal bar: © 2026 61st Sec + All prices in INR. + Back to top
// ============================================================
'use client';

import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { IMAGES } from '@/data/images';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { useSite } from '@/components/providers/SiteProvider';

function SocialChipIcon({ id }: { id: 'instagram' | 'linkedin' }) {
  if (id === 'instagram') {
    return (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <rect x="2" y="2" width="20" height="20" />
      <path d="M8 11v5M8 8v.01M12 16v-5M12 13a3 3 0 0 1 6 0v3" />
    </svg>
  );
}

export function SiteFooter() {
  const { openCookieSettings } = useSite();
  const socialList = [SITE_CONFIG.socials.instagram, SITE_CONFIG.socials.linkedin];

  return (
    <footer className="bg-[#000000] text-[#ffffff] border-t-[3px] border-[#c9a227]">
      <div className="ld-container pt-[64px] pb-[30px]">
        {/* Pre-Footer Social Strip + Email Signup (§12 & §14.2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2a2a2a]">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12.5px] font-black uppercase leading-[1.3] tracking-[0.28em] text-[#c9a227]">
              FOLLOW THE 61ST SECOND:
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {socialList.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} — ${social.handle}`}
                  className="inline-flex items-center gap-2.5 h-[48px] px-[18px] border-[3px] border-[#c9a227] bg-[#000000] text-[#c9a227] hover:bg-[#c9a227] hover:text-[#000000] transition-colors duration-150 text-[14px] font-extrabold uppercase tracking-[0.06em]"
                >
                  <SocialChipIcon id={social.id} />
                  <span>{social.handle}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <h2 className="font-display text-[32px] font-black uppercase leading-none text-[#ffffff]">
              SIGN UP FOR EMAILS
            </h2>
            <NotifyMeForm
              formType="notify"
              buttonLabel="SUBMIT"
              placeholder="you@email.com"
              className="max-w-[520px]"
            />
          </div>
        </div>

        {/* Footer Columns: Brand + SHOP / COMPANY / LEGAL (§14.5) */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[#2a2a2a]">
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <img
              src={IMAGES.LOGO_GOLD_BLACK.src}
              alt={IMAGES.LOGO_GOLD_BLACK.alt}
              className="h-[56px] w-auto min-w-[110px] object-contain"
            />
            <p className="text-[15.5px] text-[#f4f1ea]/80 leading-[1.55] max-w-sm">
              0.0% alcohol non-alcoholic beer brewed for the extra second you steal for yourself. Zero alcohol, {SITE_CONFIG.canSize} aluminium tallboy cans.
            </p>
            <div>
              <ZeroBadge />
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[15px] font-black leading-[1.3] tracking-[0.12em] uppercase text-[#c9a227] mb-4">
              SHOP
            </h3>
            <ul className="space-y-2">
              {SITE_CONFIG.footerShop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15.5px] font-normal leading-[1.5] text-[#f4f1ea] hover:text-[#c9a227] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[15px] font-black leading-[1.3] tracking-[0.12em] uppercase text-[#c9a227] mb-4">
              COMPANY
            </h3>
            <ul className="space-y-2">
              {SITE_CONFIG.footerCompany.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15.5px] font-normal leading-[1.5] text-[#f4f1ea] hover:text-[#c9a227] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[15px] font-black leading-[1.3] tracking-[0.12em] uppercase text-[#c9a227] mb-4">
              LEGAL
            </h3>
            <ul className="space-y-2">
              {SITE_CONFIG.footerLegal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15.5px] font-normal leading-[1.5] text-[#f4f1ea] hover:text-[#c9a227] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="text-[15.5px] font-normal leading-[1.5] text-[#f4f1ea] hover:text-[#c9a227] transition-colors duration-150 text-left cursor-pointer"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Line (§14.5) */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13.5px] font-semibold leading-[1.45] tracking-[0.02em] text-[#f4f1ea]/80">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>© 2026 61st Sec. 61st Sec is a non-alcoholic beer. 0.0% alcohol.</p>
            <span className="text-[#c9a227]">All prices in {SITE_CONFIG.currency}.</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/pages/privacy-policy" className="hover:text-[#c9a227] transition-colors duration-150">
              Privacy Policy
            </Link>
            <Link href="/pages/terms-and-conditions" className="hover:text-[#c9a227] transition-colors duration-150">
              Terms &amp; Conditions
            </Link>
            <Link href="/pages/legal" className="hover:text-[#c9a227] transition-colors duration-150">
              Legal
            </Link>
            <a
              href="#top"
              className="text-[#c9a227] hover:text-[#ffffff] transition-colors duration-150 underline underline-offset-4 uppercase tracking-[0.06em]"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
