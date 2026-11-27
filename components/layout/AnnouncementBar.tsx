// ============================================================
// 61st Sec — Liquid Death Style Rotating Announcement Bar
// ============================================================
'use client';

import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const total = SITE_CONFIG.announcements.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [total]);

  return (
    <div className="w-full bg-[#CBA14F] text-[#050505] py-2 px-4 border-b-2 border-[#050505] select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + total) % total)}
          aria-label="Previous announcement"
          className="text-xs font-black px-1.5 py-0.5 hover:bg-black hover:text-[#CBA14F] transition-colors cursor-pointer"
        >
          ‹
        </button>

        <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-center truncate">
          {SITE_CONFIG.announcements[index]}
        </p>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % total)}
          aria-label="Next announcement"
          className="text-xs font-black px-1.5 py-0.5 hover:bg-black hover:text-[#CBA14F] transition-colors cursor-pointer"
        >
          ›
        </button>
      </div>
    </div>
  );
}
