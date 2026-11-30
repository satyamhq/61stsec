import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us | 61st Sec — Sparkling Energy',
  description:
    'Contact 61st Sec Sparkling Energy via our form, drink@61stsec.com, Instagram @61stsec, or LinkedIn.',
  path: '/pages/summon-us',
});

export default function SummonUsPage() {
  return (
    <>
      <section className="bg-[#000000] text-[#ffffff] py-16 lg:py-24 border-b-[3px] border-[#000000]">
        <div className="ld-container max-w-[900px] space-y-4">
          <p className="ld-kicker">GET IN TOUCH</p>
          <h1 className="ld-h1-page text-[#ffffff]">CONTACT US</h1>
          <p className="text-[18px] text-[#f4f1ea]">
            Questions, press, retail, or feedback — send us a note below or email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline text-[#c9a227]">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
        <div className="ld-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 border-[3px] border-[#000000] p-8 ld-hard-shadow">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="border-[3px] border-[#000000] bg-[#f4f1ea] p-6 space-y-3">
              <p className="ld-kicker">DIRECT EMAIL</p>
              <h2 className="ld-h3">{SITE_CONFIG.email}</h2>
              <p className="text-[15px] text-[#151515]">
                Customer inquiries, retail questions, and accessibility support.
              </p>
            </div>

            <div className="border-[3px] border-[#000000] bg-[#ffffff] p-6 space-y-3">
              <p className="ld-kicker">FOR A GOOD TIME CALL</p>
              <ul className="space-y-2.5 text-[16px] font-bold">
                <li>
                  <a
                    href={SITE_CONFIG.socials.instagram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#c9a227]"
                  >
                    Instagram — {SITE_CONFIG.socials.instagram.handle}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.socials.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#c9a227]"
                  >
                    LinkedIn — {SITE_CONFIG.socials.linkedin.handle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
