// ============================================================
// 61st Sec — Page 13: FAQ (/pages/faq)
// 0 images. Complete FAQPage Schema.org JSON-LD for Google + AI AEO.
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
    <div className="bg-[#050505] bg-ld-grain text-white py-14 sm:py-20 px-4 sm:px-6">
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

      <div className="max-w-5xl mx-auto space-y-12">
        <nav aria-label="Breadcrumb" className="font-display text-xs tracking-[0.18em] text-white/55 flex items-center gap-2">
          <Link href="/" className="hover:text-[#CBA14F]">HOME</Link>
          <span>/</span>
          <span className="text-[#CBA14F]">FAQ</span>
        </nav>

        <div className="space-y-4 border-b border-white/15 pb-8">
          <ZeroBadge variant="gold" />
          <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-white/75 font-slab">
            Straight answers about 0.0% alcohol non-alcoholic beer, Batch 1 stock, and stocking 61st Sec.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {FAQ_GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="px-3.5 py-1.5 border border-white/25 bg-[#0E0E0E] font-display text-xs tracking-[0.18em] text-[#CBA14F] hover:bg-[#CBA14F] hover:text-black transition-colors"
              >
                {group.title}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-14">
          {FAQ_GROUPS.map((group) => (
            <section key={group.id} id={group.id} className="space-y-4 scroll-mt-24">
              <h2 className="font-gothic text-4xl sm:text-5xl text-[#CBA14F]">
                {group.title}
              </h2>
              <FaqAccordion items={group.items} variant="dark" />
            </section>
          ))}
        </div>

        <div className="pt-8 border-t border-white/15 flex flex-wrap gap-4">
          <Link href="/collections/beverages" className="btn-ld-gold px-7 py-3.5 text-sm">
            DRINKS →
          </Link>
          <Link href="/pages/where-to-buy" className="btn-ld-outline px-7 py-3.5 text-sm">
            WHERE TO BUY
          </Link>
          <Link href="/pages/sell-61st-sec" className="btn-ld-outline px-7 py-3.5 text-sm">
            SELL 61ST SEC
          </Link>
        </div>
      </div>
    </div>
  );
}
