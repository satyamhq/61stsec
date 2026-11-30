import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { AccountDashboardShell } from '@/components/account/AccountClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Account | 61st Sec — Sparkling Energy',
  description: 'Your 61st Sec account dashboard.',
  path: '/account',
  noIndex: true,
});

export default function AccountDashboardPage() {
  return (
    <section className="ld-section bg-[#ffffff]">
      <div className="ld-container">
        <AccountDashboardShell tab="overview" />
      </div>
    </section>
  );
}
