// ============================================================
// 61st Sec — Store Locator Client (/pages/where-to-buy, §1 & §15.G)
// Left panel: "FIND 61ST SEC HERE" (pincode, Category, Flavour, Product, Radius, GOLD Find btn).
// Right panel: Honest launching-soon map stage + email list.
// Honest no-results dialog when searching (never invents stores or addresses).
// ============================================================
'use client';

import { useState } from 'react';
import { PRODUCTS } from '@/data/products';
import { NotifyForm } from '@/components/forms/NotifyModal';

export function WhereToBuyClient() {
  const [pincode, setPincode] = useState('');
  const [category, setCategory] = useState('Sparkling Energy');
  const [flavour, setFlavour] = useState('all');
  const [productPack, setProductPack] = useState('12oz-single');
  const [radius, setRadius] = useState('10');
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setDialogOpen(true);
  };

  return (
    <section className="bg-[#ffffff] text-[#0a0a0a]">
      <div className="border-b-[3px] border-[#000000] bg-[#000000] text-[#ffffff] py-12">
        <div className="ld-container space-y-2">
          <p className="ld-kicker">STORE LOCATOR</p>
          <h1 className="ld-h1-page text-[#ffffff]">WHERE TO BUY</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
        {/* Left Search Panel (§15.G) */}
        <div className="lg:col-span-5 p-6 sm:p-10 border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[#000000] space-y-6 bg-[#ffffff]">
          <h2 className="ld-h3">FIND 61ST SEC HERE</h2>

          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="locator-zip" className="block text-[12px] font-black uppercase tracking-[0.12em]">
                CITY OR PINCODE / ZIP
              </label>
              <input
                id="locator-zip"
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter city or pincode"
                className="ld-input"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="locator-cat" className="block text-[12px] font-black uppercase tracking-[0.12em]">
                CATEGORY
              </label>
              <select
                id="locator-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="ld-input"
              >
                <option value="Sparkling Energy">Sparkling Energy</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="locator-flavour" className="block text-[12px] font-black uppercase tracking-[0.12em]">
                FLAVOUR
              </label>
              <select
                id="locator-flavour"
                value={flavour}
                onChange={(e) => setFlavour(e.target.value)}
                className="ld-input"
              >
                <option value="all">All 4 Flavours</option>
                {PRODUCTS.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name} ({p.flavourNote})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="locator-pack" className="block text-[12px] font-black uppercase tracking-[0.12em]">
                  PRODUCT
                </label>
                <select
                  id="locator-pack"
                  value={productPack}
                  onChange={(e) => setProductPack(e.target.value)}
                  className="ld-input"
                >
                  <option value="12oz-single">12oz - Single</option>
                  <option value="12oz-12pack">12oz - 12 pack</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="locator-radius" className="block text-[12px] font-black uppercase tracking-[0.12em]">
                  RADIUS
                </label>
                <select
                  id="locator-radius"
                  value={radius}
                  onChange={(e) => setRadius(e.target.value)}
                  className="ld-input"
                >
                  <option value="5">5 miles</option>
                  <option value="10">10 miles</option>
                  <option value="25">25 miles</option>
                  <option value="50">50 miles</option>
                </select>
              </div>
            </div>

            <button type="submit" className="ld-btn ld-btn-gold w-full">
              FIND
            </button>
          </form>

          <div className="border-t border-[#e5e0d3] pt-6 space-y-3">
            <p className="text-[13px] font-black uppercase tracking-[0.14em] text-[#8a6d35]">
              LAUNCHING SOON
            </p>
            <p className="text-[14.5px] text-[#151515]">
              Retail distribution is preparing for launch — join the list to be first to know when coolers stock 61st Sec near you.
            </p>
            <NotifyForm formType="notify" buttonLabel="JOIN LIST" />
          </div>
        </div>

        {/* Right Map Placeholder Panel (§1 & §15.G — honest launching-soon state, zero fake pins) */}
        <div
          className="lg:col-span-7 relative bg-[#f4f1ea] flex items-center justify-center p-8"
          style={{
            backgroundImage:
              'linear-gradient(to right, #e5e0d3 1px, transparent 1px), linear-gradient(to bottom, #e5e0d3 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        >
          <div className="bg-[#ffffff] border-[3px] border-[#000000] ld-hard-shadow max-w-[460px] p-8 text-center space-y-4">
            <picture>
              <source srcSet="/images/logo-black-300.webp" type="image/webp" />
              <img
                src="/images/logo-black.png"
                alt="61st Sec wordmark"
                width={300}
                height={88}
                className="h-[42px] w-auto min-w-[110px] mx-auto object-contain"
              />
            </picture>
            <h3 className="ld-h3">RETAIL LAUNCHING SOON</h3>
            <p className="text-[15px] text-[#151515]">
              Launching soon — join the list to be first to know when 61st Sec Sparkling Energy hits stores.
            </p>
            {dialogOpen && (
              <div
                role="dialog"
                aria-label="Store search result"
                className="border-2 border-[#000000] bg-[#f4f1ea] p-5 text-left space-y-4 mt-4"
              >
                <p className="font-display text-[22px] uppercase leading-tight">
                  There are no stores for your search
                </p>
                <p className="text-[14px] text-[#151515]">
                  No retail locations match {pincode ? `"${pincode}"` : 'this area'} yet because 61st Sec is preparing for retail launch.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlavour('all');
                      setRadius('50');
                      setDialogOpen(false);
                    }}
                    className="ld-btn ld-btn-black h-[42px] px-4 text-[13px]"
                  >
                    EXPAND SELECTION
                  </button>
                  <button
                    type="button"
                    onClick={() => setDialogOpen(false)}
                    className="ld-btn ld-btn-outline h-[42px] px-4 text-[13px]"
                  >
                    CHANGE LOCATION
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
