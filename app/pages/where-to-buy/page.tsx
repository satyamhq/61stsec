import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { WhereToBuyClient } from '@/components/pages/WhereToBuyClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Store Locator | 61st Sec — Sparkling Energy',
  description:
    'Find 61st Sec Sparkling Energy near you. Retail locations launching soon — join the waitlist for store drop alerts.',
  path: '/pages/where-to-buy',
});

export default function WhereToBuyPage() {
  return <WhereToBuyClient />;
}
