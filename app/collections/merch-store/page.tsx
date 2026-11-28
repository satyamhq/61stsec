// ============================================================
// 61st Sec — Page 6: Merch Coming Soon (/collections/merch-store)
// Zero merch products at launch.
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
  title: '61st Sec: Merch Coming Soon — Non-Alcoholic Beer, 0.0% Alcohol',
  description: '61st Sec merch is not dropped yet. Join the waitlist to be notified when official 61st Sec apparel and glassware launch.',
  path: '/collections/merch-store',
  image: IMAGES.IMG_32.src,
  imageAlt: IMAGES.IMG_32.alt,
});

export default function MerchStorePage() {
  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            type: 'CollectionPage',
            name: '61st Sec Merch — Coming Soon',
            description: '61st Sec merchandise drop waitlist ahead of launch.',
            path: '/collections/merch-store',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Merch', path: '/collections/merch-store' },
          ]),
        ]}
      />

      <section className="ld-container ld-section grid grid-cols-1 lg:grid-cols-2 gap-[44px] items-center">
        <div className="border-[3px] border-[#000000] bg-[#000000] ld-hard-shadow overflow-hidden">
          <img
            src={IMAGES.IMG_32.src}
            alt={IMAGES.IMG_32.alt}
            className="w-full h-[360px] md:h-[460px] object-cover"
          />
        </div>

        <div className="space-y-5 max-w-[640px]">
          <div className="flex items-center gap-3">
            <ZeroBadge />
            <span className="px-[9px] py-[5px] bg-[#000000] text-[#ffffff] text-[11px] font-black uppercase tracking-[0.09em]">
              COMING SOON
            </span>
          </div>
          <p className="ld-kicker text-[#8a6d35]">61ST SEC MERCH STORE</p>
          <h1 className="ld-h1-page text-[#000000]">
            MERCH. ALSO LIVING IN THE 61ST SECOND.
          </h1>
          <p className="ld-lead text-[#151515]">
            Not dropped yet. Zero merch products exist at launch — we are focused on getting the 0.0% alcohol beer into tallboy cans first.
          </p>
          <NotifyMeForm
            formType="merch"
            buttonLabel="TELL ME WHEN MERCH DROPS"
            placeholder="you@email.com"
            variant="light"
            className="max-w-[520px] pt-2"
          />
        </div>
      </section>
    </div>
  );
}
