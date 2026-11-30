import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { AccountLoginClient } from '@/components/account/AccountClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sign In | 61st Sec — Sparkling Energy',
  description: 'Sign in to your 61st Sec account.',
  path: '/account/login',
  noIndex: true,
});

export default function AccountLoginPage() {
  return (
    <section className="ld-section bg-[#f4f1ea]">
      <div className="ld-container">
        <AccountLoginClient mode="login" />
      </div>
    </section>
  );
}
