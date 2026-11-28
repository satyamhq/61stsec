// ============================================================
// 61st Sec — Page 16b: Privacy Policy (/pages/privacy-policy) — 0 images
// ============================================================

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
    <div className="bg-[#ffffff] text-[#0a0a0a]">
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

      <div className="ld-container ld-section">
        <div className="max-w-[780px] space-y-6 bg-[#f4f1ea] border-[3px] border-[#000000] p-8 sm:p-10">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">DATA PRIVACY</p>
          <h1 className="ld-h1-page text-[#000000]">PRIVACY POLICY</h1>
          <div className="space-y-5 text-[16px] text-[#151515] leading-[1.55]">
            <p>
              This Privacy Policy explains how {SITE_CONFIG.legalName} (&ldquo;{SITE_CONFIG.brandName}&rdquo;) handles the information you share on this website.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">1. WHAT WE COLLECT</h2>
            <p>
              When you submit a Notify Me, Club waitlist, Merch waitlist, Wholesale, or Contact form, we collect the email address and any details you voluntarily enter (such as name, business name, city, or phone number).
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">2. HOW WE USE IT</h2>
            <p>
              We use your email solely to notify you when Batch 1 of 61st Sec 0.0% alcohol non-alcoholic beer drops, or to reply to your wholesale or general inquiry. We never sell your personal data.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">3. COOKIES &amp; STORAGE</h2>
            <p>
              We store your cookie consent preference in browser storage and track whether you dismissed the session popup. You can update your preference anytime via Cookie Settings in the footer.
            </p>
            <h2 className="ld-h3 text-[#000000] pt-2">4. CONTACT</h2>
            <p>
              To request deletion or ask privacy questions, email {SITE_CONFIG.contactEmail} or write to {SITE_CONFIG.legalAddress}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
