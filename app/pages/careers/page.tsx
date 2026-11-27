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
    <div className="bg-[#050505] bg-ld-grain text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <ZeroBadge variant="gold" />
            <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
              Work at 61st Sec.
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-slab">
              We are building a 0.0% alcohol non-alcoholic beer brand that lives past the 60-second mark.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-video bg-[#0C0C0C] border-2 border-[#CBA14F]/50 shadow-[8px_8px_0_rgba(203,161,79,0.2)] overflow-hidden">
            <img
              src={IMAGES.IMG_45.src}
              alt={IMAGES.IMG_45.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Roles List */}
        <div className="space-y-4">
          <h2 className="font-gothic text-4xl sm:text-5xl text-[#CBA14F]">Open Roles</h2>
          <div className="space-y-4">
            {ROLES.map((role) => (
              <div
                key={role.id}
                className="p-6 bg-[#0D0D0D] border-2 border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="space-y-1.5">
                  <p className="font-display text-xs uppercase tracking-[0.2em] text-[#CBA14F]">
                    {role.department} · {role.location}
                  </p>
                  <h3 className="font-display text-2xl uppercase text-white">{role.title}</h3>
                  <p className="text-sm text-white/75 font-slab">{role.description}</p>
                </div>
                <Link
                  href="/pages/contact"
                  className="btn-ld-gold px-6 py-3 text-xs shrink-0"
                >
                  Apply via Contact ({SITE_CONFIG.contactEmail})
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Placeholder */}
        <div className="p-6 sm:p-8 bg-[#0D0D0D] border-2 border-white/20 space-y-2">
          <h2 className="font-display text-2xl uppercase text-[#CBA14F]">BENEFITS</h2>
          <p className="text-sm text-white/80 font-mono">{SITE_CONFIG.benefitsPlaceholder}</p>
        </div>

        {/* Team Lifestyle Strip (IMG-21) */}
        <div className="aspect-video bg-[#0C0C0C] border-2 border-white/20 overflow-hidden">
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
