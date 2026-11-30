// ============================================================
// 61st Sec — Reusable Merch Product Template (§8.3, §15.D, F1, §7 Mobile)
// Zero [[PRICE]] tokens rendered; Coming Soon state with Notify Me + Zoom modal.
// ============================================================
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { MerchCategoryItem } from '@/data/merch';
import { useSite } from '@/components/providers/SiteProvider';

export function MerchPdpClient({ item }: { item: MerchCategoryItem }) {
  const { openNotifyModal } = useSite();
  const [activeThumb, setActiveThumb] = useState<'dark' | 'light'>(
    item.surface === 'black' ? 'dark' : 'light'
  );
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'description' | 'details'>('description');
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  const previewDark = activeThumb === 'dark';

  return (
    <section className="bg-[#ffffff] text-[#0a0a0a]">
      {/* Breadcrumb */}
      <div className="ld-container py-5 border-b border-[#e5e0d3] text-[13px] font-bold uppercase tracking-[0.06em] text-[#6b6b6b]">
        <Link href="/" className="hover:text-[#000000]">Home</Link> ›{' '}
        <Link href="/collections/merch-store" className="hover:text-[#000000]">Merch</Link> ›{' '}
        <span className="text-[#000000]">{item.name}</span>
      </div>

      <div className="ld-container py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Vertical Thumbnail Strip + Large Image with Zoom Icon */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          <div className="flex sm:flex-col gap-3">
            {(['dark', 'light'] as const).map((variant) => (
              <button
                key={variant}
                type="button"
                onClick={() => setActiveThumb(variant)}
                aria-label={`Preview ${variant} finish`}
                className={`w-20 h-24 p-2 flex items-center justify-center cursor-pointer ${
                  variant === 'dark' ? 'bg-[#000000]' : 'bg-[#f4f1ea]'
                } ${
                  activeThumb === variant
                    ? 'border-[3px] border-[#c9a227]'
                    : 'border border-[#000000]'
                }`}
              >
                <picture>
                  <source
                    srcSet={variant === 'dark' ? '/images/logo-white-300.webp' : '/images/logo-black-300.webp'}
                    type="image/webp"
                  />
                  <img
                    src={variant === 'dark' ? '/images/logo-white.png' : '/images/logo-black.png'}
                    alt=""
                    width={300}
                    height={90}
                    className="w-full h-auto object-contain"
                  />
                </picture>
              </button>
            ))}
          </div>

          <div
            className={`relative flex-1 min-h-[380px] sm:min-h-[540px] border-[3px] border-[#000000] flex flex-col items-center justify-center p-10 ${
              previewDark ? 'bg-[#000000] text-[#ffffff]' : 'bg-[#f4f1ea] text-[#000000]'
            }`}
          >
            <span className="absolute top-4 left-4 bg-[#c9a227] text-[#000000] px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em]">
              {item.status}
            </span>
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Zoom merch preview"
              className="absolute top-4 right-4 w-11 h-11 bg-[#ffffff] text-[#000000] border-2 border-[#000000] flex items-center justify-center hover:bg-[#c9a227] cursor-pointer"
            >
              ⊕
            </button>
            <picture>
              <source
                srcSet={previewDark ? '/images/logo-white-300.webp' : '/images/logo-black-300.webp'}
                type="image/webp"
              />
              <img
                src={previewDark ? '/images/logo-white.png' : '/images/logo-black.png'}
                alt={`61st Sec ${item.name}`}
                width={300}
                height={90}
                className="h-[72px] w-auto min-w-[110px] object-contain"
              />
            </picture>
            <p className="mt-4 text-[13px] font-black uppercase tracking-[0.18em] opacity-75">
              Batch 1 Merch Preview — Coming Soon
            </p>
          </div>
        </div>

        {/* Right: Name, Status (F1: no price element when null), Size Selector, NOTIFY ME, Tabs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <p className="ld-kicker">61ST SEC MERCH · COMING SOON</p>
            <h1 className="ld-h1-page text-[44px]">{item.name}</h1>
            {item.price !== null ? (
              <p className="font-display text-[26px] text-[#000000]">${item.price.toFixed(2)}</p>
            ) : (
              <p className="text-[14.5px] font-bold uppercase tracking-[0.08em] text-[#6b6b6b]">
                Coming Soon — Join waitlist for drop alert
              </p>
            )}
          </div>

          {/* Size Selector (Coming Soon / struck-through state per §15.D) */}
          <div className="space-y-2.5">
            <p className="text-[12.5px] font-black uppercase tracking-[0.14em]">
              SIZE (COMING SOON)
            </p>
            <div className="flex flex-wrap gap-2">
              {item.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[56px] min-h-[44px] px-3 border text-[13px] font-bold uppercase line-through cursor-pointer ${
                    selectedSize === size
                      ? 'border-[#000000] bg-[#f4f1ea] text-[#000000]'
                      : 'border-[#e5e0d3] text-[#6b6b6b]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Honest Coming Soon CTA + NOTIFY ME */}
          <div className="space-y-3 pt-2">
            <button
              type="button"
              disabled
              className="ld-btn ld-btn-outline w-full"
            >
              COMING SOON
            </button>
            <button
              type="button"
              onClick={() =>
                openNotifyModal({
                  title: `NOTIFY ME: ${item.name.toUpperCase()}`,
                  subtitle: 'Join the Merch drop list to hear first when this item launches.',
                  formType: 'merch',
                  productSlug: item.slug,
                })
              }
              className="ld-btn ld-btn-black w-full"
            >
              NOTIFY ME WHEN AVAILABLE
            </button>
          </div>

          {/* DESCRIPTION / DETAILS Tabs (§15.D) */}
          <div className="border-t-[3px] border-[#000000] pt-4 space-y-4">
            <div className="flex gap-6 border-b border-[#e5e0d3]">
              {(['description', 'details'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 min-h-[44px] font-display text-[18px] uppercase tracking-[0.06em] border-b-[3px] transition-colors cursor-pointer ${
                    activeTab === tab
                      ? 'border-[#000000] text-[#000000]'
                      : 'border-transparent text-[#6b6b6b]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'description' ? (
              <p className="text-[15.5px] leading-[1.55] text-[#151515]">
                {item.description}
              </p>
            ) : (
              <ul className="space-y-2 text-[14.5px] text-[#151515]">
                {item.details.map((detail) => (
                  <li key={detail}>• {detail}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#000000]/85 flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed merch preview"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-w-[780px] w-full bg-[#000000] border-[3px] border-[#ffffff] p-12 text-center space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom preview"
              className="absolute top-4 right-4 w-11 h-11 bg-[#ffffff] text-[#000000] flex items-center justify-center font-bold cursor-pointer hover:bg-[#c9a227]"
            >
              ✕
            </button>
            <picture>
              <source srcSet="/images/logo-white.webp" type="image/webp" />
              <img
                src="/images/logo-white.png"
                alt={`61st Sec ${item.name} zoomed preview`}
                width={900}
                height={277}
                className="max-h-[160px] w-auto mx-auto object-contain"
              />
            </picture>
            <p className="text-[14px] uppercase tracking-[0.14em] text-[#f4f1ea]">
              {item.name} — Coming Soon
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
