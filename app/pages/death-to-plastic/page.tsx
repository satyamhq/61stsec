import type { Metadata } from 'next';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Death to Plastic | 61st Sec — Sparkling Energy',
  description:
    '61st Sec Sparkling Energy comes in infinitely recyclable 12 fl oz aluminum cans — built to replace single-use plastic bottles.',
  path: '/pages/death-to-plastic',
});

export default function DeathToPlasticPage() {
  return (
    <>
      <section className="bg-[#000000] text-[#ffffff] py-20 lg:py-28 border-b-[3px] border-[#000000]">
        <div className="ld-container max-w-[920px] space-y-6">
          <p className="ld-kicker">ALUMINUM OVER PLASTIC</p>
          <h1 className="ld-h1-hero text-[#ffffff]">DEATH TO PLASTIC</h1>
          <p className="text-[19px] leading-[1.55] text-[#f4f1ea]">
            Single-use plastic energy bottles pile into landfills and oceans. Aluminum cans can be recycled again and again into new cans without losing quality.
          </p>
        </div>
      </section>

      <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
        <div className="ld-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="ld-h2">WHY 12 FL. OZ. ALUMINUM CANS</h2>
            <p className="text-[17px] leading-[1.55] text-[#151515]">
              Every 61st Sec Sparkling Energy flavour — Blood Zero, Tropical Terror, Subliminal Lime, and Orange Horror — is packaged in 12 fl. oz. (355 ml) infinitely recyclable aluminum cans.
            </p>
            <p className="text-[17px] leading-[1.55] text-[#151515]">
              Aluminum protects clean crisp carbonation without light degradation and stays in a closed recycling loop instead of heading to a landfill after one drink.
            </p>
            <div className="pt-2">
              <Link href="/collections/beverages" className="ld-btn ld-btn-black">
                SHOP SPARKLING ENERGY
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {PRODUCTS.map((p) => (
              <div
                key={p.slug}
                className="border-[3px] border-[#000000] bg-[#f4f1ea] p-4 flex items-center justify-center"
              >
                <picture>
                  <source srcSet={p.cardWebp} type="image/webp" />
                  <img
                    src={p.image}
                    alt={p.alt}
                    width={260}
                    height={336}
                    loading="lazy"
                    className="h-[220px] w-auto object-contain"
                  />
                </picture>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
