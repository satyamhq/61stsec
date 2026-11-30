// ============================================================
// 61st Sec — About / Manifesto Page (/pages/manifesto, §8.7 & §15.G)
// ============================================================

import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS } from '@/data/products';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About | 61st Sec — Sparkling Energy',
  description:
    'The 61st Sec manifesto: Death to Drowsy. Why we made the easy-drinking energy drink with 5 calories, zero sugar, and 100mg unextreme caffeine.',
  path: '/pages/manifesto',
  image: '/og-image.png',
});

export default function ManifestoPage() {
  return (
    <>
      {/* Full-screen dark hero (§15.G) */}
      <section className="bg-[#000000] text-[#ffffff] py-20 lg:py-28 border-b-[3px] border-[#000000]">
        <div className="ld-container space-y-8 text-center">
          <picture>
            <source srcSet="/images/logo-white-300.webp" type="image/webp" />
            <img
              src="/images/logo-white.png"
              alt="61st Sec white wordmark"
              width={300}
              height={92}
              className="h-[56px] w-auto min-w-[110px] mx-auto object-contain"
            />
          </picture>
          <p className="ld-kicker">THE 61ST SEC MANIFESTO</p>
          <h1 className="ld-h1-hero text-[#ffffff]">DEATH TO DROWSY</h1>
          <p className="text-[19px] text-[#f4f1ea] max-w-[700px] mx-auto">
            Energy drinks didn&apos;t need another neon chemical jolt. They needed an easy-drinking sparkling energy drink built for the days you want more than one.
          </p>
          <div className="pt-4">
            <picture>
              <source
                srcSet="/images/hero-cover-390.webp 390w, /images/hero-cover-768.webp 768w, /images/hero-cover-1440.webp 1440w"
                sizes="100vw"
                type="image/webp"
              />
              <img
                src="/images/hero-cover-1440.webp"
                alt="61st Sec Sparkling Energy banner"
                width={2320}
                height={464}
                className="w-full h-auto border-[3px] border-[#ffffff]"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* ABOUT US Section + CONTACT US Link (§15.G) */}
      <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
        <div className="ld-container max-w-[880px] space-y-8">
          <div className="space-y-3">
            <p className="ld-kicker">ABOUT US</p>
            <h2 className="ld-h2">WHY WE BUILT 61ST SEC</h2>
          </div>

          <div className="space-y-5 text-[18px] leading-[1.6] text-[#151515]">
            <p>{SITE_CONFIG.sharedDescription}</p>
            <p>
              Most energy drinks overload a single can with extreme caffeine, heavy syrup, and artificial dyes. 61st Sec goes the opposite way: <strong>100mg of unextreme caffeine (about 1 coffee)</strong> paired with <strong>Essential Vitamins + L-Theanine</strong>, <strong>5 calories</strong>, and <strong>Zero Sugar</strong>.
            </p>
            <p>
              Every 12 fl. oz. (355 ml) can is <strong>Co-Formulated by Board-Certified Surgeon Dr. Darshan Shah, MD</strong>, contains <strong>No Corn Syrup, No Aspartame, and No Artificial Colors or Dyes</strong>, boosts metabolism, and is <strong>Certified Kosher OU</strong>.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link href="/pages/summon-us" className="ld-btn ld-btn-outline">
              CONTACT US
            </Link>
            <Link href="/pages/where-to-buy" className="ld-btn ld-btn-black">
              WHERE TO BUY
            </Link>
          </div>
        </div>
      </section>

      {/* Energy Category Block + 4 Supplied Cans Row (§8.7 & §15.G) */}
      <section className="ld-section bg-[#f4f1ea] border-t-[3px] border-[#000000]">
        <div className="ld-container space-y-10 text-center">
          <div className="space-y-3 max-w-[740px] mx-auto">
            <p className="ld-kicker">5 CALORIES · ZERO SUGAR · 100MG CAFFEINE</p>
            <h2 className="ld-h2">THE EASY-DRINKING ENERGY DRINK</h2>
            <p className="text-[17px] text-[#151515]">
              Four crisp sparkling flavours in 12 fl. oz. (355 ml) infinitely recyclable aluminum cans.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="bg-[#ffffff] border-[3px] border-[#000000] p-6 space-y-3 hover:-translate-y-1 transition-transform"
              >
                <picture>
                  <source srcSet={p.cardWebp} type="image/webp" />
                  <img
                    src={p.image}
                    alt={p.alt}
                    width={260}
                    height={336}
                    loading="lazy"
                    className="h-[240px] w-auto mx-auto object-contain"
                  />
                </picture>
                <h3 className="ld-h3">{p.name}</h3>
                <p className="text-[13px] font-bold text-[#8a6d35]">{p.flavourNote}</p>
              </Link>
            ))}
          </div>

          <div>
            <Link href="/collections/beverages" className="ld-btn ld-btn-black">
              SHOP NOW
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
