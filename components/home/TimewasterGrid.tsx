// ============================================================
// 61st Sec — Timewaster Video Grid (§6 Video Card Exact Spec)
// 3px black border, thumbnail 16:9, gold round play button 54px centred,
// title bar black bg / white text, 14px padding.
// ============================================================
'use client';

import { useState } from 'react';
import { VIDEOS, type VideoEntry } from '@/data/videos';
import { SecondCounter } from '@/components/brand/SecondCounter';

export function TimewasterGrid() {
  const [activeVideo, setActiveVideo] = useState<VideoEntry | null>(null);

  return (
    <div className="space-y-10">
      {activeVideo && (
        <div className="p-8 bg-[#000000] text-[#ffffff] border-[3px] border-[#c9a227] space-y-5 text-center">
          <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3">
            <span className="text-[12.5px] font-black uppercase tracking-[0.2em] text-[#c9a227]">
              NOW QUEUED · {activeVideo.duration}
            </span>
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              className="h-9 px-4 border-2 border-[#c9a227] text-[12px] font-black uppercase text-[#ffffff] hover:bg-[#c9a227] hover:text-[#000000] cursor-pointer"
            >
              CLOSE ✕
            </button>
          </div>
          <div className="py-6 space-y-4">
            <SecondCounter size="md" loop />
            <h2 className="ld-h2 text-[#ffffff]">{activeVideo.title}</h2>
            <p className="text-[16px] text-[#f4f1ea]/80 max-w-lg mx-auto">
              Full film upload drops alongside Batch 1. Zero alcohol, 100% worth the extra second.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
        {VIDEOS.map((vid) => {
          const inner = (
            <>
              <div className="relative aspect-video bg-[#000000] overflow-hidden">
                <img
                  src={vid.thumbnail}
                  alt={vid.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#000000]/30 flex items-center justify-center">
                  <span className="video-play-btn w-[54px] h-[54px] bg-[#c9a227] text-[#000000] border-[3px] border-[#000000] flex items-center justify-center group-hover:bg-[#ffffff] transition-colors duration-150">
                    <svg className="w-5 h-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="6,4 20,12 6,20" />
                    </svg>
                  </span>
                </div>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-[#000000] border border-[#c9a227] text-[11px] font-black text-[#c9a227]">
                  {vid.duration}
                </span>
              </div>
              <div className="p-[14px] bg-[#000000] text-[#ffffff] border-t-[3px] border-[#000000] text-left">
                <h2 className="text-[14px] font-black uppercase tracking-[0.04em] group-hover:text-[#c9a227] transition-colors duration-150">
                  {vid.title}
                </h2>
              </div>
            </>
          );

          if (vid.href === '#') {
            return (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="group block w-full border-[3px] border-[#000000] bg-[#000000] ld-card-hover overflow-hidden cursor-pointer"
              >
                {inner}
              </button>
            );
          }

          return (
            <a
              key={vid.id}
              href={vid.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border-[3px] border-[#000000] bg-[#000000] ld-card-hover overflow-hidden"
            >
              {inner}
            </a>
          );
        })}
      </div>
    </div>
  );
}
