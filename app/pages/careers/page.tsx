// ============================================================
// 61st Sec — Page 14: Careers (/pages/careers)
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';
import { IMAGES } from '@/data/images';
import { ROLES } from '@/data/roles';
import { SITE_CONFIG } from '@/lib/site-config';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export const metadata: Metadata = {
  title: '61st Sec: Careers — Non-Alcoholic Beer, 0.0% Alcohol',
  description: 'Work at 61st Sec. View current roles and send a general application.',
  alternates: { canonical: '/pages/careers' },
};

export default function CareersPage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <ZeroBadge variant="gold" />
            <h1 className="font-display text-5xl sm:text-7xl uppercase leading-[0.95] text-white">
              WORK AT 61ST SEC.
            </h1>
            <p className="text-base text-white/75">
              We are building a 0.0% alcohol beer brand that lives past the 60-second mark.
            </p>
          </div>
          <div className="aspect-video bg-[#111111] border border-white/15 overflow-hidden">
            <img
              src={IMAGES.IMG_45.src}
              alt={IMAGES.IMG_45.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Roles List */}
        <div className="space-y-4">
          <h2 className="font-display text-3xl uppercase text-[#C9A227]">OPEN ROLES</h2>
          <div className="space-y-4">
            {ROLES.map((role) => (
              <div
                key={role.id}
                className="p-6 bg-[#111111] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">
                    {role.department} · {role.location}
                  </p>
                  <h3 className="font-display text-2xl uppercase text-white">{role.title}</h3>
                  <p className="text-sm text-white/70">{role.description}</p>
                </div>
                <Link
                  href="/pages/contact"
                  className="shrink-0 px-5 py-2.5 bg-[#C9A227] text-[#0A0A0A] font-display text-sm uppercase tracking-wider hover:bg-white transition-colors text-center"
                >
                  Apply via Contact ({SITE_CONFIG.contactEmail})
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Placeholder */}
        <div className="p-6 bg-[#111111] border border-white/15 space-y-2">
          <h2 className="font-display text-2xl uppercase text-white">BENEFITS</h2>
          <p className="text-sm text-white/75 font-mono">{SITE_CONFIG.benefitsPlaceholder}</p>
        </div>

        {/* Team Lifestyle Strip (IMG-21) */}
        <div className="aspect-video bg-[#111111] border border-white/15 overflow-hidden">
          <img
            src={IMAGES.IMG_21.src}
            alt={IMAGES.IMG_21.alt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}
