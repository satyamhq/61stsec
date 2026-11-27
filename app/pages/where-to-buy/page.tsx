// ============================================================
// 61st Sec — Page 9: Store Locator (/pages/where-to-buy)
// 0 images. Ships with empty STORES array.
// ============================================================
'use client';

import { useState } from 'react';
import { STORES } from '@/data/stores';
import { PRODUCTS } from '@/data/products';
import { SITE_CONFIG } from '@/lib/site-config';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';

export default function WhereToBuyPage() {
  const [postcode, setPostcode] = useState('');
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
    <div className="bg-[#0A0A0A] text-white py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="space-y-3">
          <ZeroBadge variant="gold" />
          <h1 className="font-display text-5xl sm:text-7xl uppercase text-white">
            FIND 61ST SEC HERE.
          </h1>
          <p className="text-base text-white/75 max-w-xl">
            Search stockists by postcode or flavour. Launching in {SITE_CONFIG.country} first.
          </p>
        </div>

        {/* Locator Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#111111] border border-white/15 p-5">
          <div className="md:col-span-2">
            <label htmlFor="locator-postcode" className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-1.5">
              POSTCODE OR CITY
            </label>
            <input
              id="locator-postcode"
              type="text"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
              placeholder="Enter postcode or city"
              className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white placeholder:text-white/40 focus:border-[#C9A227] outline-none"
            />
          </div>
          <div>
            <label htmlFor="locator-drink" className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-1.5">
              FILTER BY DRINK
            </label>
            <select
              id="locator-drink"
              value={selectedDrink}
              onChange={(e) => setSelectedDrink(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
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

        {/* Map Stub + Results List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-[#111111] border border-white/15 p-6 flex flex-col justify-between space-y-6">
            {filteredStores.length === 0 ? (
              <div className="space-y-4">
                <p className="font-display text-2xl uppercase text-[#C9A227]">
                  NOT IN STORES YET.
                </p>
                <p className="text-sm text-white/80 leading-relaxed">
                  Not in stores yet. The 61st second is coming to {SITE_CONFIG.country} first — join the list.
                </p>
                <NotifyMeForm
                  formType="notify"
                  buttonLabel="JOIN THE LIST"
                  placeholder="you@email.com"
                />
              </div>
            ) : (
              <ul className="space-y-3">
                {filteredStores.map((store) => (
                  <li key={store.id} className="p-3 border border-white/15">
                    <p className="font-bold text-white">{store.name}</p>
                    <p className="text-xs text-white/70">
                      {store.address}, {store.city} {store.postcode}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-7 min-h-[340px] bg-[#111111] border border-white/15 flex flex-col items-center justify-center p-8 text-center">
            <p className="font-display text-2xl uppercase text-white/50">
              STORE MAP · {SITE_CONFIG.country}
            </p>
            <p className="text-xs text-white/45 mt-2 max-w-sm">
              Interactive pins go live as soon as our first retail partners stock Batch 1.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
