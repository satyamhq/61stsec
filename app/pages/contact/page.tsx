// ============================================================
// 61st Sec — Page 15: Contact (/pages/contact, §9 Social Config Reuse)
// Uses ONLY socials.instagram & socials.linkedin from SITE_CONFIG.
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
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Contact Us — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Contact 61st Sec for general questions, Batch 1 availability, wholesale inquiries, careers, or press.',
  path: '/pages/contact',
});

export default function ContactPage() {
  const socials = [SITE_CONFIG.socials.instagram, SITE_CONFIG.socials.linkedin];

  return (
    <div className="bg-[#f4f1ea] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            type: 'ContactPage',
            name: 'Contact 61st Sec',
            description: 'Contact form and email information for 61st Sec non-alcoholic beer.',
            path: '/pages/contact',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/pages/contact' },
          ]),
        ]}
      />

      <section className="ld-container ld-section space-y-10">
        <div className="space-y-4 max-w-[640px]">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">REACH OUT</p>
          <h1 className="ld-h1-page text-[#000000]">CONTACT US</h1>
          <p className="ld-lead text-[#151515]">
            Direct email: <span className="font-mono font-bold text-[#000000]">{SITE_CONFIG.contactEmail}</span>
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center h-[48px] px-[18px] border-[3px] border-[#000000] bg-[#ffffff] text-[#000000] text-[13.5px] font-black uppercase tracking-[0.06em] hover:bg-[#c9a227] transition-colors duration-150"
              >
                {s.label}: {s.handle}
              </a>
            ))}
          </div>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
