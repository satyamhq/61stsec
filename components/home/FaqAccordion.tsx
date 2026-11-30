'use client';

import { useState } from 'react';
import { FAQS } from '@/data/faqs';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);

  return (
    <div className="border-b-[3px] border-[#000000]">
      {FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="border-t-[3px] border-[#000000]">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="font-display text-[22px] sm:text-[26px] uppercase text-[#000000]">
                {faq.question}
              </span>
              <span className="font-display text-[26px] leading-none shrink-0">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <p className="pb-5 text-[16.5px] leading-[1.6] text-[#151515]">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
