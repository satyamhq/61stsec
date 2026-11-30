// ============================================================
// 61st Sec — The Exact 4 Sparkling Energy Flavours (§1A, §2, §16.5)
// Single source of truth for names, flavour notes, colours, images & claims.
// ============================================================

import { PLACEHOLDERS, SITE_CONFIG } from '@/lib/site-config';

export interface BeverageProduct {
  id: string;
  slug: string;
  name: string;
  flavourNote: string;
  canSubLine: string;
  badge: string | null;
  canBadges: string[];
  image: string;
  webp: string;
  alt: string;
  colors: {
    primary: string;
    secondary: string;
    surface: string;
    textOnSurface: string;
  };
  price: number | null;
  packPrice: number | null;
  subscribeDiscount: string | null;
  amazonUrl: string;
  nutrition: string;
}

export const PRODUCTS: BeverageProduct[] = [
  {
    id: 'blood-zero',
    slug: 'blood-zero',
    name: 'Blood Zero',
    flavourNote: 'Raspberry Cream',
    canSubLine: 'Raspberry/Cream Flavored Energy Drink',
    badge: 'LIMITED EDITION',
    canBadges: [],
    image: '/images/blood-zero.png',
    webp: '/images/blood-zero.webp',
    alt: '61st Sec Blood Zero — Sparkling Energy, Raspberry Cream, 12 fl oz can',
    colors: {
      primary: '#e2231a',
      secondary: '#4a1b7a',
      surface: '#e2231a',
      textOnSurface: '#ffffff',
    },
    price: null,
    packPrice: null,
    subscribeDiscount: null,
    amazonUrl: PLACEHOLDERS.AMAZON_URL,
    nutrition: PLACEHOLDERS.NUTRITION,
  },
  {
    id: 'tropical-terror',
    slug: 'tropical-terror',
    name: 'Tropical Terror',
    flavourNote: 'Clean-Tasting Piña Colada Flavor',
    canSubLine: 'The Easy-Drinking Energy Drink',
    badge: null,
    canBadges: ['NOW MORE DELICIOUS', '0 SUGAR'],
    image: '/images/tropical-terror.png',
    webp: '/images/tropical-terror.webp',
    alt: '61st Sec Tropical Terror — Sparkling Energy, Clean-Tasting Piña Colada Flavor, 12 fl oz can',
    colors: {
      primary: '#2456c8',
      secondary: '#57b6e5',
      surface: '#2456c8',
      textOnSurface: '#ffffff',
    },
    price: null,
    packPrice: null,
    subscribeDiscount: null,
    amazonUrl: PLACEHOLDERS.AMAZON_URL,
    nutrition: PLACEHOLDERS.NUTRITION,
  },
  {
    id: 'subliminal-lime',
    slug: 'subliminal-lime',
    name: 'Subliminal Lime',
    flavourNote: 'Lemon Lime Flavors',
    canSubLine: 'The Easy-Drinking Energy Drink',
    badge: null,
    canBadges: [],
    image: '/images/subliminal-lime.png',
    webp: '/images/subliminal-lime.webp',
    alt: '61st Sec Subliminal Lime — Sparkling Energy, Lemon Lime Flavors, 12 fl oz can',
    colors: {
      primary: '#3fae2a',
      secondary: '#14532d',
      surface: '#14532d',
      textOnSurface: '#ffffff',
    },
    price: null,
    packPrice: null,
    subscribeDiscount: null,
    amazonUrl: PLACEHOLDERS.AMAZON_URL,
    nutrition: PLACEHOLDERS.NUTRITION,
  },
  {
    id: 'orange-horror',
    slug: 'orange-horror',
    name: 'Orange Horror',
    flavourNote: 'Orange Flavor with a Hint of Orange Cream',
    canSubLine: 'The Easy-Drinking Energy Drink',
    badge: null,
    canBadges: ['NOW MORE DELICIOUS', '0 SUGAR'],
    image: '/images/orange-horror.png',
    webp: '/images/orange-horror.webp',
    alt: '61st Sec Orange Horror — Sparkling Energy, Orange Flavor with a Hint of Orange Cream, 12 fl oz can',
    colors: {
      primary: '#f58220',
      secondary: '#1b2a6b',
      surface: '#1b2a6b',
      textOnSurface: '#ffffff',
    },
    price: null,
    packPrice: null,
    subscribeDiscount: null,
    amazonUrl: PLACEHOLDERS.AMAZON_URL,
    nutrition: PLACEHOLDERS.NUTRITION,
  },
];

export function getProductBySlug(slug: string): BeverageProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductClaims(product: BeverageProduct): string[] {
  return [
    `${product.flavourNote} (${product.canSubLine})`,
    ...SITE_CONFIG.sharedClaims,
  ];
}

export function formatPriceToken(price: number | null): string {
  return price !== null ? `$${price.toFixed(2)}` : PLACEHOLDERS.PRICE;
}
