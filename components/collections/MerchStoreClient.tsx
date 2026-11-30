// ============================================================
// 61st Sec — Merch Collection Client (§1, §8.3, §15.D)
// Hero carousel, category tabs, OPEN FILTER -> right-side Filter Drawer,
// Sort dropdown, Coming Soon merch category tiles (no invented merch photos or prices).
// ============================================================
'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { MERCH_ITEMS } from '@/data/merch';
import { useSite } from '@/components/providers/SiteProvider';

export function MerchStoreClient() {
  const router = useRouter();
  const { openNotifyModal } = useSite();

  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const catParam = new URLSearchParams(window.location.search).get('category');
      if (catParam) setSelectedCategory(catParam);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const [sortBy, setSortBy] = useState<'featured' | 'az' | 'za'>('featured');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceCap, setPriceCap] = useState(100);
  const [heroIdx, setHeroIdx] = useState(0);

  const heroSlides = [
    {
      kicker: 'BATCH 1 APPAREL & GEAR',
      title: '61ST SEC MERCH — COMING SOON',
      sub: 'Heavyweight tees, hoodies, headwear, and 12oz drinkware stamped with the blackletter wordmark.',
    },
    {
      kicker: 'DEATH TO DROWSY',
      title: 'SIGN UP FOR MERCH DROPS',
      sub: 'No fake stock or placeholder drops. Join the waitlist and get notified the second Batch 1 opens.',
    },
  ];

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    if (slug === 'all') router.replace('/collections/merch-store', { scroll: false });
    else router.replace(`/collections/merch-store?category=${slug}`, { scroll: false });
  };

  const toggleArr = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const filteredItems = useMemo(() => {
    let list = MERCH_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && !item.tags.includes(selectedCategory)) {
        return false;
      }
      if (selectedSizes.length > 0 && !item.sizes.some((s) => selectedSizes.includes(s))) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !item.swatches.some((sw) => selectedColors.includes(sw.name))
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'za') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [selectedCategory, selectedSizes, selectedColors, sortBy]);

  return (
    <>
      {/* Merch Hero Carousel (§15.D) */}
      <section className="relative bg-[#000000] text-[#ffffff] border-b-[3px] border-[#000000]">
        <div className="ld-container py-16 sm:py-24 flex flex-col items-start justify-between gap-6 min-h-[340px]">
          <div className="space-y-4 max-w-[740px]">
            <p className="ld-kicker">{heroSlides[heroIdx].kicker}</p>
            <h1 className="ld-h1-page text-[#ffffff]">{heroSlides[heroIdx].title}</h1>
            <p className="text-[17px] text-[#f4f1ea]/90">{heroSlides[heroIdx].sub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() =>
                openNotifyModal({
                  title: '61ST SEC MERCH DROP LIST',
                  subtitle: 'Get first alert when tees, hoodies, headwear, and drinkware launch.',
                  formType: 'merch',
                })
              }
              className="ld-btn ld-btn-outline-white"
            >
              NOTIFY ME AT LAUNCH
            </button>
            <div className="flex items-center gap-2">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  aria-label={`Merch banner slide ${idx + 1}`}
                  className={`w-8 h-2 border border-[#ffffff] cursor-pointer ${
                    heroIdx === idx ? 'bg-[#c9a227] border-[#c9a227]' : 'bg-transparent'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Tab Row (§15.D) */}
      <div className="bg-[#ffffff] border-b border-[#e5e0d3]">
        <div className="ld-container py-4 flex items-center gap-4 overflow-x-auto">
          {SITE_CONFIG.merchCategories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className={`font-display text-[16px] uppercase tracking-[0.06em] whitespace-nowrap px-3 py-1.5 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#000000] text-[#ffffff] border-[#000000]'
                    : 'bg-[#ffffff] text-[#0a0a0a] border-[#e5e0d3] hover:border-[#000000]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter & Sort Toolbar */}
      <section className="ld-section bg-[#ffffff] text-[#0a0a0a]">
        <div className="ld-container space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-[3px] border-[#000000]">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setFilterOpen(true)}
                className="ld-btn ld-btn-outline h-[44px] px-5 text-[14px]"
              >
                OPEN FILTER
              </button>
              <span className="text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#6b6b6b]">
                {filteredItems.length} Coming Soon {filteredItems.length === 1 ? 'Category' : 'Categories'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="merch-sort" className="text-[13px] font-black uppercase tracking-[0.08em]">
                SORT BY
              </label>
              <select
                id="merch-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'az' | 'za')}
                className="h-[44px] border-2 border-[#000000] bg-[#ffffff] px-3 text-[14px] font-bold"
              >
                <option value="featured">Featured</option>
                <option value="az">Alphabetically, A–Z</option>
                <option value="za">Alphabetically, Z–A</option>
              </select>
            </div>
          </div>

          {/* Grid of Merch Category Tiles (§1 & §8.3: Coming Soon, no invented products/photos) */}
          {filteredItems.length === 0 ? (
            <div className="border-[3px] border-[#000000] bg-[#f4f1ea] p-12 text-center space-y-4">
              <h2 className="ld-h3">NO MERCH DROPS IN THIS FILTER YET</h2>
              <p className="text-[15.5px] text-[#6b6b6b]">
                This category is launching soon with Batch 1 merch. Reset filters or join the drop waitlist.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('all');
                  setSelectedSizes([]);
                  setSelectedColors([]);
                }}
                className="ld-btn ld-btn-black"
              >
                VIEW ALL COMING SOON MERCH
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const dark = item.surface === 'black';
                return (
                  <div
                    key={item.slug}
                    className="border-[3px] border-[#000000] bg-[#ffffff] flex flex-col justify-between"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      className={`relative h-[300px] flex flex-col items-center justify-center p-8 border-b-[3px] border-[#000000] ${
                        dark ? 'bg-[#000000] text-[#ffffff]' : 'bg-[#f4f1ea] text-[#000000]'
                      }`}
                    >
                      <span className="absolute top-3 left-3 bg-[#c9a227] text-[#000000] px-2.5 py-1 text-[11px] font-black tracking-[0.09em] uppercase">
                        {item.status}
                      </span>
                      <img
                        src={dark ? '/images/logo-white.png' : '/images/logo-black.png'}
                        alt={`61st Sec ${item.name}`}
                        className="h-[52px] w-auto min-w-[110px] object-contain"
                      />
                      <span className="mt-4 text-[12px] font-black uppercase tracking-[0.2em] opacity-75">
                        {item.category}
                      </span>
                    </Link>

                    <div className="p-6 space-y-4">
                      <div className="space-y-1">
                        <Link href={`/products/${item.slug}`} className="hover:text-[#c9a227]">
                          <h2 className="ld-h3">{item.name}</h2>
                        </Link>
                        <p className="text-[14px] font-bold text-[#6b6b6b]">
                          {item.priceLabel} · Announced at launch
                        </p>
                      </div>

                      {/* Swatches */}
                      <div className="flex items-center gap-2">
                        {item.swatches.map((sw) => (
                          <span
                            key={sw.name}
                            title={sw.name}
                            className="swatch-dot w-5 h-5 border-2 border-[#000000] inline-block"
                            style={{ backgroundColor: sw.hex }}
                          />
                        ))}
                      </div>

                      <div className="flex flex-col gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            openNotifyModal({
                              title: `NOTIFY ME: ${item.name.toUpperCase()}`,
                              subtitle: 'Be first to know when this merch category launches.',
                              formType: 'merch',
                              productSlug: item.slug,
                            })
                          }
                          className="ld-btn ld-btn-outline w-full h-[46px] text-[14px]"
                        >
                          NOTIFY ME WHEN AVAILABLE
                        </button>
                        <Link
                          href={`/products/${item.slug}`}
                          className="text-center text-[12.5px] font-bold uppercase tracking-[0.08em] underline hover:text-[#c9a227]"
                        >
                          VIEW TEMPLATE DETAILS
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Right-Side Filter Drawer (§15.D) */}
      {filterOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Merch Filter Drawer"
        >
          <div
            className="fixed inset-0 bg-[#000000]/65"
            onClick={() => setFilterOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full sm:w-[390px] bg-[#ffffff] text-[#0a0a0a] h-full border-l-[3px] border-[#000000] flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-7">
              <div className="flex items-center justify-between border-b-[3px] border-[#000000] pb-4">
                <h2 className="font-display text-[28px] leading-none uppercase">FILTER</h2>
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  aria-label="Close filter drawer"
                  className="w-10 h-10 border-2 border-[#000000] flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Sort By Radios */}
              <div className="space-y-2.5">
                <p className="text-[12.5px] font-black uppercase tracking-[0.14em]">SORT BY</p>
                {[
                  { val: 'featured' as const, label: 'Featured' },
                  { val: 'az' as const, label: 'Alphabetically, A–Z' },
                  { val: 'za' as const, label: 'Alphabetically, Z–A' },
                ].map((opt) => (
                  <label key={opt.val} className="flex items-center gap-3 text-[14.5px] cursor-pointer">
                    <input
                      type="radio"
                      name="drawer-sort"
                      checked={sortBy === opt.val}
                      onChange={() => setSortBy(opt.val)}
                      className="accent-[#000000]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>

              {/* Shop by Price Slider (Placeholder) */}
              <div className="space-y-2">
                <p className="text-[12.5px] font-black uppercase tracking-[0.14em]">
                  SHOP BY PRICE ([[PRICE]])
                </p>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={priceCap}
                  onChange={(e) => setPriceCap(Number(e.target.value))}
                  aria-label="Price filter range"
                  className="w-full accent-[#000000]"
                />
                <p className="text-[12.5px] text-[#6b6b6b]">
                  Prices announced at merch launch.
                </p>
              </div>

              {/* Shop by Size */}
              <div className="space-y-2.5">
                <p className="text-[12.5px] font-black uppercase tracking-[0.14em]">SHOP BY SIZE</p>
                <div className="flex flex-wrap gap-2">
                  {['S', 'M', 'L', 'XL', 'XXL', 'ONE SIZE'].map((size) => {
                    const active = selectedSizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => toggleArr(selectedSizes, size, setSelectedSizes)}
                        className={`px-3 py-2 border text-[13px] font-bold uppercase cursor-pointer ${
                          active
                            ? 'bg-[#000000] text-[#ffffff] border-[#000000]'
                            : 'bg-[#ffffff] text-[#000000] border-[#000000]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shop by Color */}
              <div className="space-y-2.5">
                <p className="text-[12.5px] font-black uppercase tracking-[0.14em]">SHOP BY COLOR</p>
                <div className="flex flex-wrap gap-2">
                  {['Black', 'White', 'Gold', 'Paper'].map((col) => {
                    const active = selectedColors.includes(col);
                    return (
                      <button
                        key={col}
                        type="button"
                        onClick={() => toggleArr(selectedColors, col, setSelectedColors)}
                        className={`px-3 py-2 border text-[13px] font-bold uppercase cursor-pointer ${
                          active
                            ? 'bg-[#000000] text-[#ffffff] border-[#000000]'
                            : 'bg-[#ffffff] text-[#000000] border-[#000000]'
                        }`}
                      >
                        {col}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-6 border-t-[3px] border-[#000000] flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedSizes([]);
                  setSelectedColors([]);
                  setSortBy('featured');
                }}
                className="ld-btn ld-btn-outline flex-1 h-[48px]"
              >
                RESET
              </button>
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                className="ld-btn ld-btn-black flex-1 h-[48px]"
              >
                APPLY
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
