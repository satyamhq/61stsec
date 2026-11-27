// ============================================================
// 61st Sec — Page 13: FAQ (/pages/faq)
// 0 images.
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { FAQ_GROUPS } from '@/data/faqs';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = {
  title: '61st Sec: FAQ — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Frequently asked questions about 61st Sec 0.0% alcohol non-alcoholic beer, orders, shipping, and wholesale.',
  alternates: { canonical: '/pages/faq' },
};

export default function FaqPage() {
  return (
    <div className="bg-[#0A0A0A] text-white py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="space-y-3">
          <ZeroBadge variant="gold" />
          <h1 className="font-display text-5xl sm:text-7xl uppercase text-white">
            FREQUENTLY ASKED QUESTIONS
          </h1>
          <p className="text-base text-white/75">
            Straight answers about 0.0% alcohol non-alcoholic beer, Batch 1 stock, and stocking 61st Sec.
          </p>
        </div>

        <div className="space-y-12">
          {FAQ_GROUPS.map((group) => (
            <section key={group.id} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#C9A227]">
                {group.title}
              </h2>
              <FaqAccordion items={group.items} variant="dark" />
            </section>
          ))}
        </div>

        {/* Bottom CTAs */}
        <div className="pt-8 border-t border-white/15 flex flex-wrap gap-4">
          <Link
            href="/collections/beverages"
            className="px-6 py-3 bg-[#C9A227] text-[#0A0A0A] font-display text-base uppercase tracking-wider hover:bg-white transition-colors"
          >
            DRINKS
          </Link>
          <Link
            href="/pages/where-to-buy"
            className="px-6 py-3 border border-white/25 text-white font-display text-base uppercase tracking-wider hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
          >
            WHERE TO BUY
          </Link>
          <Link
            href="/pages/sell-61st-sec"
            className="px-6 py-3 border border-white/25 text-white font-display text-base uppercase tracking-wider hover:border-[#C9A227] hover:text-[#C9A227] transition-colors"
          >
            SELL 61ST SEC
          </Link>
        </div>
      </div>
    </div>
  );
}
