// ============================================================
// 61st Sec — Merch Category Showcase (Coming Soon Only — §1, §8.3, §15.D)
// No merch products, prices, or merch photography supplied; honest Coming Soon templates.
// ============================================================

import { PLACEHOLDERS } from '@/lib/site-config';

export interface MerchCategoryItem {
  slug: string;
  name: string;
  category: string;
  tags: string[];
  description: string;
  details: string[];
  swatches: { name: string; hex: string }[];
  sizes: string[];
  price: number | null;
  priceLabel: string;
  surface: 'black' | 'paper';
  status: 'COMING SOON';
}

export const MERCH_ITEMS: MerchCategoryItem[] = [
  {
    slug: 'merch-tees',
    name: '61st Sec Heavyweight Tees',
    category: 'tees',
    tags: ['all', 'tees', 'best-sellers', 'newest-drops'],
    description:
      'Official 61st Sec graphic tees featuring the blackletter wordmark. First batch drops alongside the sparkling energy launch.',
    details: [
      'Category: Heavyweight Cotton Tees',
      'Status: Coming Soon — Join the waitlist to be notified at launch',
      `Pricing: ${PLACEHOLDERS.PRICE} (Announced at launch)`,
    ],
    swatches: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#ffffff' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: null,
    priceLabel: PLACEHOLDERS.PRICE,
    surface: 'black',
    status: 'COMING SOON',
  },
  {
    slug: 'merch-hoodies',
    name: '61st Sec Hoodies & Sweatshirts',
    category: 'sweatshirts',
    tags: ['all', 'sweatshirts', 'newest-drops', 'best-sellers'],
    description:
      'Oversized fleece hoodies and crewnecks stamped with the 61st Sec wordmark. Built for late nights after the 60th second.',
    details: [
      'Category: Hoodies & Sweatshirts',
      'Status: Coming Soon — Notify Me when Batch 1 opens',
      `Pricing: ${PLACEHOLDERS.PRICE} (Announced at launch)`,
    ],
    swatches: [
      { name: 'Black', hex: '#000000' },
      { name: 'Gold', hex: '#c9a227' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: null,
    priceLabel: PLACEHOLDERS.PRICE,
    surface: 'paper',
    status: 'COMING SOON',
  },
  {
    slug: 'merch-headwear',
    name: '61st Sec Headwear',
    category: 'hats',
    tags: ['all', 'hats', 'best-sellers'],
    description:
      'Structured caps and beanies embroidered with the 61st Sec wordmark. Zero plastic gimmicks, just clean death-to-drowsy headwear.',
    details: [
      'Category: Hats & Headwear',
      'Status: Coming Soon — Notify Me when Batch 1 opens',
      `Pricing: ${PLACEHOLDERS.PRICE} (Announced at launch)`,
    ],
    swatches: [
      { name: 'Black', hex: '#000000' },
      { name: 'Paper', hex: '#f4f1ea' },
    ],
    sizes: ['ONE SIZE'],
    price: null,
    priceLabel: PLACEHOLDERS.PRICE,
    surface: 'black',
    status: 'COMING SOON',
  },
  {
    slug: 'merch-drinkware',
    name: '61st Sec Drinkware',
    category: 'drinkware',
    tags: ['all', 'drinkware', 'lifestyle'],
    description:
      'Insulated vessels and koozies engineered to keep 12 fl oz (355 ml) cans ice-cold past the 61st second.',
    details: [
      'Category: Drinkware',
      'Status: Coming Soon — Notify Me when Batch 1 opens',
      `Pricing: ${PLACEHOLDERS.PRICE} (Announced at launch)`,
    ],
    swatches: [
      { name: 'Black', hex: '#000000' },
      { name: 'Gold', hex: '#c9a227' },
    ],
    sizes: ['12 OZ'],
    price: null,
    priceLabel: PLACEHOLDERS.PRICE,
    surface: 'paper',
    status: 'COMING SOON',
  },
  {
    slug: 'merch-accessories',
    name: '61st Sec Accessories & Lifestyle',
    category: 'lifestyle',
    tags: ['all', 'lifestyle', 'bottoms', 'collabs', 'last-chance'],
    description:
      'Everyday accessories, stickers, and limited Country Club gear. Dropping soon alongside our flagship beverages.',
    details: [
      'Category: Accessories & Lifestyle',
      'Status: Coming Soon — Notify Me when Batch 1 opens',
      `Pricing: ${PLACEHOLDERS.PRICE} (Announced at launch)`,
    ],
    swatches: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#ffffff' },
    ],
    sizes: ['ONE SIZE'],
    price: null,
    priceLabel: PLACEHOLDERS.PRICE,
    surface: 'black',
    status: 'COMING SOON',
  },
];

export function getMerchBySlug(slug: string): MerchCategoryItem | undefined {
  return MERCH_ITEMS.find((item) => item.slug === slug);
}
