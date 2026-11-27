// ============================================================
// 61st Sec — Page 15: Contact (/pages/contact)
// 0 images. ContactPage Schema.org + BreadcrumbList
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
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Contact Us — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Contact 61st Sec for general questions, Batch 1 availability, wholesale inquiries, careers, or press.',
  path: '/pages/contact',
});

export default function ContactPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white py-12 sm:py-18 px-4 sm:px-6">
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

      <div className="max-w-3xl mx-auto space-y-8">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">CONTACT</span>
        </nav>

        <div className="space-y-4 border-b border-white/15 pb-6">
          <ZeroBadge variant="gold" />
          <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">Contact Us</h1>
          <p className="text-base text-white/80 font-slab">
            Direct email: <span className="text-[#CBA14F] font-mono">{SITE_CONFIG.contactEmail}</span>
          </p>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
