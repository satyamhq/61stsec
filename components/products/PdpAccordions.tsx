// ============================================================
// 61st Sec — Liquid Death Style Collapsible PDP Spec Accordions
// + Disabled Subscribe/One-Time Display Card (Out of Stock)
// ============================================================
'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';

interface PdpAccordionSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

export function PdpPurchaseOptionsStub() {
  return (
    <div className="space-y-2.5 opacity-60 select-none" aria-disabled="true">
      <p className="font-display text-xs uppercase tracking-[0.18em] text-white/70">
        PURCHASE OPTION (UNLOCKS AT BATCH 1)
      </p>
      <div className="border-2 border-white/15 bg-[#0C0C0C] p-3.5 flex items-center justify-between gap-3 cursor-not-allowed">
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 rounded-full border-2 border-white/40 inline-block shrink-0" />
          <div>
            <p className="font-display text-sm text-white">SUBSCRIBE &amp; STEAL THE 61ST</p>
            <p className="text-[11px] text-white/60">Auto-delivery disabled while Out of Stock</p>
          </div>
        </div>
        <span className="px-2 py-0.5 border border-[#8E1F1F] text-[10px] font-display text-[#FF7A7A]">
          OUT OF STOCK
        </span>
      </div>

      <div className="border-2 border-white/25 bg-[#121212] p-3.5 flex items-center justify-between gap-3 cursor-not-allowed">
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 rounded-full border-2 border-[#CBA14F] flex items-center justify-center shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#CBA14F]" />
          </span>
          <div>
            <p className="font-display text-sm text-white">ONE-TIME BATCH DROP</p>
            <p className="text-[11px] text-white/60">Single pack · {SITE_CONFIG.canSize} aluminium tallboys</p>
          </div>
        </div>
        <span className="font-display text-xs text-white/50">0 IN STOCK</span>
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

  const sections: PdpAccordionSection[] = [
    {
      id: 'about',
      title: 'ABOUT THIS BREW & TASTING NOTES',
      content: (
        <div className="space-y-3">
          <p className="text-sm sm:text-base text-white/80 leading-relaxed font-slab">
            {description}
          </p>
          <ul className="space-y-1.5 text-xs text-white/70 list-disc list-inside">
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
        <div className="space-y-2 text-xs sm:text-sm text-white/75">
          <p>
            Alcohol By Volume: <strong className="text-[#CBA14F]">0.0% ALCOHOL</strong> (Non-Alcoholic Beer).
          </p>
          <p>
            Format: <strong>{SITE_CONFIG.canSize}</strong> infinitely recyclable aluminium tallboy can.
          </p>
          <p className="font-mono text-xs text-[#CBA14F] pt-1">
            [[NUTRITION / INGREDIENTS DETAILS]] — full panel drops with Batch 1.
          </p>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'SHIPPING & BATCH 1 ACCESS',
      content: (
        <div className="space-y-2 text-xs sm:text-sm text-white/75">
          <p>
            Launching in <strong className="text-white">{SITE_CONFIG.country}</strong> first ({SITE_CONFIG.currency}).
          </p>
          <p>
            All drinks are currently Out of Stock. Join the Notify Me list above to get emailed the exact second Batch 1 ships.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="pt-4 border-t-2 border-white/20 divide-y-2 divide-white/15 border-b-2 border-b-white/20">
      {sections.map((sec) => {
        const isOpen = openId === sec.id;
        return (
          <div key={sec.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : sec.id)}
              aria-expanded={isOpen}
              className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <span className="font-display text-base sm:text-lg tracking-wider text-white group-hover:text-[#CBA14F] transition-colors">
                {sec.title}
              </span>
              <span className="font-display text-lg text-[#CBA14F]" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && <div className="pb-5">{sec.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
