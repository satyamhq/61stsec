import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { FAQS } from '@/data/faqs';
import { buildPageMetadata, getFaqSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqAccordion } from '@/components/home/FaqAccordion';

export const metadata: Metadata = buildPageMetadata({
  title: 'FAQ | 61st Sec — Sparkling Energy',
  description:
    'Frequently asked questions about 61st Sec Sparkling Energy: 100mg caffeine, 5 calories, zero sugar, Dr. Darshan Shah co-formulation, Kosher OU, and shipping.',
  path: '/pages/faq',
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={getFaqSchema(FAQS)} />

      <section className="bg-[#000000] text-[#ffffff] py-16 lg:py-24 border-b-[3px] border-[#000000]">
        <div className="ld-container max-w-[900px] space-y-4">
          <p className="ld-kicker">QUESTIONS &amp; ANSWERS</p>
          <h1 className="ld-h1-page text-[#ffffff]">FREQUENTLY ASKED QUESTIONS</h1>
          <p className="text-[18px] text-[#f4f1ea]">
            Everything inside every 12 fl. oz. (355 ml) can of 61st Sec Sparkling Energy.
          </p>
        </div>
      </section>

      <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
        <div className="ld-container max-w-[900px] space-y-10">
          <FaqAccordion />

          <div className="border-[3px] border-[#000000] bg-[#f4f1ea] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="ld-h3">STILL HAVE A QUESTION?</h2>
              <p className="text-[15px] text-[#151515]">
                Reach our team directly at{' '}
                <a href={`mailto:${SITE_CONFIG.email}`} className="underline font-bold">
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </div>
            <Link href="/pages/summon-us" className="ld-btn ld-btn-black shrink-0">
              CONTACT US
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
