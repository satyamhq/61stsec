// ============================================================
// 61st Sec — SEO, AEO & Schema.org Structured Data Helpers (§12 & §15.A)
// Strictly uses https://61stsec.com — zero localhost, zero SearchAction, zero fake prices/reviews.
// ============================================================

import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import type { BeverageProduct } from '@/data/products';
import type { FaqItem } from '@/data/faqs';

export function getSiteBase(): string {
  const rawEnvSiteUrl = (
    process.env.APP_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    ''
  ).trim();
  const resolved =
    rawEnvSiteUrl && !/localhost|127\.0\.0\.1/i.test(rawEnvSiteUrl)
      ? rawEnvSiteUrl
      : SITE_CONFIG.siteUrl;
  return resolved.replace(/\/$/, '');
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
  '61st Sec Sparkling Energy',
  'Death to Drowsy',
  'sparkling energy drink',
  'easy-drinking energy drink',
  'zero sugar energy drink',
  '5 calorie energy drink',
  '100mg caffeine',
  'Blood Zero',
  'Tropical Terror',
  'Subliminal Lime',
  'Orange Horror',
];

export function buildPageMetadata({
  title,
  description,
  path,
  image = '/og-default.jpg',
  imageAlt = '61st Sec — Sparkling Energy Drink, Death to Drowsy',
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
      canonical: fullUrl,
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
  const realSocials = Object.values(SITE_CONFIG.socials).map((s) => s.href);

  const org = {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: SITE_CONFIG.brandName,
    url: base,
    logo: {
      '@type': 'ImageObject',
      url: absUrl('/images/logo-black.png'),
    },
    sameAs: realSocials,
    contactPoint: {
      '@type': 'ContactPoint',
      email: SITE_CONFIG.email,
      contactType: 'customer support',
    },
    description: SITE_CONFIG.sharedDescription,
    slogan: SITE_CONFIG.canSlogan,
  };

  // §15.A & §16: SearchAction omitted when on-site search is disabled.
  const website = {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: base,
    name: SITE_CONFIG.brandName,
    description: `${SITE_CONFIG.category} — ${SITE_CONFIG.tagline}`,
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

export function getProductSchema(product: BeverageProduct) {
  const base = getSiteBase();
  const url = `${base}/products/${product.slug}`;

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${SITE_CONFIG.brandName} ${product.name}`,
    description: `${SITE_CONFIG.sharedDescription} Flavour note: ${product.flavourNote}.`,
    image: [absUrl(product.image)],
    sku: product.id.toUpperCase(),
    brand: {
      '@type': 'Brand',
      name: SITE_CONFIG.brandName,
    },
    category: SITE_CONFIG.category,
    url,
  };

  // §12: Emit offers ONLY when a real numeric price config exists.
  if (product.price !== null) {
    schema.offers = {
      '@type': 'Offer',
      url,
      price: product.price.toFixed(2),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    };
  }

  return schema;
}

export function getFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
