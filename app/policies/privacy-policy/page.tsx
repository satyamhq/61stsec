import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy | 61st Sec — Sparkling Energy',
  description: 'Privacy Policy for 61st Sec (https://61stsec.com).',
  path: '/policies/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
      <div className="ld-container max-w-[820px] space-y-6">
        <p className="ld-kicker">LEGAL</p>
        <h1 className="ld-h1-page">PRIVACY POLICY</h1>
        <p className="text-[14px] text-[#6b6b6b]">Effective Date: 30 November 2026</p>

        <div className="space-y-5 text-[16.5px] leading-[1.6] text-[#151515] border-t-[3px] border-[#000000] pt-6">
          <p>
            61st Sec (&ldquo;61st Sec&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) operates{' '}
            <strong>https://61stsec.com</strong>. This Privacy Policy explains what information you provide when joining waitlists, newsletters, wholesale inquiries, or contacting us.
          </p>
          <h2 className="ld-h3 pt-2">1. INFORMATION YOU PROVIDE</h2>
          <p>
            When you submit an email waitlist, Country Club signup, contact message, or wholesale inquiry, we collect the contact details you voluntarily enter (such as email address, name, optional phone number, or business details).
          </p>
          <h2 className="ld-h3 pt-2">2. HOW WE USE INFORMATION</h2>
          <p>
            We use submitted details to send product launch notifications, reply to direct inquiries, and manage Country Club or wholesale requests. We do not sell your personal information.
          </p>
          <h2 className="ld-h3 pt-2">3. COOKIES &amp; LOCAL STORAGE</h2>
          <p>
            Essential browser storage keeps cart items and your cookie preference choices working smoothly. You can adjust optional preferences anytime via &ldquo;Cookie Settings&rdquo; in the footer.
          </p>
          <h2 className="ld-h3 pt-2">4. CONTACT</h2>
          <p>
            To request updates or deletion of your contact information, email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline font-bold">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
