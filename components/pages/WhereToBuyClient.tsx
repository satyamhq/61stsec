// ============================================================
// 61st Sec — Store Locator Client UI (§6 Exact Form Sizing: 52px, 3px black border)
// ============================================================
'use client';

import { useState } from 'react';
import { STORES } from '@/data/stores';
import { PRODUCTS } from '@/data/products';
import { SITE_CONFIG } from '@/lib/site-config';
import { IMAGES } from '@/data/images';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';

export function WhereToBuyClient() {
  const [postcode, setPostcode] = useState('');
  const [radius, setRadius] = useState('25');
  const [selectedDrink, setSelectedDrink] = useState<string>('all');

  const filteredStores = STORES.filter((s) => {
    const matchDrink =
      selectedDrink === 'all' || s.drinks.includes(selectedDrink as 'original' | 'red' | 'frost');
    const matchCode =
      !postcode.trim() ||
      s.postcode.toLowerCase().includes(postcode.trim().toLowerCase()) ||
      s.city.toLowerCase().includes(postcode.trim().toLowerCase());
    return matchDrink && matchCode;
  });

  return (
    <div className="space-y-8">
      {/* Locator Filter Controls (max-w-full clean toolbar, 52px inputs) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-[14px] bg-[#f4f1ea] border-[3px] border-[#000000] p-6">
        <div className="md:col-span-5">
          <label htmlFor="locator-postcode" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
            POSTCODE OR CITY
          </label>
          <input
            id="locator-postcode"
            type="text"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            placeholder="Enter postcode or city"
            className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a] placeholder:text-[#6b6b6b]"
          />
        </div>

        <div className="md:col-span-3">
          <label htmlFor="locator-radius" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
            RADIUS
          </label>
          <select
            id="locator-radius"
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
          >
            <option value="5">Within 5 miles</option>
            <option value="15">Within 15 miles</option>
            <option value="25">Within 25 miles</option>
            <option value="50">Within 50 miles</option>
          </select>
        </div>

        <div className="md:col-span-4">
          <label htmlFor="locator-drink" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
            FILTER BY DRINK
          </label>
          <select
            id="locator-drink"
            value={selectedDrink}
            onChange={(e) => setSelectedDrink(e.target.value)}
            className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
          >
            <option value="all">All 3 Drinks</option>
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dual-Panel Split Map & Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[24px]">
        <div className="lg:col-span-5 bg-[#ffffff] border-[3px] border-[#000000] ld-hard-shadow p-6 flex flex-col justify-between space-y-6">
          {filteredStores.length === 0 ? (
            <div className="space-y-4">
              <span className="inline-block px-[9px] py-[5px] bg-[#8e1f1f] text-[#ffffff] text-[11px] font-black uppercase tracking-[0.09em]">
                0 LOCATIONS IN {radius} MI
              </span>
              <h2 className="ld-h3 text-[#000000]">NOT IN STORES YET.</h2>
              <p className="text-[16px] text-[#151515] leading-[1.55]">
                Not in stores yet. The 61st second is coming to {SITE_CONFIG.country} first — join the list.
              </p>
              <NotifyMeForm
                formType="notify"
                buttonLabel="JOIN THE LIST"
                placeholder="you@email.com"
                variant="light"
                compactBorder
              />
            </div>
          ) : (
            <ul className="space-y-3">
              {filteredStores.map((store) => (
                <li key={store.id} className="p-4 border-[3px] border-[#000000] bg-[#f4f1ea]">
                  <p className="font-black uppercase text-[16px] text-[#000000]">{store.name}</p>
                  <p className="text-[14px] text-[#151515]">
                    {store.address}, {store.city} {store.postcode}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-7 min-h-[380px] bg-[#000000] text-[#ffffff] border-[3px] border-[#000000] flex flex-col justify-between overflow-hidden">
          <div className="relative h-[260px] w-full bg-[#000000] border-b-[3px] border-[#c9a227] overflow-hidden">
            <img
              src={IMAGES.IMG_20.src}
              alt={IMAGES.IMG_20.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 text-center space-y-2">
            <p className="ld-h3 text-[#c9a227]">STORE MAP · {SITE_CONFIG.country}</p>
            <p className="text-[15px] text-[#f4f1ea]/80 max-w-md mx-auto">
              Interactive stockist pins go live when our first retail partners receive Batch 1 of 61st Original, 61st Red, and 61st Frost.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
