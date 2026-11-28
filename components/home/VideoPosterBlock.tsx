// ============================================================
// 61st Sec — Video Card Component (§6 Exact Spec)
// 3px black border, thumbnail 16:9, gold round play button 54px centred,
// title bar black bg / white text, 14px padding.
// ============================================================
'use client';

import { useState } from 'react';
import { SecondCounter } from '@/components/brand/SecondCounter';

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
    <div className="w-full border-[3px] border-[#000000] bg-[#000000] ld-hard-shadow overflow-hidden">
      <div className="relative aspect-video w-full bg-[#000000] overflow-hidden">
        {!isPlaying ? (
          <>
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#000000]/35 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play ${title}`}
                className="video-play-btn w-[54px] h-[54px] bg-[#c9a227] text-[#000000] border-[3px] border-[#000000] flex items-center justify-center hover:bg-[#ffffff] transition-colors duration-150 cursor-pointer"
              >
                <svg className="w-5 h-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              </button>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#000000] space-y-5">
            <SecondCounter size="md" loop />
            <p className="ld-h3 text-[#ffffff]">
              FILM DROPPING WITH BATCH 1.
            </p>
            <p className="text-[16px] text-[#f4f1ea]/80 max-w-md">
              The full 61st Sec film launches with Batch 1. Zero alcohol, 100% yours.
            </p>
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              className="btn-gold"
            >
              ← BACK TO POSTER
            </button>
          </div>
        )}
      </div>

      {/* Title Bar: Black bg / White text / 14px padding */}
      <div className="bg-[#000000] text-[#ffffff] p-[14px] border-t-[3px] border-[#000000] flex items-center justify-between gap-4">
        <p className="text-[14px] font-black uppercase tracking-[0.06em]">{title}</p>
        <span className="text-[12px] font-black uppercase tracking-[0.14em] text-[#c9a227]">
          0.0% FILM
        </span>
      </div>
    </div>
  );
}
