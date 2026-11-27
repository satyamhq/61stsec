// ============================================================
// 61st Sec — Page 11: The Club (/pages/61st-club)
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: The 61st Club — Waitlist, Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'The 61st Club is getting ready. Join the waitlist for early Batch 1 alerts and first-batch access.',
  path: '/pages/61st-club',
  image: IMAGES.IMG_37.src,
  imageAlt: IMAGES.IMG_37.alt,
});

export default function ClubPage() {
  return (
    <div className="relative min-h-[82vh] flex items-center justify-center bg-[#050505] text-white overflow-hidden">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'The 61st Club Waitlist',
            description: 'Pre-launch waitlist for The 61st Club community and Batch 1 drops.',
            path: '/pages/61st-club',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'The 61st Club', path: '/pages/61st-club' },
          ]),
        ]}
      />

      <img
        src={IMAGES.IMG_37.src}
        alt={IMAGES.IMG_37.alt}
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-black/65 bg-ld-grain" aria-hidden="true" />

      <section className="relative z-10 max-w-xl w-full mx-4 my-16 p-8 sm:p-12 bg-[#070707]/95 border-2 border-[#CBA14F] shadow-[10px_10px_0_rgba(203,161,79,0.28)] space-y-6 text-center">
        <div className="flex justify-center">
          <ZeroBadge variant="gold" />
        </div>
        <p className="font-display text-xs tracking-[0.26em] text-[#CBA14F]">
          INNER CIRCLE WAITLIST
        </p>
        <h1 className="font-gothic text-5xl sm:text-7xl leading-[0.9] text-white">
          The 61st Club is Getting Ready.
        </h1>
        <p className="text-sm sm:text-base text-white/80 font-slab">
          Join the waitlist for Batch 1 alerts and early access when the 61st Club doors officially swing open.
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
