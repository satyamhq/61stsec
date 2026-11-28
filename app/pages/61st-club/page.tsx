// ============================================================
// 61st Sec — Page 11: The Club (/pages/61st-club, §7 Exact Spec)
// Black full-viewport section (min-height 70vh),
// centred stacked logo 170px, H1, form max 520px.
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
    <div className="relative min-h-[70vh] flex items-center justify-center bg-[#000000] text-[#ffffff] overflow-hidden border-b border-[#2a2a2a]">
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
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-[#000000]/65" aria-hidden="true" />

      <section className="relative z-10 ld-container ld-section flex flex-col items-center text-center space-y-6">
        <img
          src={IMAGES.LOGO_STACKED.src}
          alt={IMAGES.LOGO_STACKED.alt}
          className="h-[170px] w-auto min-w-[110px] object-contain"
        />

        <ZeroBadge />

        <p className="ld-kicker">INNER CIRCLE WAITLIST</p>

        <h1 className="ld-h1-page text-[#ffffff] max-w-[780px]">
          THE 61ST CLUB IS GETTING READY.
        </h1>

        <p className="ld-lead text-[#f4f1ea] max-w-[540px]">
          Join the waitlist for first-batch alerts and early access when Batch 1 doors open.
        </p>

        <NotifyMeForm
          formType="club"
          includePhone
          buttonLabel="JOIN WAITLIST"
          placeholder="you@email.com"
          className="w-full max-w-[520px] text-left pt-2"
        />
      </section>
    </div>
  );
}
