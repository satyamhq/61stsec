import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';
import { Kill61Game } from '@/components/brand/Kill61Game';

export const metadata: Metadata = buildPageMetadata({
  title: 'Timewaster 5000 | 61st Sec — Sparkling Energy',
  description:
    'Welcome to the 61st Sec Timewaster 5000: play Kill 61 Seconds and explore official 61st Sec channels.',
  path: '/pages/timewaster-5000',
});

export default function TimewasterPage() {
  return (
    <>
      <section className="bg-[#000000] text-[#ffffff] py-16 lg:py-24 border-b-[3px] border-[#000000]">
        <div className="ld-container space-y-4">
          <p className="ld-kicker">61ST SEC ENTERTAINMENT</p>
          <h1 className="ld-h1-page text-[#ffffff]">WELCOME TO THE TIMEWASTER 5000</h1>
          <p className="text-[18px] text-[#f4f1ea] max-w-[680px]">
            Kill drowsiness, kill time, and follow official 61st Sec dispatches.
          </p>
        </div>
      </section>

      <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
        <div className="ld-container space-y-12">
          {/* Interactive Game (§8.8) */}
          <Kill61Game />

          {/* Library List (§15.G — real 61st Sec channels + honest coming soon state) */}
          <div className="space-y-4">
            <h2 className="ld-h3">DISPATCHES &amp; CHANNELS</h2>

            <div className="border-t-[3px] border-[#000000]">
              <div className="py-6 border-b border-[#e5e0d3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="ld-h3">61ST SEC ON INSTAGRAM ({SITE_CONFIG.socials.instagram.handle})</h3>
                  <p className="text-[15px] text-[#6b6b6b]">
                    Official launch teasers, flavour drops, and Death to Drowsy reels.
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.socials.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ld-btn ld-btn-outline h-[46px] shrink-0"
                >
                  OPEN INSTAGRAM
                </a>
              </div>

              <div className="py-6 border-b border-[#e5e0d3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="ld-h3">61ST SEC ON LINKEDIN</h3>
                  <p className="text-[15px] text-[#6b6b6b]">
                    Company announcements, retail launch news, and brand updates.
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ld-btn ld-btn-outline h-[46px] shrink-0"
                >
                  OPEN LINKEDIN
                </a>
              </div>

              <div className="py-6 border-b-[3px] border-[#000000] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#f4f1ea] px-4">
                <div className="space-y-1">
                  <h3 className="ld-h3">MORE TIMEWASTER DROPS COMING SOON</h3>
                  <p className="text-[15px] text-[#6b6b6b]">
                    Video dispatches and campaigns will be added here after launch.
                  </p>
                </div>
                <span className="text-[12px] font-black uppercase tracking-[0.12em] bg-[#000000] text-[#ffffff] px-3 py-2 shrink-0">
                  COMING SOON
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
