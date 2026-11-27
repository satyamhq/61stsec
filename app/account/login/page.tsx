// ============================================================
// 61st Sec — Page 17: Account (/account/login)
// Logo (IMG-01) only, no other images.
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = {
  title: '61st Sec: Account — Non-Alcoholic Beer, 0.0% Alcohol',
  description: '61st Sec accounts drop with the first batch. Join the list for early access.',
  alternates: { canonical: '/account/login' },
};

export default function AccountLoginPage() {
  return (
    <div className="bg-[#050505] bg-ld-grain text-white py-16 sm:py-24 px-4 sm:px-6">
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
