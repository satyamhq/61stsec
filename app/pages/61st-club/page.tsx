// ============================================================
// 61st Sec — Page 11: The Club (/pages/61st-club)
// Waitlist page only (no points or tiers).
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';

export const metadata: Metadata = {
  title: '61st Sec: The 61st Club — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'The 61st Club is getting ready. Join the waitlist for early drops and first access.',
  alternates: { canonical: '/pages/61st-club' },
};

export default function ClubPage() {
  return (
    <div className="relative min-h-[75vh] flex items-center justify-center bg-[#0A0A0A] text-white overflow-hidden">
      <img
        src={IMAGES.IMG_37.src}
        alt={IMAGES.IMG_37.alt}
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-black/65" aria-hidden="true" />

      <section className="relative z-10 max-w-xl w-full mx-4 my-16 p-8 sm:p-10 bg-[#0A0A0A]/90 border border-[#C9A227]/60 space-y-5 text-center">
        <div className="flex justify-center">
          <ZeroBadge variant="gold" />
        </div>
        <h1 className="font-display text-4xl sm:text-6xl uppercase leading-[0.95] text-white">
          THE 61ST CLUB IS GETTING READY.
        </h1>
        <p className="text-sm sm:text-base text-white/80">
          Join the waitlist for first-batch alerts and early access when the club doors open.
        </p>
        <NotifyMeForm
          formType="club"
          includePhone
          buttonLabel="JOIN WAITLIST"
          placeholder="you@email.com"
          className="text-left pt-2"
        />
      </section>
    </div>
  );
}
