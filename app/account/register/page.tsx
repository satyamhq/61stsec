import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { AccountLoginClient } from '@/components/account/AccountClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Create Account | 61st Sec — Sparkling Energy',
  description: 'Create a 61st Sec account preview.',
  path: '/account/register',
  noIndex: true,
});

export default function AccountRegisterPage() {
  return (
    <section className="ld-section bg-[#f4f1ea]">
      <div className="ld-container">
        <AccountLoginClient mode="register" />
      </div>
    </section>
  );
}
