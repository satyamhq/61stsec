// ============================================================
// 61st Sec — Timewaster Interactive Video Library Component
// ============================================================
'use client';

import { useState } from 'react';
import { VIDEOS, type VideoEntry } from '@/data/videos';
import { WatchCounter } from '@/components/brand/WatchCounter';

export function TimewasterGrid() {
  const [activeVideo, setActiveVideo] = useState<VideoEntry | null>(null);

  return (
    <div className="space-y-10">
      {activeVideo && (
        <div className="p-6 sm:p-10 bg-[#0A0A0A] border-2 border-[#CBA14F] shadow-[8px_8px_0_rgba(203,161,79,0.25)] space-y-5 text-center">
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <span className="font-display text-xs tracking-[0.2em] text-[#CBA14F]">
              NOW QUEUED · {activeVideo.duration}
            </span>
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              className="px-3 py-1 border border-white/25 text-xs font-display text-white hover:border-[#CBA14F] hover:text-[#CBA14F] cursor-pointer"
            >
              CLOSE PREVIEW ✕
            </button>
          </div>
          <div className="py-6 space-y-5">
            <WatchCounter size="md" loop interactive={false} />
            <h2 className="font-gothic text-4xl sm:text-5xl text-white">
              {activeVideo.title}
            </h2>
            <p className="text-sm text-white/70 max-w-lg mx-auto font-slab">
              Full film upload drops alongside Batch 1. Zero alcohol, 100% worth the extra second.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {VIDEOS.map((vid, idx) => (
          <a
            key={vid.id}
            href={vid.href}
            onClick={(e) => {
              if (vid.href === '#') {
                e.preventDefault();
                setActiveVideo(vid);
              }
            }}
            className="group block border-2 border-white/20 bg-[#0C0C0C] overflow-hidden hover:border-[#CBA14F] hover:-translate-y-1 transition-all hover:shadow-[6px_6px_0_rgba(203,161,79,0.28)]"
          >
            <div className="relative aspect-video bg-black overflow-hidden border-b border-white/15">
              <img
                src={vid.thumbnail}
                alt={vid.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-[#CBA14F] text-black flex items-center justify-center border-2 border-white opacity-90 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="6,4 20,12 6,20" />
                  </svg>
                </span>
              </div>
              <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/90 border border-[#CBA14F]/50 text-[11px] font-mono text-[#CBA14F]">
                {vid.duration}
              </span>
            </div>
            <div className="p-5 space-y-1">
              <span className="font-display text-[11px] tracking-[0.2em] text-[#CBA14F]">
                REEL 0{idx + 1}
              </span>
              <h2 className="font-display text-xl uppercase text-white group-hover:text-[#CBA14F] transition-colors">
                {vid.title}
              </h2>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
