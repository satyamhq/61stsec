import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata } from '@/lib/seo';
import { WholesaleForm } from '@/components/forms/WholesaleForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sell 61st Sec | 61st Sec — Sparkling Energy',
  description:
    'Stock 61st Sec Sparkling Energy in your retail store, cafe, gym, or hospitality venue. Submit a wholesale inquiry.',
  path: '/pages/sell-61st-sec',
});

export default function Sell61stSecPage() {
  return (
    <>
      <section className="bg-[#000000] text-[#ffffff] py-16 lg:py-24 border-b-[3px] border-[#000000]">
        <div className="ld-container max-w-[900px] space-y-4">
          <p className="ld-kicker">WHOLESALE &amp; STOCKISTS</p>
          <h1 className="ld-h1-page text-[#ffffff]">SELL 61ST SEC</h1>
          <p className="text-[18px] text-[#f4f1ea]">
            Bring all four 12 fl. oz. Sparkling Energy flavours to your coolers and shelves. Reach us here or at {SITE_CONFIG.email}.
          </p>
        </div>
      </section>

      <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
        <div className="ld-container max-w-[760px]">
          <div className="border-[3px] border-[#000000] p-8 sm:p-10 ld-hard-shadow">
            <WholesaleForm />
          </div>
        </div>
      </section>
    </>
  );
}
