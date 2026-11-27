// ============================================================
// 61st Sec — Page 19: 404 Not Found
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = {
  title: '61st Sec: 404 Not Found — Non-Alcoholic Beer, 0.0% Alcohol',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white py-16 sm:py-24 px-4 sm:px-6 text-center">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="w-64 h-64 mx-auto bg-[#0B0B0B] border-2 border-[#CBA14F]/60 shadow-[8px_8px_0_rgba(203,161,79,0.22)] overflow-hidden">
          <img
            src={IMAGES.IMG_48.src}
            alt={IMAGES.IMG_48.alt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex justify-center">
          <ZeroBadge variant="gold" />
        </div>
        <p className="font-display text-xs uppercase tracking-[0.26em] text-[#CBA14F]">ERROR 404</p>
        <h1 className="font-gothic text-5xl sm:text-6xl leading-[0.92] text-white">
          This page lives in the 62nd second. It doesn&apos;t exist either.
        </h1>
        <div className="pt-3">
          <Link href="/" className="btn-ld-gold px-8 py-4 text-base">
            GO TO HOMEPAGE →
          </Link>
        </div>
      </div>
    </div>
  );
}
