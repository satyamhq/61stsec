// ============================================================
// 61st Sec — Country Club Waitlist Page Form (/pages/country-club, §8.6, §15.G, §2.7)
// Validates email + optional phone format + consent checkbox -> GOLD "HELL YES" submit.
// ============================================================
'use client';

import { useState } from 'react';
import Link from 'next/link';

export function CountryClubForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus('error');
      setMessage('Please enter your email address.');
      return;
    }
    if (phone.trim() && !/^[+\d\s().-]{7,20}$/.test(phone.trim())) {
      setStatus('error');
      setMessage('Please enter a valid phone number (7–20 digits) or leave it blank.');
      return;
    }
    if (!consent) {
      setStatus('error');
      setMessage('Please check the consent box to join the Country Club waitlist.');
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'club', name, email, phone, consent }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setMessage(data.error || 'Could not submit waitlist form.');
        return;
      }
      setStatus('success');
      setMessage(data.message);
      setName('');
      setEmail('');
      setPhone('');
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <label htmlFor="club-name" className="block text-[12px] font-black uppercase tracking-[0.12em]">
          FULL NAME
        </label>
        <input
          id="club-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="ld-input"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="club-email" className="block text-[12px] font-black uppercase tracking-[0.12em]">
          EMAIL *
        </label>
        <input
          id="club-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          required
          className="ld-input"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="club-phone" className="block text-[12px] font-black uppercase tracking-[0.12em]">
          PHONE (OPTIONAL)
        </label>
        <input
          id="club-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+1 555 000 0000"
          className="ld-input"
        />
      </div>

      <label className="flex items-start gap-3 min-h-[44px] py-1 text-[13.5px] leading-[1.45] cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 w-5 h-5 accent-[#000000] shrink-0"
        />
        <span>
          I want to join the 61st Sec Country Club waitlist and agree to the{' '}
          <Link href="/policies/terms-of-service" className="underline font-bold">
            Terms &amp; Conditions
          </Link>{' '}
          and{' '}
          <Link href="/policies/privacy-policy" className="underline font-bold">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="ld-btn ld-btn-gold w-full"
      >
        {status === 'submitting' ? 'JOINING...' : 'HELL YES'}
      </button>

      {message && (
        <p
          role="status"
          className={`text-[14.5px] font-bold ${
            status === 'error' ? 'text-[#b00020]' : 'text-[#1d7a2f]'
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
