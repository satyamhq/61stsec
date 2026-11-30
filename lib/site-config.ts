// ============================================================
// 61st Sec — Central Site Configuration (§1, §15, §16)
// Single source of truth for brand facts, socials, flags & placeholders.
// ============================================================

export interface SocialLink {
  id: 'instagram' | 'linkedin';
  label: string;
  handle: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: 'beverages' | 'merch';
}

const rawEnvSiteUrl = (process.env.NEXT_PUBLIC_APP_URL || '').trim();
const resolvedSiteUrl =
  rawEnvSiteUrl && !/localhost|127\.0\.0\.1/i.test(rawEnvSiteUrl)
    ? rawEnvSiteUrl.replace(/\/$/, '')
    : 'https://61stsec.com';

export const PLACEHOLDERS = {
  PRICE: '[[PRICE]]',
  SUBSCRIBE_DISCOUNT: '[[SUBSCRIBE_DISCOUNT]]',
  NUTRITION: '[[NUTRITION]]',
  AMAZON_URL: '[[AMAZON_URL]]',
  FREE_SHIPPING_THRESHOLD: '[[FREE_SHIPPING_THRESHOLD]]',
} as const;

export const SITE_CONFIG = {
  brandName: '61st Sec',
  brandSlug: '61stsec',
  siteUrl: resolvedSiteUrl,
  category: 'Sparkling Energy Drink',
  tagline: 'The Easy-Drinking Energy Drink',
  canSlogan: 'DEATH TO DROWSY',
  canSize: '12 FL. OZ. (355 ML)',
  canSizeShort: '12 OZ',
  email: 'drink@61stsec.com',

  // §16.2: Toggle to true to switch Beverage PDPs from Amazon/Store Locator (§15.C)
  // to on-site pack/subscribe/Add-to-Cart (§9). Default is false (§15.C).
  BEVERAGE_ONSITE_SALES: false,

  // §15.H & §16.3: Inter-section marquee ticker stays OFF by default.
  SHOW_INTERSECTION_MARQUEE: false,

  // §15.D: Omit free-shipping progress bar until a real threshold is supplied.
  freeShippingThreshold: null as number | null,

  caffeineNote:
    'Contains caffeine (100mg per can). Not recommended for children or people sensitive to caffeine.',
  kosherNote: 'Certified Kosher OU',
  varianceNote: 'Packaging & Formula May Vary',

  sharedDescription:
    "61st Sec Energy is the easy-drinking energy drink. With just 5 calories, unextreme caffeine (100mg), zero sugar, and a clean refreshing taste, it's the one energy drink for days when you want more than one energy drink.",

  sharedClaims: [
    '5 calories',
    'Unextreme Caffeine (100mg) = 1 Coffee',
    'Zero Sugar',
    'Boosts Metabolism',
    'Essential Vitamins + L-Theanine',
    'No Corn Syrup. No Aspartame.',
    'No Artificial Colors or Dyes',
    'Co-Formulated by Board-Certified Surgeon Dr. Darshan Shah, MD',
    'Certified Kosher OU',
    'Packaging & Formula May Vary',
  ],

  // §1 & §11: ONLY Instagram and LinkedIn, defined once here.
  socials: {
    instagram: {
      id: 'instagram',
      label: 'Instagram',
      handle: '@61stsec',
      href: 'https://www.instagram.com/61stsec',
    },
    linkedin: {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: '61stsec',
      href: 'https://www.linkedin.com/company/61stsec/',
    },
  } as Record<'instagram' | 'linkedin', SocialLink>,

  // §15.A & §16.3: Six nav links, centred, active turns gold.
  navLinks: [
    { label: 'Beverages', href: '/collections/beverages', dropdown: 'beverages' },
    { label: 'Merch', href: '/collections/merch-store', dropdown: 'merch' },
    { label: 'Store Locator', href: '/pages/where-to-buy' },
    { label: 'Country Club', href: '/pages/country-club' },
    { label: 'About', href: '/pages/manifesto' },
    { label: 'Timewaster 5000', href: '/pages/timewaster-5000' },
  ] as NavItem[],

  // §15.A: Merch dropdown categories.
  merchCategories: [
    { label: 'Shop All', slug: 'all' },
    { label: 'Best Sellers', slug: 'best-sellers' },
    { label: 'Newest Drops', slug: 'newest-drops' },
    { label: 'Drinkware', slug: 'drinkware' },
    { label: 'Tees', slug: 'tees' },
    { label: 'Sweatshirts', slug: 'sweatshirts' },
    { label: 'Bottoms', slug: 'bottoms' },
    { label: 'Hats', slug: 'hats' },
    { label: 'Lifestyle', slug: 'lifestyle' },
    { label: 'Collabs', slug: 'collabs' },
    { label: 'Last Chance', slug: 'last-chance' },
  ],

  // §15.F & §16.4: Two footer columns (INFORMATION & COMPANY).
  footerInformation: [
    { label: 'Where To Buy', href: '/pages/where-to-buy' },
    { label: 'Contact Us', href: '/pages/summon-us' },
    { label: 'Merch Returns & Exchanges', href: '/pages/returns' },
    { label: 'Shipping', href: '/pages/shipping' },
  ],

  footerCompany: [
    { label: 'Timewaster 5000', href: '/pages/timewaster-5000' },
    { label: 'Country Club', href: '/pages/country-club' },
    { label: 'Death to Plastic', href: '/pages/death-to-plastic' },
    { label: 'FAQ', href: '/pages/faq' },
    { label: 'Careers', href: '/pages/careers' },
    { label: 'About', href: '/pages/manifesto' },
    { label: 'Privacy Policy', href: '/policies/privacy-policy' },
    { label: 'Terms & Conditions', href: '/policies/terms-of-service' },
  ],
} as const;
