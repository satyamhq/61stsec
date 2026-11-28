// ============================================================
// 61st Sec — PDP Spec Accordions (Black-bordered editorial accordions)
// ============================================================
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';

export function PdpPurchaseOptionsStub() {
  return (
    <div className="space-y-2.5 opacity-75 select-none" aria-disabled="true">
      <p className="text-[12.5px] font-black uppercase tracking-[0.18em] text-[#151515]">
        PURCHASE OPTION (UNLOCKS AT BATCH 1)
      </p>
      <div className="border-[3px] border-[#000000] bg-[#f4f1ea] p-3.5 flex items-center justify-between gap-3 cursor-not-allowed">
        <div>
          <p className="text-[14px] font-black uppercase text-[#0a0a0a]">SUBSCRIBE &amp; STEAL THE 61ST</p>
          <p className="text-[13px] text-[#6b6b6b]">Auto-delivery disabled while Out of Stock</p>
        </div>
        <span className="px-2 py-1 bg-[#8e1f1f] text-[#ffffff] text-[11px] font-black uppercase tracking-[0.09em]">
          OUT OF STOCK
        </span>
      </div>
    </div>
  );
}

export function PdpAccordions({
  description,
  tastingNotes,
}: {
  description: string;
  tastingNotes: string[];
}) {
  const [openId, setOpenId] = useState<string | null>('about');

  const sections = [
    {
      id: 'about',
      title: 'ABOUT THIS BREW & TASTING NOTES',
      content: (
        <div className="space-y-3 text-[16px] text-[#151515] leading-[1.55]">
          <p>{description}</p>
          <ul className="space-y-1.5 text-[14px] list-disc list-inside">
            {tastingNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'nutrition',
      title: 'NUTRITION FACTS & INGREDIENTS',
      content: (
        <div className="space-y-2 text-[15px] text-[#151515]">
          <p>
            Alcohol By Volume: <strong>0.0% ALCOHOL</strong> (Non-Alcoholic Beer).
          </p>
          <p>
            Format: <strong>{SITE_CONFIG.canSize}</strong> infinitely recyclable aluminium tallboy can.
          </p>
          <p className="font-mono text-[13.5px] text-[#8a6d35] font-bold">
            [[NUTRITION / INGREDIENTS DETAILS]] — full panel drops with Batch 1.
          </p>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'SHIPPING & RETURNS',
      content: (
        <div className="space-y-2 text-[15px] text-[#151515]">
          <p>
            Launching in <strong>{SITE_CONFIG.country}</strong> first (all prices in <strong>{SITE_CONFIG.currency}</strong>).
          </p>
          <p>
            All 3 drinks are currently Out of Stock. Join Notify Me above to hear when Batch 1 ships, or view our{' '}
            <Link href="/pages/shipping-returns" className="underline font-bold hover:text-[#c9a227]">
              Shipping &amp; Returns policy
            </Link>
            .
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="border-[3px] border-[#000000] divide-y-[3px] divide-[#000000] bg-[#ffffff]">
      {sections.map((sec) => {
        const isOpen = openId === sec.id;
        return (
          <div key={sec.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : sec.id)}
              aria-expanded={isOpen}
              className="w-full px-[20px] py-[18px] flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#f4f1ea] transition-colors duration-150"
            >
              <span className="text-[16.5px] font-black uppercase text-[#0a0a0a]">
                {sec.title}
              </span>
              <span className="text-[20px] font-black text-[#0a0a0a]" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && <div className="px-[20px] pb-[20px]">{sec.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
