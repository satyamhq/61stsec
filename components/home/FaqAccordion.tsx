// ============================================================
// 61st Sec — FAQ Accordion (§6 Exact Spec)
// Item border 3px black, summary padding 18px 20px,
// 16.5px / 900 uppercase, +/- indicator, <=200ms open transition.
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
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`border-[3px] transition-colors duration-150 ${
              isLight
                ? 'border-[#000000] bg-[#ffffff] text-[#0a0a0a]'
                : 'border-[#c9a227] bg-[#0a0a0a] text-[#ffffff]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full px-[20px] py-[18px] flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-[16.5px] font-black uppercase leading-[1.2] tracking-[0.02em]">
                {item.question}
              </span>
              <span
                className={`text-[20px] font-black shrink-0 ${
                  isLight ? 'text-[#000000]' : 'text-[#c9a227]'
                }`}
                aria-hidden="true"
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>

            <div
              className={`grid transition-all duration-200 ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className={`px-[20px] pb-[20px] pt-1 text-[16px] leading-[1.55] border-t-2 ${
                    isLight
                      ? 'text-[#151515] border-[#e5e0d3]'
                      : 'text-[#f4f1ea]/85 border-[#2a2a2a]'
                  }`}
                >
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
