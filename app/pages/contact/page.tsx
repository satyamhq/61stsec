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
    <div className="bg-[#050505] bg-ld-grain text-white py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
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
