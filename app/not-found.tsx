// ============================================================
// 61st Sec — Page 19: 404 Not Found
// ============================================================

import Link from 'next/link';
import { IMAGES } from '@/data/images';

export default function NotFound() {
  return (
    <div className="bg-[#0A0A0A] text-white py-16 sm:py-24 px-4 sm:px-6 text-center">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="w-64 h-64 mx-auto bg-[#111111] border border-white/15 overflow-hidden">
          <img
            src={IMAGES.IMG_48.src}
            alt={IMAGES.IMG_48.alt}
            className="w-full h-full object-cover"
          />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227]">ERROR 404</p>
        <h1 className="font-display text-4xl sm:text-6xl uppercase leading-[0.95] text-white">
          THIS PAGE LIVES IN THE 62ND SECOND. IT DOESN&apos;T EXIST EITHER.
        </h1>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block px-7 py-3.5 bg-[#C9A227] text-[#0A0A0A] font-display text-lg uppercase tracking-wider hover:bg-white transition-colors"
          >
            GO TO HOMEPAGE
          </Link>
        </div>
      </div>
    </div>
  );
}
