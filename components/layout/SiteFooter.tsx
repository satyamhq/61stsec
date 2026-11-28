// ============================================================
// 61st Sec — Global Footer (§1B, §1C, §3 & §9 Exact Spec)
// Footer logo 56px (logo-gold-on-black.svg).
// ONLY 2 social links: Instagram (@61stsec) & LinkedIn (61st Sec).
// Zero TikTok/YouTube/X anywhere on site.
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
        {/* §9.1–9.3 Pre-Footer Social Block + Email Signup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2a2a2a]">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12.5px] font-black uppercase leading-[1.3] tracking-[0.28em] text-[#c9a227]">
              FOR A GOOD TIME, WATCH THE CLOCK:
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

        {/* §9.4 Footer Columns */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[#2a2a2a]">
          <div className="md:col-span-5 space-y-4">
            <img
              src={IMAGES.LOGO_GOLD_BLACK.src}
              alt={IMAGES.LOGO_GOLD_BLACK.alt}
              className="h-[56px] w-auto min-w-[110px] object-contain"
            />
            <p className="text-[15.5px] text-[#f4f1ea]/80 leading-[1.55] max-w-sm">
              0.0% alcohol non-alcoholic beer brewed for the extra second you steal for yourself. Zero alcohol, 500 ml aluminium tallboy cans.
            </p>
            <div>
              <ZeroBadge />
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[15px] font-black leading-[1.3] tracking-[0.12em] uppercase text-[#c9a227] mb-4">
              INFORMATION
            </h3>
            <ul className="space-y-2">
              {SITE_CONFIG.footerInformation.map((link) => (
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

          <div className="md:col-span-4">
            <h3 className="text-[15px] font-black leading-[1.3] tracking-[0.12em] uppercase text-[#c9a227] mb-4">
              COMPANY
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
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
        </div>

        {/* §9.5 Bottom Legal Line */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13.5px] font-semibold leading-[1.45] tracking-[0.02em] text-[#f4f1ea]/80">
          <p>
            © 2026 61st Sec. 61st Sec is a non-alcoholic beer. 0.0% alcohol.
          </p>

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
            <button
              type="button"
              onClick={openCookieSettings}
              className="hover:text-[#c9a227] transition-colors duration-150 underline underline-offset-4 cursor-pointer"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
