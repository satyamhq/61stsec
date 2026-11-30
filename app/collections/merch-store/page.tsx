import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { MerchStoreClient } from '@/components/collections/MerchStoreClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Merch | 61st Sec — Sparkling Energy',
  description:
    '61st Sec Merch — Tees, Hoodies, Headwear, Drinkware, and Lifestyle drops coming soon. Sign up to be notified at launch.',
  path: '/collections/merch-store',
});

export default function MerchStorePage() {
  return <MerchStoreClient />;
}
