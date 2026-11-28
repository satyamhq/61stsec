// ============================================================
// 61st Sec — Page 13: FAQ (/pages/faq)
// Group heading (19px/900 uppercase) + Accordion max-w-[820px]
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { FAQ_GROUPS } from '@/data/faqs';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
  getWebPageSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: FAQ — Non-Alcoholic Beer, 0.0% Alcohol',
  description:
    'Frequently asked questions about 61st Sec 0.0% alcohol non-alcoholic beer, Batch 1 stock, can sizing, shipping, The 61st Club, and wholesale.',
  path: '/pages/faq',
});

export default function FaqPage() {
  const allQuestions = FAQ_GROUPS.flatMap((g) => g.items);

  return (
    <div className="bg-[#f4f1ea] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            name: '61st Sec Frequently Asked Questions',
            description: 'Answers regarding 0.0% alcohol content, Batch 1 availability, and wholesale.',
            path: '/pages/faq',
          }),
          getFaqSchema(allQuestions),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/pages/faq' },
          ]),
        ]}
      />

      <div className="ld-container ld-section space-y-12">
        <div className="max-w-[820px] space-y-4">
          <ZeroBadge />
          <p className="ld-kicker text-[#8a6d35]">FREQUENTLY ASKED</p>
          <h1 className="ld-h1-page text-[#000000]">FREQUENTLY ASKED QUESTIONS</h1>
          <p className="ld-lead text-[#151515]">
            Straight answers about 0.0% alcohol non-alcoholic beer, Batch 1 stock, and stocking 61st Sec.
          </p>
        </div>

        <div className="max-w-[820px] space-y-10">
          {FAQ_GROUPS.map((group) => (
            <section key={group.id} id={group.id} className="space-y-4">
              <h2 className="text-[19px] font-black uppercase tracking-[0.04em] text-[#000000]">
                {group.title}
              </h2>
              <FaqAccordion items={group.items} variant="light" />
            </section>
          ))}
        </div>

        <div className="max-w-[820px] pt-6 border-t-[3px] border-[#000000] flex flex-wrap gap-4">
          <Link href="/collections/beverages" className="btn-primary">
            DRINKS →
          </Link>
          <Link href="/pages/where-to-buy" className="btn-gold">
            WHERE TO BUY
          </Link>
          <Link
            href="/pages/sell-61st-sec"
            className="inline-flex items-center justify-center h-[56px] px-[30px] border-[3px] border-[#000000] bg-[#ffffff] text-[#000000] text-[14px] font-black uppercase tracking-[0.08em] hover:bg-[#000000] hover:text-[#ffffff] transition-colors duration-150"
          >
            SELL 61ST SEC
          </Link>
        </div>
      </div>
    </div>
  );
}
