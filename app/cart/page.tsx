import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { CartPageClient } from '@/components/layout/CartPageClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Your Cart | 61st Sec — Sparkling Energy',
  description: 'Review your 61st Sec cart.',
  path: '/cart',
  noIndex: true,
});

export default function CartPage() {
  return <CartPageClient />;
}
