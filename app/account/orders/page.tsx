import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { AccountDashboardShell } from '@/components/account/AccountClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Orders | 61st Sec — Sparkling Energy',
  description: 'Your 61st Sec order history.',
  path: '/account/orders',
  noIndex: true,
});

export default function AccountOrdersPage() {
  return (
    <section className="ld-section bg-[#ffffff]">
      <div className="ld-container">
        <AccountDashboardShell tab="orders" />
      </div>
    </section>
  );
}
