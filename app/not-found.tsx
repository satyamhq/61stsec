// ============================================================
// 61st Sec — Page 19: 404 Not Found (§§1B, 1C, 7 Exact Spec)
// Black bg, giant 404 gold clamp(70px,14vw,170px), stacked logo 130px, gold button.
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
    <div className="bg-[#000000] text-[#ffffff] ld-section text-center border-b border-[#2a2a2a]">
      <div className="ld-container max-w-[780px] mx-auto space-y-6 flex flex-col items-center">
        <p className="font-display text-[clamp(70px,14vw,170px)] font-black leading-[0.88] text-[#c9a227]">
          404
        </p>

        <img
          src={IMAGES.LOGO_STACKED.src}
          alt={IMAGES.LOGO_STACKED.alt}
          className="h-[130px] w-auto min-w-[110px] object-contain"
        />

        <ZeroBadge />

        <h1 className="ld-h2 text-[#ffffff]">
          THIS PAGE LIVES IN THE 62ND SECOND. IT DOESN&apos;T EXIST EITHER.
        </h1>

        <div className="pt-2">
          <Link href="/" className="btn-gold">
            GO TO HOMEPAGE →
          </Link>
        </div>
      </div>
    </div>
  );
}
