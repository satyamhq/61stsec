// ============================================================
// 61st Sec — Central Site Configuration
// Single source of truth for brand facts, socials, and placeholders.
// ============================================================

export interface SocialLink {
  id: 'instagram' | 'tiktok' | 'youtube' | 'x';
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: '61st Sec',
  brandSlug: '61stsec',
  category: 'Non-alcoholic beer, 0.0% alcohol',
  tagline: "The 61st second doesn't exist. Drink it anyway.",
  altTaglines: [
    'One second past possible.',
    'Beer for the minute that isn’t.',
  ],
  siteUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://61stsec.com',

  // Working can size — owner to confirm
  canSize: '500 ml',

  // Launch country & currency placeholders (no country selector UI)
  country: '[[COUNTRY]]',
  currency: '[[CURRENCY]]',

  // Contact & legal placeholders
  contactEmail: '[[CONTACT EMAIL]]',
  legalName: '[[LEGAL NAME]]',
  legalAddress: '[[ADDRESS]]',
  benefitsPlaceholder: '[[BENEFITS]]',

  // Feature flags
  giftCards: false,
  showTestimonials: false, // Hidden until owner supplies real quotes

  // Social links — ALL placeholders (#) stored ONLY here
  socials: [
    { id: 'instagram', label: 'Instagram', href: '#' },
    { id: 'tiktok', label: 'TikTok', href: '#' },
    { id: 'youtube', label: 'YouTube', href: '#' },
    { id: 'x', label: 'X', href: '#' },
  ] as SocialLink[],

  // Announcement bar rotating messages
  announcements: [
    '0.0% ALCOHOL. 100% BEER.',
    "THE 61ST SECOND DOESN'T EXIST. WE BREWED IT ANYWAY.",
    'ALL 3 FLAVOURS. CURRENTLY: 0 IN STOCK. JOIN THE LIST.',
  ],

  // Header navigation (left side; centred logo; right has Account + Cart)
  navLinks: [
    { label: 'Drinks', href: '/collections/beverages' },
    { label: 'Merch', href: '/collections/merch-store' },
    { label: 'Store Locator', href: '/pages/where-to-buy' },
    { label: 'Join the Club', href: '/pages/61st-club' },
    { label: 'About', href: '/pages/manifesto' },
    { label: 'Timewaster', href: '/pages/timewaster' },
  ],

  // Footer columns
  footerInformation: [
    { label: 'Where to Buy', href: '/pages/where-to-buy' },
    { label: 'Join the Club / Earn Your Second', href: '/pages/61st-club' },
    // Gift Card Balance is omitted unless giftCards === true
    { label: 'Contact Us', href: '/pages/contact' },
    { label: 'FAQ', href: '/pages/faq' },
  ],

  footerCompany: [
    { label: 'About', href: '/pages/manifesto' },
    { label: 'Kill Plastic', href: '/pages/kill-plastic' },
    { label: 'Timewaster', href: '/pages/timewaster' },
    { label: 'Careers', href: '/pages/careers' },
    { label: 'Sell 61st Sec', href: '/pages/sell-61st-sec' },
    { label: 'Drinks', href: '/collections/beverages' },
    { label: 'Merch', href: '/collections/merch-store' },
    { label: 'Account', href: '/account/login' },
  ],
} as const;
