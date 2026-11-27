// ============================================================
// 61st Sec — Video Poster & Play State Block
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
    <div className="relative aspect-video w-full bg-[#0A0A0A] border border-white/20 overflow-hidden">
      {!isPlaying ? (
        <>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center p-4">
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${title}`}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C9A227] text-[#0A0A0A] flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-lg"
            >
              <svg className="w-7 h-7 ml-1" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            </button>
            <p className="mt-3 font-display text-lg sm:text-xl uppercase tracking-wider text-white">
              {title}
            </p>
          </div>
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0A0A0A] space-y-5">
          <WatchCounter size="md" loop />
          <p className="font-display text-2xl sm:text-3xl uppercase text-white">
            FILM DROPPING WITH BATCH 1.
          </p>
          <p className="text-sm text-white/70 max-w-md">
            The full 61st Sec launch film is currently in the edit suite. Check back when the 61st second arrives.
          </p>
          <button
            type="button"
            onClick={() => setIsPlaying(false)}
            className="px-5 py-2 text-xs font-bold uppercase tracking-wider border border-white/25 text-white hover:border-[#C9A227] hover:text-[#C9A227] cursor-pointer"
          >
            Back to Poster
          </button>
        </div>
      )}
    </div>
  );
}
