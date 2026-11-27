// ============================================================
// 61st Sec — Products Data (Single Source of Truth)
// Exactly 3 drinks. All Out of Stock (stock = 0).
// ============================================================

export interface ProductImage {
  id: string;
  src: string;
  alt: string;
  label: string;
}

export interface Product {
  id: 'original' | 'red' | 'frost';
  slug: string;
  name: string;
  shortName: string;
  style: string;
  colourway: {
    name: string;
    canBg: string;
    canText: string;
    accent: string;
    badgeBg: string;
  };
  abv: '0.0%';
  stock: 0;
  price: number | null; // null / [[PRICE]] until owner supplies
  pricePlaceholder: '[[PRICE]]';
  heroHeadline: string;
  description: string;
  tastingNotes: string[];
  tileImage: ProductImage;
  gallery: ProductImage[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'original',
    slug: '61st-original',
    name: '61st Original',
    shortName: 'ORIGINAL',
    style: 'Classic Lager-Style Non-Alcoholic Beer',
    colourway: {
      name: 'Matte Black & Gold',
      canBg: '#111111',
      canText: '#C9A227',
      accent: '#C9A227',
      badgeBg: '#1C1A12',
    },
    abv: '0.0%',
    stock: 0,
    price: null,
    pricePlaceholder: '[[PRICE]]',
    heroHeadline: 'MEET THE ORIGINAL 61 SECONDS.',
    description:
      'The classic. Crisp lager-style non-alcoholic beer, brewed to taste like the real thing — because it is the real thing, minus the alcohol.',
    tastingNotes: [
      'Crisp lager-style finish',
      '0.0% alcohol, brewed for anytime',
      'Tallboy aluminium can',
    ],
    tileImage: {
      id: 'IMG-28',
      src: '/images/img-28-tile-original.webp',
      alt: '61st Original non-alcoholic beer can close-up with gold sparks and foam',
      label: '61st Original',
    },
    gallery: [
      {
        id: 'IMG-05',
        src: '/images/img-05-can-original-front.webp',
        alt: '61st Original non-alcoholic beer tallboy can front render in matte black and gold',
        label: 'Front Render',
      },
      {
        id: 'IMG-08',
        src: '/images/img-08-can-original-3q.webp',
        alt: '61st Original non-alcoholic beer can three-quarter view with cold condensation',
        label: '3/4 Condensation',
      },
      {
        id: 'IMG-11',
        src: '/images/img-11-can-original-hand.webp',
        alt: 'Hand holding a cold 61st Original non-alcoholic beer can raised in a toast',
        label: 'In-Hand Lifestyle',
      },
      {
        id: 'IMG-14',
        src: '/images/img-14-can-original-pack.webp',
        alt: 'Six-pack carrier of 61st Original non-alcoholic beer tallboy cans',
        label: '6-Pack Carrier',
      },
      {
        id: 'IMG-17',
        src: '/images/img-17-can-original-splash.webp',
        alt: '61st Original non-alcoholic beer can bursting through golden beer splash and foam',
        label: 'Flavour Splash',
      },
    ],
  },
  {
    id: 'red',
    slug: '61st-red',
    name: '61st Red',
    shortName: 'RED',
    style: 'Red / Amber-Style Non-Alcoholic Beer',
    colourway: {
      name: 'Deep Red & Black',
      canBg: '#8E1F1F',
      canText: '#111111',
      accent: '#8E1F1F',
      badgeBg: '#261111',
    },
    abv: '0.0%',
    stock: 0,
    price: null,
    pricePlaceholder: '[[PRICE]]',
    heroHeadline: 'RED, LIKE THE LAST SECOND SHOULD BE.',
    description:
      'The deeper one. Amber-red, malty, a little bolder — the flavour you save for the last second.',
    tastingNotes: [
      'Amber-red, malty character',
      '0.0% alcohol, brewed for anytime',
      'Tallboy aluminium can',
    ],
    tileImage: {
      id: 'IMG-29',
      src: '/images/img-29-tile-red.webp',
      alt: '61st Red non-alcoholic beer can close-up with deep amber-red splash',
      label: '61st Red',
    },
    gallery: [
      {
        id: 'IMG-06',
        src: '/images/img-06-can-red-front.webp',
        alt: '61st Red non-alcoholic beer tallboy can front render in deep red and black',
        label: 'Front Render',
      },
      {
        id: 'IMG-09',
        src: '/images/img-09-can-red-3q.webp',
        alt: '61st Red non-alcoholic beer can three-quarter view with cold condensation',
        label: '3/4 Condensation',
      },
      {
        id: 'IMG-12',
        src: '/images/img-12-can-red-hand.webp',
        alt: 'Hand holding a cold 61st Red non-alcoholic beer can raised in a toast',
        label: 'In-Hand Lifestyle',
      },
      {
        id: 'IMG-15',
        src: '/images/img-15-can-red-pack.webp',
        alt: 'Six-pack carrier of 61st Red non-alcoholic beer tallboy cans',
        label: '6-Pack Carrier',
      },
      {
        id: 'IMG-18',
        src: '/images/img-18-can-red-splash.webp',
        alt: '61st Red non-alcoholic beer can bursting through deep amber-red beer splash',
        label: 'Flavour Splash',
      },
    ],
  },
  {
    id: 'frost',
    slug: '61st-frost',
    name: '61st Frost',
    shortName: 'FROST',
    style: 'Crisp Ice / Wheat-Style Non-Alcoholic Beer',
    colourway: {
      name: 'Ice Teal, Silver & Black',
      canBg: '#2E7E86',
      canText: '#111111',
      accent: '#2E7E86',
      badgeBg: '#102224',
    },
    abv: '0.0%',
    stock: 0,
    price: null,
    pricePlaceholder: '[[PRICE]]',
    heroHeadline: 'FROST SO COLD IT STOPPED TIME.',
    description:
      'The cold one. Ice-crisp and extra refreshing, brewed to be drunk straight from the freezer-cold can.',
    tastingNotes: [
      'Ice-crisp wheat-style refreshment',
      '0.0% alcohol, brewed for anytime',
      'Tallboy aluminium can',
    ],
    tileImage: {
      id: 'IMG-30',
      src: '/images/img-30-tile-frost.webp',
      alt: '61st Frost non-alcoholic beer can close-up with frost and cracked ice',
      label: '61st Frost',
    },
    gallery: [
      {
        id: 'IMG-07',
        src: '/images/img-07-can-frost-front.webp',
        alt: '61st Frost non-alcoholic beer tallboy can front render in ice teal and silver',
        label: 'Front Render',
      },
      {
        id: 'IMG-10',
        src: '/images/img-10-can-frost-3q.webp',
        alt: '61st Frost non-alcoholic beer can three-quarter view with cold condensation and ice',
        label: '3/4 Condensation',
      },
      {
        id: 'IMG-13',
        src: '/images/img-13-can-frost-hand.webp',
        alt: 'Hand holding a cold 61st Frost non-alcoholic beer can raised in a toast',
        label: 'In-Hand Lifestyle',
      },
      {
        id: 'IMG-16',
        src: '/images/img-16-can-frost-pack.webp',
        alt: 'Six-pack carrier of 61st Frost non-alcoholic beer tallboy cans',
        label: '6-Pack Carrier',
      },
      {
        id: 'IMG-19',
        src: '/images/img-19-can-frost-splash.webp',
        alt: '61st Frost non-alcoholic beer can bursting through pale icy beer splash and cracked ice',
        label: 'Flavour Splash',
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getOtherProducts(slug: string): Product[] {
  return PRODUCTS.filter((p) => p.slug !== slug);
}
