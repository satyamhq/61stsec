// ============================================================
// 61st Sec — Liquid Death Style Video Poster & Interactive Screen
// ============================================================
'use client';

import { useState } from 'react';
import { WatchCounter } from '@/components/brand/WatchCounter';

export function VideoPosterBlock({
  src,
  alt,
  title = 'THE 61ST SECOND FILM',
}: {
  src: string;
  alt: string;
  title?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full bg-[#050505] border-2 border-[#CBA14F]/50 shadow-[8px_8px_0_rgba(203,161,79,0.22)] overflow-hidden">
      {!isPlaying ? (
        <>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center p-4 text-center">
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${title}`}
              className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-[#CBA14F] text-[#050505] border-4 border-white flex items-center justify-center hover:bg-white hover:scale-105 transition-all cursor-pointer shadow-2xl"
            >
              <svg className="w-8 h-8 ml-1" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            </button>
            <p className="mt-4 font-gothic text-2xl sm:text-3xl text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {title}
            </p>
            <span className="mt-1 font-display text-[11px] tracking-[0.22em] text-[#CBA14F]">
              CLICK TO PREVIEW
            </span>
          </div>
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#060606] bg-ld-grain space-y-5">
          <WatchCounter size="md" loop interactive={false} />
          <p className="font-gothic text-3xl sm:text-4xl text-white">
            Film dropping with Batch 1.
          </p>
          <p className="text-sm text-white/75 max-w-md">
            The full 61st Sec film drops alongside Batch 1. Keep your eye on the 61st second.
          </p>
          <button
            type="button"
            onClick={() => setIsPlaying(false)}
            className="px-6 py-2.5 font-display text-xs uppercase tracking-[0.18em] border-2 border-white/30 text-white hover:border-[#CBA14F] hover:text-[#CBA14F] cursor-pointer"
          >
            ← BACK TO POSTER
          </button>
        </div>
      )}
    </div>
  );
}
