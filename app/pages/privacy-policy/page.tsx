// ============================================================
// 61st Sec — Page 16b: Privacy Policy (/pages/privacy-policy) — 0 images
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Privacy Policy — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Plain-language Privacy Policy and data handling details for 61st Sec.',
  path: '/pages/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white py-12 sm:py-18 px-4 sm:px-6">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'Privacy Policy — 61st Sec',
            description: 'Privacy Policy for 61st Sec waitlists and inquiries.',
            path: '/pages/privacy-policy',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/pages/privacy-policy' },
          ]),
        ]}
      />

      <div className="max-w-3xl mx-auto space-y-6 border-2 border-white/15 bg-[#0A0A0A] p-8 sm:p-10">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">PRIVACY POLICY</span>
        </nav>

        <ZeroBadge variant="gold" />
        <h1 className="font-gothic text-5xl sm:text-7xl text-white">Privacy Policy</h1>
        <div className="space-y-4 text-sm sm:text-base text-white/80 leading-relaxed font-slab">
          <p>
            This Privacy Policy explains how {SITE_CONFIG.legalName} (&ldquo;{SITE_CONFIG.brandName}&rdquo;) handles the information you share on this website.
          </p>
          <h2 className="font-display text-2xl uppercase text-[#CBA14F] pt-2">1. WHAT WE COLLECT</h2>
          <p>
            When you submit a Notify Me, Club waitlist, Merch waitlist, Wholesale, or Contact form, we collect the email address and any details you voluntarily enter (such as name, business name, city, or phone number).
          </p>
          <h2 className="font-display text-2xl uppercase text-[#CBA14F] pt-2">2. HOW WE USE IT</h2>
          <p>
            We use your email solely to notify you when Batch 1 of 61st Sec 0.0% alcohol non-alcoholic beer drops, or to reply to your wholesale or general inquiry. We never sell your personal data.
          </p>
          <h2 className="font-display text-2xl uppercase text-[#CBA14F] pt-2">3. COOKIES &amp; STORAGE</h2>
          <p>
            We store your cookie consent preference in browser storage and track whether you dismissed the session popup. You can update your preference anytime via Cookie Settings in the footer.
          </p>
          <h2 className="font-display text-2xl uppercase text-[#CBA14F] pt-2">4. CONTACT</h2>
          <p>
            To request deletion or ask privacy questions, email {SITE_CONFIG.contactEmail} or write to {SITE_CONFIG.legalAddress}.
          </p>
        </div>
      </div>
    </div>
  );
}
