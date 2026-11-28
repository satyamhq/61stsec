// ============================================================
// 61st Sec — Central SEO, AEO & Schema.org Structured Data Helpers
// Strict adherence to brand facts (0.0% Alcohol, 3 drinks, Out of Stock).
// Never emits fake prices, fake ratings, or placeholder strings in JSON-LD.
// ============================================================

import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { IMAGES } from '@/data/images';
import type { Product } from '@/data/products';
import type { FaqItem } from '@/data/faqs';

export function getSiteBase(): string {
  return SITE_CONFIG.siteUrl.replace(/\/$/, '');
}

export function absUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteBase()}${clean}`;
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  type?: 'website' | 'article';
  noIndex?: boolean;
}

const DEFAULT_KEYWORDS = [
  '61st Sec',
  'non-alcoholic beer',
  '0.0% alcohol beer',
  '0.0% ABV beer',
  'alcohol-free beer',
  '61st Original',
  '61st Red',
  '61st Frost',
  'tallboy non-alcoholic beer',
];

export function buildPageMetadata({
  title,
  description,
  path,
  image = IMAGES.IMG_04.src,
  imageAlt = IMAGES.IMG_04.alt,
  keywords = [],
  type = 'website',
  noIndex = false,
}: PageSeoInput): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;
  const fullUrl = absUrl(canonicalPath);
  const fullImage = absUrl(image);

  return {
    title,
    description,
    keywords: Array.from(new Set([...DEFAULT_KEYWORDS, ...keywords])),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: SITE_CONFIG.brandName,
      type,
      locale: 'en_US',
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [fullImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

export function getGlobalGraphSchema() {
  const base = getSiteBase();
  const realSocials = Object.values(SITE_CONFIG.socials)
    .map((s) => s.href)
    .filter((href) => href && href !== '#' && /^https?:\/\//i.test(href));

  const org: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: SITE_CONFIG.brandName,
    url: base,
    logo: {
      '@type': 'ImageObject',
      url: absUrl('/assets/logo/logo-gold-on-black.svg'),
    },
    description:
      '61st Sec is a 0.0% alcohol non-alcoholic beer brand built around stealing the impossible 61st second, brewing three styles in infinitely recyclable aluminium tallboy cans: 61st Original, 61st Red, and 61st Frost.',
    slogan: SITE_CONFIG.tagline,
    knowsAbout: [
      'Non-alcoholic beer',
      '0.0% ABV beer',
      'Alcohol-free lager',
      'Alcohol-free amber beer',
      'Alcohol-free wheat beer',
      'Recyclable aluminium tallboy cans',
    ],
  };

  if (realSocials.length > 0) {
    org.sameAs = realSocials;
  }
  if (!SITE_CONFIG.legalName.includes('[[')) {
    org.legalName = SITE_CONFIG.legalName;
  }
  if (!SITE_CONFIG.contactEmail.includes('[[')) {
    org.email = SITE_CONFIG.contactEmail;
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: base,
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
    publisher: { '@id': `${base}/#organization` },
    inLanguage: 'en',
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [org, website],
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

export function getProductSchema(product: Product) {
  const base = getSiteBase();
  const url = `${base}/products/${product.slug}`;
  const hasRealPrice =
    product.price !== null &&
    !SITE_CONFIG.currency.includes('[[') &&
    SITE_CONFIG.currency.trim().length > 0;

  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    url,
    availability: 'https://schema.org/OutOfStock',
    itemCondition: 'https://schema.org/NewCondition',
    seller: { '@id': `${base}/#organization` },
  };

  if (hasRealPrice) {
    offer.price = product.price;
    offer.priceCurrency = SITE_CONFIG.currency;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: `${product.name} — 0.0% Alcohol Non-Alcoholic Beer`,
    url,
    image: product.gallery.map((g) => absUrl(g.src)),
    description: `${product.name} (${product.style}, 0.0% alcohol non-alcoholic beer in ${SITE_CONFIG.canSize} tallboy aluminium can). ${product.description} Currently Out of Stock pre-launch.`,
    category: 'Food, Beverages & Tobacco > Beverages > Non-Alcoholic Beverages > Non-Alcoholic Beer',
    brand: {
      '@type': 'Brand',
      name: SITE_CONFIG.brandName,
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Alcohol By Volume (ABV)',
        value: '0.0%',
      },
      {
        '@type': 'PropertyValue',
        name: 'Beverage Category',
        value: 'Non-Alcoholic Beer',
      },
      {
        '@type': 'PropertyValue',
        name: 'Package Format',
        value: `${SITE_CONFIG.canSize} Aluminium Tallboy Can`,
      },
      {
        '@type': 'PropertyValue',
        name: 'Beer Style',
        value: product.style,
      },
      {
        '@type': 'PropertyValue',
        name: 'Can Colourway',
        value: product.colourway.name,
      },
    ],
    offers: offer,
  };
}

export function getProductListSchema(products: Product[], name = '61st Sec Non-Alcoholic Beers') {
  const base = getSiteBase();
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${base}/products/${product.slug}`,
      name: product.name,
      image: absUrl(product.gallery[0].src),
    })),
  };
}

export function cleanPlaceholderForEngine(text: string): string {
  return text
    .replace(/\(\s*\[\[PRICE\]\]\s*\)/g, '(to be announced at launch)')
    .replace(/\[\[PRICE\]\]/g, 'to be announced at launch')
    .replace(/\(\s*\[\[CURRENCY\]\]\s*\)/g, '(local launch currency)')
    .replace(/\[\[CURRENCY\]\]/g, 'local launch currency')
    .replace(/\[\[COUNTRY\]\]/g, 'our launch market (to be announced)')
    .replace(/\[\[CONTACT EMAIL\]\]/g, 'see our Contact page (/pages/contact)')
    .replace(/\[\[NUTRITION \/ INGREDIENTS DETAILS\]\]/g, 'Full ingredients and nutrition facts will be published with Batch 1.');
}

export function getFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: cleanPlaceholderForEngine(item.answer),
      },
    })),
  };
}

export function getWebPageSchema({
  type = 'WebPage',
  name,
  description,
  path,
}: {
  type?: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage';
  name: string;
  description: string;
  path: string;
}) {
  const base = getSiteBase();
  const url = absUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': `${base}/#website` },
    about: { '@id': `${base}/#organization` },
    inLanguage: 'en',
  };
}
