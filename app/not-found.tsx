// ============================================================
// 61st Sec — 404 Page (§8.17)
// White logo on black, "THIS PAGE IS DEAD." + cans row + links Home / Shop.
// ============================================================

import Link from 'next/link';
import { PRODUCTS } from '@/data/products';

export default function NotFound() {
  return (
    <section className="bg-[#000000] text-[#ffffff] py-20 lg:py-28">
      <div className="ld-container text-center space-y-8">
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
        <p className="ld-kicker">ERROR 404</p>
        <h1 className="ld-h1-hero text-[#ffffff]">THIS PAGE IS DEAD.</h1>
        <p className="text-[18px] text-[#f4f1ea] max-w-[560px] mx-auto">
          Nothing here but cold aluminum. Head back home or pick a Sparkling Energy flavour below.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-[820px] mx-auto pt-4">
          {PRODUCTS.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="border-2 border-[#ffffff]/40 hover:border-[#c9a227] p-4 bg-[#0a0a0a] transition-colors"
            >
              <picture>
                <source srcSet={p.cardWebp} type="image/webp" />
                <img
                  src={p.image}
                  alt={p.alt}
                  width={260}
                  height={336}
                  className="h-[170px] w-auto mx-auto object-contain"
                />
              </picture>
              <p className="font-display text-[18px] uppercase text-[#ffffff] mt-2">
                {p.name}
              </p>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href="/" className="ld-btn ld-btn-gold">
            GO HOME
          </Link>
          <Link href="/collections/beverages" className="ld-btn ld-btn-outline-white">
            SHOP ENERGY
          </Link>
        </div>
      </div>
    </section>
  );
}
