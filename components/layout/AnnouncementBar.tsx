// ============================================================
// 61st Sec — Rotating Announcement Bar (§5 Exact Spec)
// Height 40px, black bg, gold text, 3 rotating messages crossfading every 4s.
// ============================================================
'use client';

import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const total = SITE_CONFIG.announcements.length;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % total);
        setFading(false);
      }, 150);
    }, 4000);
    return () => clearInterval(timer);
  }, [total]);

  return (
    <div className="w-full h-[40px] bg-[#000000] text-[#c9a227] flex items-center justify-center px-4 border-b border-[#2a2a2a] select-none">
      <p
        className={`text-[12.5px] font-extrabold uppercase leading-[1.3] tracking-[0.14em] text-center truncate transition-opacity duration-150 ${
          fading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {SITE_CONFIG.announcements[index]}
      </p>
    </div>
  );
}
