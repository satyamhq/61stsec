// ============================================================
// 61st Sec — Page 6: Merch Coming Soon (/collections/merch-store)
// ============================================================

import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';

export const metadata: Metadata = {
  title: '61st Sec: Merch — Non-Alcoholic Beer, 0.0% Alcohol',
  description: '61st Sec merch is not dropped yet. Join the list to be told when merch drops.',
  alternates: { canonical: '/collections/merch-store' },
};

export default function MerchStorePage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="aspect-video bg-[#111111] border border-white/15 overflow-hidden">
          <img
            src={IMAGES.IMG_32.src}
            alt={IMAGES.IMG_32.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5">
          <ZeroBadge variant="gold" />
          <h1 className="font-display text-4xl sm:text-6xl uppercase leading-[0.95] text-white">
            MERCH. ALSO LIVING IN THE 61ST SECOND.
          </h1>
          <p className="text-base text-white/75 leading-relaxed">
            Not dropped yet. Zero merch products exist at launch — we are focused on getting the 0.0% alcohol beer into cans first.
          </p>
          <div className="pt-2 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A227]">
              TELL ME WHEN MERCH DROPS
            </p>
            <NotifyMeForm
              formType="merch"
              buttonLabel="TELL ME WHEN MERCH DROPS"
              placeholder="you@email.com"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
