// ============================================================
// 61st Sec — Liquid Death Style FAQ Accordion
// ============================================================
'use client';

import { useState } from 'react';
import type { FaqItem } from '@/data/faqs';

export function FaqAccordion({
  items,
  variant = 'light',
}: {
  items: FaqItem[];
  variant?: 'dark' | 'light';
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const isLight = variant === 'light';

  return (
    <div
      className={`divide-y-2 border-y-2 ${
        isLight
          ? 'divide-[#111111]/20 border-[#111111]'
          : 'divide-white/15 border-white/25'
      }`}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <span
                className={`font-display text-lg sm:text-2xl uppercase tracking-wide transition-colors ${
                  isLight
                    ? 'text-[#111111] group-hover:text-[#8E1F1F]'
                    : 'text-white group-hover:text-[#CBA14F]'
                }`}
              >
                {item.question}
              </span>
              <span
                className={`w-8 h-8 flex items-center justify-center border-2 text-lg font-bold shrink-0 transition-colors ${
                  isLight
                    ? isOpen
                      ? 'bg-[#111111] text-[#CBA14F] border-[#111111]'
                      : 'border-[#111111]/40 text-[#111111] group-hover:bg-[#111111] group-hover:text-[#CBA14F]'
                    : isOpen
                    ? 'bg-[#CBA14F] text-[#050505] border-[#CBA14F]'
                    : 'border-white/30 text-[#CBA14F] group-hover:border-[#CBA14F]'
                }`}
                aria-hidden="true"
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <div
                className={`pb-6 pr-10 text-sm sm:text-base leading-relaxed font-slab ${
                  isLight ? 'text-[#111111]/85' : 'text-white/80'
                }`}
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
