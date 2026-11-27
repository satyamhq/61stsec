// ============================================================
// 61st Sec — Page 13: FAQ (/pages/faq)
// 0 images. Liquid Death Style Grouped FAQ + Anchor Pills.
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
    <div className="bg-[#050505] bg-ld-grain text-white py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="space-y-4 border-b border-white/15 pb-8">
          <ZeroBadge variant="gold" />
          <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-white/75 font-slab">
            Straight answers about 0.0% alcohol non-alcoholic beer, Batch 1 stock, and stocking 61st Sec.
          </p>

          {/* Jump Pills */}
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

        {/* Bottom CTAs */}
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
