// ============================================================
// 61st Sec — Global White Footer (§15.F, §16.3, F4, §7.8 Mobile)
// WHITE bg, BLACK text, BLACK wordmark (WebP + explicit width/height).
// Mobile links & buttons enforce >=44px tap targets + safe-area padding.
// ============================================================
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { useSite } from '@/components/providers/SiteProvider';

export function SiteFooter() {
  const { openCookieSettings } = useSite();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false); // Starts UNCHECKED (§15.F)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus('error');
      setFeedback('Please enter your email address.');
      return;
    }
    if (!consent) {
      setStatus('error');
      setFeedback('Please check the consent box to sign up for emails.');
      return;
    }
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'newsletter', email, consent }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setFeedback(data.error || 'Unable to submit right now.');
        return;
      }
      setStatus('success');
      setFeedback(data.message);
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  const marqueeItems = [
    {
      label: 'INSTAGRAM @61STSEC',
      href: SITE_CONFIG.socials.instagram.href,
      external: true,
    },
    {
      label: 'LINKEDIN 61STSEC',
      href: SITE_CONFIG.socials.linkedin.href,
      external: true,
    },
    {
      label: 'DRINK@61STSEC.COM',
      href: `mailto:${SITE_CONFIG.email}`,
      external: false,
    },
  ];

  return (
    <footer className="bg-[#ffffff] text-[#0a0a0a] border-t-[3px] border-[#000000]">
      {/* Pre-header (§15.B.6 & §15.F) */}
      <div className="border-b border-[#e5e0d3] py-6">
        <div className="ld-container">
          <p className="font-display text-[28px] sm:text-[38px] leading-none uppercase tracking-[0.02em] text-[#000000]">
            BUT WAIT THERE&apos;S MORE...
          </p>
        </div>
      </div>

      {/* Social Marquee Block (§15.F & §16.3) */}
      <div className="border-b-[3px] border-[#000000] py-8 overflow-hidden">
        <div className="ld-container mb-4">
          <p className="text-[12.5px] font-black uppercase tracking-[0.24em] text-[#72561e]">
            FOR A GOOD TIME CALL:
          </p>
        </div>

        <div className="overflow-hidden w-full">
          <div className="animate-marquee items-center gap-10">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
              (item, idx) => (
                <a
                  key={`${item.label}-${idx}`}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="font-display text-[36px] sm:text-[52px] leading-none uppercase tracking-[0.02em] text-[#000000] hover:text-[#c9a227] transition-colors whitespace-nowrap px-4 min-h-[44px] inline-flex items-center"
                >
                  {item.label} <span className="text-[#c9a227] ml-6">✦</span>
                </a>
              )
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid: Newsletter + Wordmark + INFORMATION & COMPANY Columns */}
      <div className="ld-container py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-[#e5e0d3]">
        {/* Left: Black Wordmark + Newsletter Sign-Up */}
        <div className="lg:col-span-6 space-y-6">
          <Link href="/" aria-label="61st Sec Home" className="inline-flex items-center min-h-[44px] py-1">
            <picture>
              <source srcSet="/images/logo-black-300.webp" type="image/webp" />
              <img
                src="/images/logo-black.png"
                alt="61st Sec black wordmark"
                width={300}
                height={88}
                loading="lazy"
                className="h-[56px] w-auto min-w-[110px] object-contain"
              />
            </picture>
          </Link>

          <div className="max-w-[520px] space-y-4">
            <h3 className="font-display text-[32px] leading-none uppercase text-[#000000]">
              SIGN UP FOR EMAILS
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="ld-input flex-1"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="ld-btn ld-btn-black h-[52px] shrink-0"
                >
                  {status === 'submitting' ? 'SENDING...' : 'SUBMIT'}
                </button>
              </div>

              <label className="flex items-start gap-3 min-h-[44px] py-1 text-[13.5px] leading-[1.45] text-[#151515] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-5 h-5 accent-[#000000] shrink-0 cursor-pointer"
                />
                <span>
                  I agree to receive marketing emails from 61st Sec and accept the{' '}
                  <Link href="/policies/terms-of-service" className="underline hover:text-[#72561e]">
                    Terms &amp; Conditions
                  </Link>{' '}
                  and{' '}
                  <Link href="/policies/privacy-policy" className="underline hover:text-[#72561e]">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {feedback && (
                <p
                  role="status"
                  className={`text-[14px] font-semibold ${
                    status === 'error' ? 'text-[#b00020]' : 'text-[#1d7a2f]'
                  }`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Right: Two Columns — INFORMATION & COMPANY (§15.F & >=44px mobile tap rows) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h4 className="font-display text-[20px] uppercase tracking-[0.04em] text-[#000000] mb-3">
              INFORMATION
            </h4>
            <ul className="space-y-1 lg:space-y-2.5">
              {SITE_CONFIG.footerInformation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="min-h-[44px] lg:min-h-0 flex items-center text-[15px] font-medium text-[#151515] hover:text-[#c9a227] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[20px] uppercase tracking-[0.04em] text-[#000000] mb-3">
              COMPANY
            </h4>
            <ul className="space-y-1 lg:space-y-2.5">
              {SITE_CONFIG.footerCompany.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="min-h-[44px] lg:min-h-0 flex items-center text-[15px] font-medium text-[#151515] hover:text-[#c9a227] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal, Cookie & Caffeine Notice Row (§3.5, §15.F, §7.8) */}
      <div className="ld-container py-8 pb-[max(32px,env(safe-area-inset-bottom))] space-y-4 text-[13px] leading-[1.5] text-[#6b6b6b]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[#0a0a0a] font-semibold">
            <button
              type="button"
              onClick={openCookieSettings}
              className="min-h-[44px] inline-flex items-center underline underline-offset-4 hover:text-[#c9a227] cursor-pointer"
            >
              Cookie Settings
            </button>
            <button
              type="button"
              onClick={openCookieSettings}
              className="min-h-[44px] inline-flex items-center underline underline-offset-4 hover:text-[#c9a227] cursor-pointer"
            >
              Your Privacy Choices
            </button>
            <Link
              href="/pages/accessibility"
              className="min-h-[44px] inline-flex items-center underline underline-offset-4 hover:text-[#c9a227]"
            >
              Accessibility ({SITE_CONFIG.email})
            </Link>
          </div>

          <p className="font-semibold text-[#0a0a0a]">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} ·{' '}
            <a href={SITE_CONFIG.siteUrl} className="hover:text-[#c9a227]">
              61stsec.com
            </a>
          </p>
        </div>

        <p className="text-[12.5px] text-[#6b6b6b]">
          {SITE_CONFIG.caffeineNote} {SITE_CONFIG.kosherNote}. {SITE_CONFIG.varianceNote}.
        </p>
      </div>
    </footer>
  );
}
