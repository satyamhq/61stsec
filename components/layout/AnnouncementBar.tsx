// ============================================================
// 61st Sec — Rotating Announcement Bar
// ============================================================
'use client';

import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SITE_CONFIG.announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#C9A227] text-[#0A0A0A] py-2 px-4 text-center border-b border-black/20">
      <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em]">
        {SITE_CONFIG.announcements[index]}
      </p>
    </div>
  );
}
