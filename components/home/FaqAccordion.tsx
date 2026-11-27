// ============================================================
// 61st Sec — FAQ Accordion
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
    <div className="divide-y divide-current/15 border-y border-current/15">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span
                className={`font-display text-lg sm:text-xl uppercase tracking-wide ${
                  isLight ? 'text-[#111111]' : 'text-white'
                }`}
              >
                {item.question}
              </span>
              <span
                className={`text-xl font-bold shrink-0 ${
                  isLight ? 'text-[#111111]' : 'text-[#C9A227]'
                }`}
                aria-hidden="true"
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <div
                className={`pb-5 text-sm sm:text-base leading-relaxed ${
                  isLight ? 'text-[#111111]/80' : 'text-white/75'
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
