// ============================================================
// 61st Sec — Category-Representative Merch Visual Block (§8A & F9)
// Renders a category-labelled graphic card with minimal garment/gear geometry —
// never reuses the 61st Sec wordmark logo as fake product photography.
// ============================================================

import type { MerchCategoryItem } from '@/data/merch';

const CATEGORY_SHORT_LABEL: Record<string, string> = {
  'merch-tees': 'TEES',
  'merch-hoodies': 'HOODIES',
  'merch-headwear': 'HEADWEAR',
  'merch-drinkware': 'DRINKWARE',
  'merch-accessories': 'ACCESSORIES',
};

function CategoryGlyph({ slug }: { slug: string }) {
  switch (slug) {
    case 'merch-tees':
      return (
        <path d="M9 4l-4 3v5h3v8h8v-8h3V7l-4-3c-.8 1.2-2 1.8-3 1.8S9.8 5.2 9 4z" />
      );
    case 'merch-hoodies':
      return (
        <path d="M9 5a3 3 0 0 1 6 0l4 3v6h-3v6H8v-6H5V8l4-3zm1 0a2 2 0 0 0 4 0" />
      );
    case 'merch-headwear':
      return (
        <path d="M5 13a7 7 0 0 1 14 0v2H5v-2zm0 2h16v2.5c-2.5.8-5.2 1-8 1s-5.5-.2-8-1V15z" />
      );
    case 'merch-drinkware':
      return (
        <path d="M7 4h10l-1.2 15.5a1 1 0 0 1-1 .9H9.2a1 1 0 0 1-1-.9L7 4zm-1 0h12" />
      );
    default:
      return (
        <path d="M12 3l2.6 5.4L20.5 9l-4.3 4.2 1 5.8L12 16.2 6.8 19l1-5.8L3.5 9l5.9-.6L12 3z" />
      );
  }
}

export function MerchCategoryGraphic({
  item,
  dark,
  size = 'card',
}: {
  item: MerchCategoryItem;
  dark: boolean;
  size?: 'card' | 'pdp' | 'thumb' | 'upsell';
}) {
  const shortLabel = CATEGORY_SHORT_LABEL[item.slug] || item.category.toUpperCase();
  const accentColor = item.swatches.find((s) => s.hex.toLowerCase() === '#c9a227')?.hex || '#c9a227';

  if (size === 'thumb') {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-1 select-none ${
          dark ? 'bg-[#0a0a0a] text-[#ffffff]' : 'bg-[#f4f1ea] text-[#0a0a0a]'
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        >
          <CategoryGlyph slug={item.slug} />
        </svg>
        <span className="text-[9px] font-black tracking-[0.12em] uppercase">{shortLabel}</span>
      </div>
    );
  }

  const iconBoxClass =
    size === 'pdp' ? 'w-16 h-16 sm:w-20 sm:h-20' : size === 'upsell' ? 'w-8 h-8' : 'w-11 h-11';
  const titleClass =
    size === 'pdp'
      ? 'font-display text-[36px] sm:text-[48px] leading-[0.94] tracking-[0.02em]'
      : size === 'upsell'
        ? 'font-display text-[17px] leading-none tracking-[0.04em]'
        : 'font-display text-[28px] leading-[0.95] tracking-[0.02em]';

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center text-center select-none ${
        dark ? 'bg-[#0a0a0a] text-[#ffffff]' : 'bg-[#f4f1ea] text-[#0a0a0a]'
      } ${size === 'upsell' ? 'p-3' : 'p-6'}`}
    >
      <div
        className="w-12 h-1 mb-3"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`${iconBoxClass} opacity-85 mb-2`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <CategoryGlyph slug={item.slug} />
      </svg>
      <p className={titleClass}>{shortLabel}</p>
      {size !== 'upsell' && (
        <p className="mt-2 text-[11px] font-black uppercase tracking-[0.2em] opacity-70">
          {item.category}
        </p>
      )}
    </div>
  );
}
