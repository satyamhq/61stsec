// ============================================================
// 61st Sec — Page 14: Careers (/pages/careers)
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { ROLES } from '@/data/roles';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = buildPageMetadata({
  title: '61st Sec: Careers — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Work at 61st Sec. View current roles and reach out to join the team.',
  path: '/pages/careers',
  image: IMAGES.IMG_45.src,
  imageAlt: IMAGES.IMG_45.alt,
});

export default function CareersPage() {
  return (
    <div className="bg-[#ffffff] text-[#0a0a0a]">
      <JsonLd
        data={[
          getWebPageSchema({
            name: 'Careers at 61st Sec',
            description: 'Open roles and team information at 61st Sec.',
            path: '/pages/careers',
          }),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Careers', path: '/pages/careers' },
          ]),
        ]}
      />

      <section className="ld-container ld-section space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[44px] items-center">
          <div className="space-y-4 max-w-[640px]">
            <ZeroBadge />
            <p className="ld-kicker text-[#8a6d35]">CAREERS</p>
            <h1 className="ld-h1-page text-[#000000]">WORK AT 61ST SEC.</h1>
            <p className="ld-lead text-[#151515]">
              We are building a 0.0% alcohol non-alcoholic beer brand that lives past the 60-second mark.
            </p>
          </div>
          <div className="border-[3px] border-[#000000] bg-[#000000] overflow-hidden">
            <img
              src={IMAGES.IMG_45.src}
              alt={IMAGES.IMG_45.alt}
              className="w-full h-[320px] md:h-[400px] object-cover"
            />
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="ld-h2 text-[#000000]">OPEN ROLES</h2>
          <div className="space-y-4">
            {ROLES.map((role) => (
              <div
                key={role.id}
                className="p-6 bg-[#f4f1ea] border-[3px] border-[#000000] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="space-y-1">
                  <p className="text-[12.5px] font-black uppercase tracking-[0.2em] text-[#8a6d35]">
                    {role.department} · {role.location}
                  </p>
                  <h3 className="ld-h3 text-[#000000]">{role.title}</h3>
                  <p className="text-[16px] text-[#151515]">{role.description}</p>
                </div>
                <Link href="/pages/contact" className="btn-primary shrink-0">
                  Apply via Contact ({SITE_CONFIG.contactEmail})
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-[#000000] text-[#ffffff] border-[3px] border-[#000000] space-y-2">
          <h2 className="ld-h3 text-[#c9a227]">BENEFITS</h2>
          <p className="text-[15px] font-mono text-[#f4f1ea]">{SITE_CONFIG.benefitsPlaceholder}</p>
        </div>

        <div className="border-[3px] border-[#000000] bg-[#000000] overflow-hidden">
          <img
            src={IMAGES.IMG_21.src}
            alt={IMAGES.IMG_21.alt}
            loading="lazy"
            className="w-full h-[340px] md:h-[440px] object-cover"
          />
        </div>
      </section>
    </div>
  );
}
