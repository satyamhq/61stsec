import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { AccountDashboardShell } from '@/components/account/AccountClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Addresses | 61st Sec — Sparkling Energy',
  description: 'Your 61st Sec saved addresses.',
  path: '/account/addresses',
  noIndex: true,
});

export default function AccountAddressesPage() {
  return (
    <section className="ld-section bg-[#ffffff]">
      <div className="ld-container">
        <AccountDashboardShell tab="addresses" />
      </div>
    </section>
  );
}
