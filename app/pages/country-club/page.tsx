import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { CountryClubForm } from '@/components/forms/CountryClubForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Country Club | 61st Sec — Sparkling Energy',
  description:
    'Join the 61st Sec Country Club waitlist for early access to all 4 Sparkling Energy flavours, Limited Edition Blood Zero drops, and Batch 1 merch.',
  path: '/pages/country-club',
});

export default function CountryClubPage() {
  return (
    <>
      <section className="bg-[#000000] text-[#ffffff] border-b-[3px] border-[#000000] py-20">
        <div className="ld-container max-w-[900px] space-y-5">
          <p className="ld-kicker">MEMBERSHIP WAITLIST</p>
          <h1 className="ld-h1-page text-[#ffffff]">61ST SEC COUNTRY CLUB</h1>
          <p className="text-[19px] text-[#f4f1ea] leading-[1.55]">
            No initiation fee. No velvet rope. Just first access when 61st Sec Sparkling Energy and Batch 1 merch drop.
          </p>
        </div>
      </section>

      <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
        <div className="ld-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="ld-kicker">HOW IT WORKS</p>
              <h2 className="ld-h2">PERKS OF THE CLUB</h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: '01',
                  title: 'FIRST ACCESS TO LAUNCH DROPS',
                  desc: 'Be first in line when Blood Zero (Limited Edition), Tropical Terror, Subliminal Lime, and Orange Horror go live.',
                },
                {
                  step: '02',
                  title: 'EARLY MERCH RESERVATIONS',
                  desc: 'Get notified before Batch 1 tees, hoodies, headwear, and drinkware open to the public.',
                },
                {
                  step: '03',
                  title: 'RETAIL STOCKIST ALERTS',
                  desc: 'Hear the moment 61st Sec cans hit stores and coolers near your area.',
                },
              ].map((perk) => (
                <div
                  key={perk.step}
                  className="border-[3px] border-[#000000] bg-[#f4f1ea] p-6 flex gap-5 items-start"
                >
                  <span className="font-display text-[36px] leading-none text-[#c9a227]">
                    {perk.step}
                  </span>
                  <div className="space-y-1">
                    <h3 className="ld-h3">{perk.title}</h3>
                    <p className="text-[15.5px] text-[#151515]">{perk.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border-[3px] border-[#000000] bg-[#ffffff] ld-hard-shadow p-8 sm:p-10 space-y-6">
              <div className="space-y-2">
                <p className="ld-kicker">JOIN THE WAITLIST</p>
                <h2 className="ld-h3">GET ON THE LIST</h2>
              </div>
              <CountryClubForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
