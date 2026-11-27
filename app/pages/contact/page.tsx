// ============================================================
// 61st Sec — Page 15: Contact (/pages/contact)
// 0 images.
// ============================================================

import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = {
  title: '61st Sec: Contact — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Contact 61st Sec for general questions, wholesale, careers, or press.',
  alternates: { canonical: '/pages/contact' },
};

export default function ContactPage() {
  return (
    <div className="bg-[#0A0A0A] text-white py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3">
          <ZeroBadge variant="gold" />
          <h1 className="font-display text-5xl sm:text-7xl uppercase text-white">CONTACT US</h1>
          <p className="text-base text-white/75">
            Direct email: <span className="text-[#C9A227] font-mono">{SITE_CONFIG.contactEmail}</span>
          </p>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
