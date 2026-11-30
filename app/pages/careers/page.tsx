import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Careers | 61st Sec — Sparkling Energy',
  description: 'Careers at 61st Sec Sparkling Energy.',
  path: '/pages/careers',
});

export default function CareersPage() {
  return (
    <>
      <section className="bg-[#000000] text-[#ffffff] py-16 lg:py-24 border-b-[3px] border-[#000000]">
        <div className="ld-container max-w-[900px] space-y-4">
          <p className="ld-kicker">TEAM 61ST SEC</p>
          <h1 className="ld-h1-page text-[#ffffff]">CAREERS</h1>
          <p className="text-[18px] text-[#f4f1ea]">
            Building the easy-drinking sparkling energy brand.
          </p>
        </div>
      </section>

      <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
        <div className="ld-container max-w-[820px]">
          <div className="border-[3px] border-[#000000] bg-[#f4f1ea] p-8 sm:p-10 space-y-4">
            <h2 className="ld-h3">NO OPEN ROLES RIGHT NOW</h2>
            <p className="text-[16.5px] leading-[1.55] text-[#151515]">
              We don&apos;t have open positions listed at the moment. If you think you belong on the crew, send a note to{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="underline font-bold">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
