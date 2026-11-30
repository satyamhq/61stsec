// ============================================================
// 61st Sec — Product Page Router (/products/[slug])
// Renders the 4 Sparkling Energy flavours (§15.C / §16.2) OR Merch PDP template (§15.D).
// When BEVERAGE_ONSITE_SALES is false, BeverageOnsitePurchase is not imported or bundled.
// ============================================================

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS, getProductBySlug } from '@/data/products';
import { MERCH_ITEMS, getMerchBySlug } from '@/data/merch';
import { buildPageMetadata, getBreadcrumbSchema, getProductSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { BeveragePdpClient } from '@/components/products/BeveragePdpClient';
import { BeverageOnsitePurchase } from '@/components/products/BeverageOnsitePurchase';
import { MerchPdpClient } from '@/components/products/MerchPdpClient';
import { SustainabilityBanner } from '@/components/shared/SustainabilityBanner';

export function generateStaticParams() {
  return [
    ...PRODUCTS.map((p) => ({ slug: p.slug })),
    ...MERCH_ITEMS.map((m) => ({ slug: m.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const beverage = getProductBySlug(slug);
  if (beverage) {
    return buildPageMetadata({
      title: `${beverage.name} | 61st Sec — Sparkling Energy`,
      description: `61st Sec ${beverage.name} (${beverage.flavourNote}): 5 calories, zero sugar, 100mg unextreme caffeine per 12 fl oz can.`,
      path: `/products/${beverage.slug}`,
      image: beverage.image,
      imageAlt: beverage.alt,
    });
  }

  const merch = getMerchBySlug(slug);
  if (merch) {
    return buildPageMetadata({
      title: `${merch.name} | 61st Sec — Merch`,
      description: `${merch.name} — Coming Soon from 61st Sec. Join the launch waitlist for Batch 1 merch drops.`,
      path: `/products/${merch.slug}`,
    });
  }

  return buildPageMetadata({
    title: 'Not Found | 61st Sec — Sparkling Energy',
    description: 'Product not found.',
    path: `/products/${slug}`,
    noIndex: true,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const beverage = getProductBySlug(slug);
  if (beverage) {
    const breadcrumb = getBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Beverages', path: '/collections/beverages' },
      { name: beverage.name, path: `/products/${beverage.slug}` },
    ]);

    if (SITE_CONFIG.BEVERAGE_ONSITE_SALES) {
      return (
        <>
          <JsonLd data={getProductSchema(beverage)} />
          <JsonLd data={breadcrumb} />
          <BeverageOnsitePurchase product={beverage} />
          <SustainabilityBanner />
        </>
      );
    }

    return (
      <>
        <JsonLd data={getProductSchema(beverage)} />
        <JsonLd data={breadcrumb} />
        <BeveragePdpClient product={beverage} />
        <SustainabilityBanner />
      </>
    );
  }

  const merch = getMerchBySlug(slug);
  if (merch) {
    return <MerchPdpClient item={merch} />;
  }

  notFound();
}
