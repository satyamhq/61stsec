// ============================================================
// 61st Sec — Account Client Components (§4.6, §8.10, §15.G)
// Email-first Shopify-style sign-in + Dashboard / Orders / Addresses preview.
// Honest launch note: full customer accounts launch with storefront checkout.
// ============================================================
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSite } from '@/components/providers/SiteProvider';

export function AccountLoginClient({ mode = 'login' }: { mode?: 'login' | 'register' }) {
  const router = useRouter();
  const { signIn, accountSession, signOut } = useSite();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  if (accountSession) {
    return (
      <div className="max-w-[460px] mx-auto border-[3px] border-[#000000] bg-[#ffffff] p-8 sm:p-10 text-center space-y-5 ld-hard-shadow">
        <picture>
          <source srcSet="/images/logo-black-300.webp" type="image/webp" />
          <img
            src="/images/logo-black.png"
            alt="61st Sec wordmark"
            width={300}
            height={88}
            className="h-[44px] w-auto min-w-[110px] mx-auto object-contain"
          />
        </picture>
        <h1 className="ld-h3">SIGNED IN AS {accountSession.email}</h1>
        <p className="text-[14.5px] text-[#6b6b6b]">
          Account preview active. Customer accounts go fully live at store launch.
        </p>
        <div className="flex flex-col gap-3">
          <Link href="/account" className="ld-btn ld-btn-black w-full">
            GO TO DASHBOARD
          </Link>
          <button type="button" onClick={signOut} className="ld-btn ld-btn-outline w-full">
            LOGOUT
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (!consent) {
      setStatus('error');
      setErrorMsg('Please check the consent box to continue.');
      return;
    }
    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'account', email, name: name || '61st Sec Member', consent }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setErrorMsg(data.error || 'Please enter a valid email address.');
        return;
      }
      signIn({
        email: email.trim().toLowerCase(),
        name: name.trim() || email.split('@')[0],
        signedInAt: new Date().toISOString(),
      });
      router.push('/account');
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again.');
    }
  };

  return (
    <div className="max-w-[460px] mx-auto border-[3px] border-[#000000] bg-[#ffffff] p-8 sm:p-10 space-y-6 ld-hard-shadow">
      <div className="text-center space-y-3">
        <picture>
          <source srcSet="/images/logo-black-300.webp" type="image/webp" />
          <img
            src="/images/logo-black.png"
            alt="61st Sec wordmark"
            width={300}
            height={88}
            className="h-[44px] w-auto min-w-[110px] mx-auto object-contain"
          />
        </picture>
        <h1 className="ld-h2 text-[38px]">
          {mode === 'login' ? 'SIGN IN' : 'CREATE ACCOUNT'}
        </h1>
        <p className="text-[14.5px] text-[#6b6b6b]">
          Enter your email to sign in or reserve your account for launch.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {mode === 'register' && (
          <div className="space-y-1.5">
            <label htmlFor="acc-name" className="block text-[12px] font-black uppercase tracking-[0.12em]">
              NAME
            </label>
            <input
              id="acc-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="ld-input"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="acc-email" className="block text-[12px] font-black uppercase tracking-[0.12em]">
            EMAIL
          </label>
          <div className="flex">
            <input
              id="acc-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              required
              className="ld-input flex-1 border-r-0"
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              aria-label={mode === 'login' ? 'Continue sign in' : 'Create account'}
              className="w-[56px] h-[52px] bg-[#000000] text-[#ffffff] border-[3px] border-[#000000] font-bold hover:bg-[#c9a227] hover:text-[#000000] transition-colors cursor-pointer shrink-0"
            >
              →
            </button>
          </div>
        </div>

        <label className="flex items-start gap-3 text-[13px] leading-[1.45] cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#000000] shrink-0"
          />
          <span>
            I agree to the{' '}
            <Link href="/policies/terms-of-service" className="underline font-bold">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/policies/privacy-policy" className="underline font-bold">
              Privacy Policy
            </Link>
            . Accounts are launching with the store.
          </span>
        </label>

        {errorMsg && (
          <p role="status" className="text-[14px] font-bold text-[#b00020]">
            {errorMsg}
          </p>
        )}
      </form>

      <div className="border-t border-[#e5e0d3] pt-4 text-center text-[14px]">
        {mode === 'login' ? (
          <p>
            New here?{' '}
            <Link href="/account/register" className="underline font-bold hover:text-[#c9a227]">
              Create an account
            </Link>
          </p>
        ) : (
          <p>
            Already have an account?{' '}
            <Link href="/account/login" className="underline font-bold hover:text-[#c9a227]">
              Sign in
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

export function AccountDashboardShell({
  tab,
}: {
  tab: 'overview' | 'orders' | 'addresses';
}) {
  const { accountSession, signOut } = useSite();

  if (!accountSession) {
    return (
      <div className="max-w-[520px] mx-auto border-[3px] border-[#000000] bg-[#f4f1ea] p-8 text-center space-y-4">
        <h1 className="ld-h3">SIGN IN REQUIRED</h1>
        <p className="text-[15.5px] text-[#151515]">
          Sign in to access your 61st Sec account preview, order status, and saved addresses.
        </p>
        <Link href="/account/login" className="ld-btn ld-btn-black">
          SIGN IN
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[920px] mx-auto space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-[#000000] pb-4">
        <div>
          <p className="ld-kicker">ACCOUNT PREVIEW</p>
          <h1 className="ld-h1-page text-[42px]">HELLO, {accountSession.name}</h1>
          <p className="text-[14px] text-[#6b6b6b]">{accountSession.email}</p>
        </div>
        <button type="button" onClick={signOut} className="ld-btn ld-btn-outline h-[44px]">
          LOGOUT
        </button>
      </div>

      <nav className="flex flex-wrap gap-3" aria-label="Account sections">
        {[
          { key: 'overview', label: 'Dashboard', href: '/account' },
          { key: 'orders', label: 'Orders', href: '/account/orders' },
          { key: 'addresses', label: 'Addresses', href: '/account/addresses' },
        ].map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`px-5 py-2.5 border-2 border-[#000000] font-display text-[16px] uppercase tracking-[0.06em] ${
              tab === item.key
                ? 'bg-[#000000] text-[#ffffff]'
                : 'bg-[#ffffff] text-[#000000] hover:bg-[#f4f1ea]'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {tab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border-[3px] border-[#000000] p-6 space-y-2 bg-[#f4f1ea]">
            <h2 className="ld-h3">ORDER HISTORY</h2>
            <p className="text-[15px] text-[#151515]">No orders placed yet. Accounts and checkout open at launch.</p>
            <Link href="/account/orders" className="inline-block underline font-bold text-[14px] pt-2">
              View Orders →
            </Link>
          </div>
          <div className="border-[3px] border-[#000000] p-6 space-y-2 bg-[#f4f1ea]">
            <h2 className="ld-h3">SAVED ADDRESSES</h2>
            <p className="text-[15px] text-[#151515]">No saved shipping addresses yet.</p>
            <Link href="/account/addresses" className="inline-block underline font-bold text-[14px] pt-2">
              Manage Addresses →
            </Link>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="border-[3px] border-[#000000] p-8 bg-[#f4f1ea] space-y-3">
          <h2 className="ld-h3">ORDERS</h2>
          <p className="text-[15.5px] text-[#151515]">
            You haven&apos;t placed any orders yet. Storefront checkout opens at launch.
          </p>
          <Link href="/collections/beverages" className="ld-btn ld-btn-black mt-2">
            EXPLORE SPARKLING ENERGY
          </Link>
        </div>
      )}

      {tab === 'addresses' && (
        <div className="border-[3px] border-[#000000] p-8 bg-[#f4f1ea] space-y-3">
          <h2 className="ld-h3">ADDRESSES</h2>
          <p className="text-[15.5px] text-[#151515]">
            No saved addresses yet. Address management becomes active when customer accounts and checkout launch.
          </p>
        </div>
      )}
    </div>
  );
}
