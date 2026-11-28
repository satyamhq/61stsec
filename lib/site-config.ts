// ============================================================
// 61st Sec — Central Site Configuration (§1A, §1.11, §12, §14)
// Single source of truth for brand facts, socials, pricing & placeholders.
// ============================================================

export interface SocialLink {
  id: 'instagram' | 'linkedin';
  label: string;
  handle: string;
  href: string;
}

const rawEnvSiteUrl = (process.env.NEXT_PUBLIC_APP_URL || '').trim();
const resolvedSiteUrl =
  rawEnvSiteUrl && !/localhost|127\.0\.0\.1/i.test(rawEnvSiteUrl)
    ? rawEnvSiteUrl.replace(/\/$/, '')
    : 'https://61stsec.com';

export const SITE_CONFIG = {
  brandName: '61st Sec',
  brandSlug: '61stsec',
  category: 'Non-alcoholic beer, 0.0% alcohol',
  tagline: "The 61st second doesn't exist. Drink it anyway.",
  altTaglines: [
    'One second past possible.',
    'Beer for the minute that isn’t.',
  ],
  siteUrl: resolvedSiteUrl,

  // Verified live configuration (28 Nov 2026)
  canSize: '500 ml',
  country: '[[COUNTRY]]',
  currency: 'INR',
  currencySymbol: '₹',

  // Contact & legal placeholders (listed in Open Items)
  contactEmail: '[[CONTACT EMAIL]]',
  legalName: '[[LEGAL NAME]]',
  legalAddress: '[[ADDRESS]]',
  benefitsPlaceholder: '[[BENEFITS]]',

  // Feature flags
  giftCards: false,
  showTestimonials: false, // Hidden until owner supplies real quotes (§1.7)

  // Social links — ONLY Instagram & LinkedIn, real URLs in ONE place (§1.6 & §12)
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
      handle: '61st Sec',
      href: 'https://www.linkedin.com/company/61stsec/',
    },
  } as Record<'instagram' | 'linkedin', SocialLink>,

  // Announcement bar rotating messages (§7B)
  announcements: [
    '0.0% ALCOHOL. 100% BEER.',
    "THE 61ST SECOND DOESN'T EXIST. WE BREWED IT ANYWAY.",
    'ALL 3 FLAVOURS. CURRENTLY: 0 IN STOCK. JOIN THE LIST.',
  ],

  // Header navigation (6 items, Drinks & Merch open hover dropdowns §7B & §14.3)
  navLinks: [
    { label: 'Drinks', href: '/collections/beverages' },
    { label: 'Merch', href: '/collections/merch-store' },
    { label: 'Store Locator', href: '/pages/where-to-buy' },
    { label: 'Join the Club', href: '/pages/61st-club' },
    { label: 'About', href: '/pages/manifesto' },
    { label: 'Timewaster', href: '/pages/timewaster' },
  ],

  // Footer columns: SHOP / COMPANY / LEGAL (§14.5)
  footerShop: [
    { label: 'Drinks', href: '/collections/beverages' },
    { label: '61st Original', href: '/products/61st-original' },
    { label: '61st Red', href: '/products/61st-red' },
    { label: '61st Frost', href: '/products/61st-frost' },
    { label: 'Merch', href: '/collections/merch-store' },
    { label: 'Where to Buy', href: '/pages/where-to-buy' },
    { label: 'Join the Club', href: '/pages/61st-club' },
    { label: 'Account', href: '/account/login' },
  ],

  footerCompany: [
    { label: 'About', href: '/pages/manifesto' },
    { label: 'Kill Plastic', href: '/pages/kill-plastic' },
    { label: 'Timewaster', href: '/pages/timewaster' },
    { label: 'Careers', href: '/pages/careers' },
    { label: 'Sell 61st Sec', href: '/pages/sell-61st-sec' },
    { label: 'FAQ', href: '/pages/faq' },
    { label: 'Contact Us', href: '/pages/contact' },
  ],

  footerLegal: [
    { label: 'Accessibility', href: '/pages/accessibility' },
    { label: 'Shipping & Returns', href: '/pages/shipping-returns' },
    { label: 'Refund Policy', href: '/pages/refund-policy' },
    { label: 'Privacy Policy', href: '/pages/privacy-policy' },
    { label: 'Terms & Conditions', href: '/pages/terms-and-conditions' },
    { label: 'Legal', href: '/pages/legal' },
  ],
} as const;
