// ============================================================
// 61st Sec — Page 17: Account (/account/login)
// Logo (IMG-01) only, no other images.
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
  image: IMAGES.IMG_01.src,
  imageAlt: IMAGES.IMG_01.alt,
});

export default function AccountLoginPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white py-16 sm:py-24 px-4 sm:px-6">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Account', path: '/account/login' },
        ])}
      />

      <div className="max-w-md mx-auto border-2 border-[#CBA14F] bg-[#0B0B0B] p-8 sm:p-10 shadow-[8px_8px_0_rgba(203,161,79,0.25)] space-y-6 text-center">
        <img
          src={IMAGES.IMG_01.src}
          alt={IMAGES.IMG_01.alt}
          className="h-14 w-auto mx-auto object-contain"
        />
        <div className="flex justify-center">
          <ZeroBadge variant="gold" />
        </div>
        <h1 className="font-gothic text-4xl sm:text-5xl leading-[0.95] text-white">
          Accounts drop with the first batch
        </h1>
        <p className="text-sm text-white/80 font-slab">
          Accounts drop with the first batch — join the list and we&apos;ll notify you as soon as sign-in opens.
        </p>
        <NotifyMeForm
          formType="account"
          buttonLabel="JOIN THE LIST"
          placeholder="you@email.com"
          className="text-left"
        />
      </div>
    </div>
  );
}
