// ============================================================
// 61st Sec — Page 9: Store Locator (/pages/where-to-buy)
// Liquid Death "Find a Dealer" split-pane UI (0 images, STORES = [])
// ============================================================
'use client';

import { useState } from 'react';
import { STORES } from '@/data/stores';
import { PRODUCTS } from '@/data/products';
import { SITE_CONFIG } from '@/lib/site-config';
import { NotifyMeForm } from '@/components/forms/NotifyMeForm';
import { ZeroBadge } from '@/components/brand/ZeroBadge';
import { WatchWatermark } from '@/components/brand/TornEdge';

export default function WhereToBuyPage() {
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
    <div className="bg-[#050505] bg-ld-grain text-white py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="space-y-4 border-b border-white/15 pb-8">
          <ZeroBadge variant="gold" />
          <h1 className="font-gothic text-6xl sm:text-8xl leading-[0.9] text-white">
            Find 61st Sec Here.
          </h1>
          <p className="text-base sm:text-lg text-white/75 max-w-xl font-slab">
            Search stockists by postcode, radius, or flavour. Launching in {SITE_CONFIG.country} first.
          </p>
        </div>

        {/* Liquid Death Style Locator Filter Toolbar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-[#0D0D0D] border-2 border-white/20 p-5 shadow-[6px_6px_0_rgba(203,161,79,0.2)]">
          <div className="md:col-span-5">
            <label htmlFor="locator-postcode" className="block font-display text-xs uppercase tracking-[0.18em] text-[#CBA14F] mb-1.5">
              POSTCODE OR CITY
            </label>
            <input
              id="locator-postcode"
              type="text"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
              placeholder="Enter postcode or city"
              className="w-full px-3.5 py-2.5 text-sm bg-[#050505] border-2 border-white/20 text-white placeholder:text-white/40 focus:border-[#CBA14F] outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="locator-radius" className="block font-display text-xs uppercase tracking-[0.18em] text-[#CBA14F] mb-1.5">
              RADIUS
            </label>
            <select
              id="locator-radius"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#050505] border-2 border-white/20 text-white focus:border-[#CBA14F] outline-none"
            >
              <option value="5">Within 5 miles</option>
              <option value="15">Within 15 miles</option>
              <option value="25">Within 25 miles</option>
              <option value="50">Within 50 miles</option>
            </select>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="locator-drink" className="block font-display text-xs uppercase tracking-[0.18em] text-[#CBA14F] mb-1.5">
              FILTER BY DRINK
            </label>
            <select
              id="locator-drink"
              value={selectedDrink}
              onChange={(e) => setSelectedDrink(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#050505] border-2 border-white/20 text-white focus:border-[#CBA14F] outline-none"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel: Results or Empty Pre-Launch State */}
          <div className="lg:col-span-5 bg-[#0D0D0D] border-2 border-[#CBA14F]/50 p-6 sm:p-7 flex flex-col justify-between space-y-6">
            {filteredStores.length === 0 ? (
              <div className="space-y-5">
                <p className="font-display text-xs tracking-[0.22em] text-[#8E1F1F] bg-[#CBA14F] inline-block px-2.5 py-1 font-bold">
                  0 LOCATIONS IN {radius} MI
                </p>
                <p className="font-gothic text-4xl uppercase text-white">
                  Not in stores yet.
                </p>
                <p className="text-sm text-white/80 leading-relaxed font-slab">
                  Not in stores yet. The 61st second is coming to {SITE_CONFIG.country} first — join the list and be first to know when nearby fridges stock Batch 1.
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
                  <li key={store.id} className="p-3.5 border-2 border-white/15 bg-black">
                    <p className="font-display text-lg text-white">{store.name}</p>
                    <p className="text-xs text-white/70">
                      {store.address}, {store.city} {store.postcode}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Right Panel: Stylized Watch Radar Map Frame */}
          <div className="relative lg:col-span-7 min-h-[380px] bg-[#080808] border-2 border-white/20 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
            <WatchWatermark
              className="w-72 h-72"
              strokeColor="#CBA14F"
              opacity={0.14}
            />
            <div className="relative z-10 space-y-2 mt-4">
              <p className="font-display text-2xl uppercase text-[#CBA14F] tracking-wider">
                STORE MAP · {SITE_CONFIG.country}
              </p>
              <p className="text-xs text-white/55 max-w-sm">
                Interactive retailer pins go live when our first partners stock Batch 1 of 61st Original, 61st Red, and 61st Frost.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
