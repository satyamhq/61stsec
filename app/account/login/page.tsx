// ============================================================
// 61st Sec — Page 17: Account Login (/account/login, §§1B, 1C, 7 Spec)
// Centred column max-width 460px, stacked logo 90px.
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { buildPageMetadata, getBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Account Login — Non-Alcoholic Beer, 0.0% Alcohol',
  description: '61st Sec customer accounts drop with Batch 1. Join the Notify Me list for early sign-in access.',
  path: '/account/login',
  image: '/og-image.png',
  imageAlt: IMAGES.LOGO_STACKED.alt,
});

export default function AccountLoginPage() {
  return (
    <div className="bg-[#f4f1ea] text-[#0a0a0a] ld-section">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Account', path: '/account/login' },
        ])}
      />

      <div className="ld-container">
        <div className="max-w-[460px] mx-auto bg-[#000000] text-[#ffffff] border-[3px] border-[#000000] ld-hard-shadow p-8 space-y-6 text-center">
          <img
            src={IMAGES.LOGO_STACKED.src}
            alt={IMAGES.LOGO_STACKED.alt}
            className="h-[90px] w-auto min-w-[110px] mx-auto object-contain"
          />

          <div className="flex justify-center">
            <ZeroBadge />
          </div>

          <h1 className="ld-h2 text-[#ffffff]">
            ACCOUNTS DROP WITH BATCH 1
          </h1>

          <p className="text-[16px] text-[#f4f1ea]/85 leading-[1.55]">
            Customer sign-in opens alongside Batch 1. Join the list and we&apos;ll notify you first.
          </p>

          <NotifyMeForm
            formType="account"
            buttonLabel="JOIN THE LIST"
            placeholder="you@email.com"
            className="text-left"
          />
        </div>
      </div>
    </div>
  );
}
