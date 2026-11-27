// ============================================================
// 61st Sec — Reusable Notify Me / Email Signup Form
// Liquid Death brutalist dark/light styling
// ============================================================
'use client';

import { useState } from 'react';
import { validateEmail } from '@/lib/validators';
import { WatchSpinner } from '@/components/brand/WatchCounter';

interface NotifyMeFormProps {
  formType?: 'notify' | 'join' | 'club' | 'merch' | 'account';
  productSlug?: string;
  buttonLabel?: string;
  placeholder?: string;
  variant?: 'dark' | 'light';
  includePhone?: boolean;
  className?: string;
  onSuccessCallback?: () => void;
}

export function NotifyMeForm({
  formType = 'notify',
  productSlug,
  buttonLabel = 'NOTIFY ME',
  placeholder = 'Enter your email',
  variant = 'dark',
  includePhone = false,
  className = '',
  onSuccessCallback,
}: NotifyMeFormProps) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const check = validateEmail(email);
    if (!check.valid) {
      setStatus('error');
      setFeedback(check.error || 'Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: formType,
          email: email.trim(),
          phone: includePhone ? phone.trim() : undefined,
          productSlug,
          honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setFeedback(data.error || 'Could not save your email. Please try again.');
        return;
      }

      try {
        const key = '61stsec_notify_list';
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
        localStorage.setItem(
          key,
          JSON.stringify([
            ...existing,
            { email: email.trim().toLowerCase(), formType, productSlug, at: Date.now() },
          ])
        );
      } catch {
        // ignore storage errors
      }

      setStatus('success');
      setFeedback(data.message || "You're on the list. We'll shout when the 61st second arrives.");
      setEmail('');
      setPhone('');
      onSuccessCallback?.();
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  const isLight = variant === 'light';

  if (status === 'success') {
    return (
      <div
        className={`p-3.5 border-2 font-medium text-sm ${
          isLight
            ? 'bg-[#0A0A0A] text-[#CBA14F] border-[#0A0A0A]'
            : 'bg-[#CBA14F]/15 text-[#CBA14F] border-[#CBA14F]'
        } ${className}`}
        role="status"
      >
        {feedback}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={`space-y-2 ${className}`}>
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === 'error') {
              setStatus('idle');
              setFeedback('');
            }
          }}
          placeholder={placeholder}
          aria-label="Email address for Notify Me"
          required
          className={`flex-1 px-3.5 py-2.5 text-sm border-2 outline-none transition-colors ${
            isLight
              ? 'bg-white text-[#111111] border-[#111111]/40 placeholder:text-[#111111]/50 focus:border-[#111111]'
              : 'bg-[#0D0D0D] text-white border-white/25 placeholder:text-white/45 focus:border-[#CBA14F]'
          }`}
        />
        {includePhone && (
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone (optional)"
            aria-label="Phone number (optional)"
            className={`sm:w-44 px-3.5 py-2.5 text-sm border-2 outline-none transition-colors ${
              isLight
                ? 'bg-white text-[#111111] border-[#111111]/40 placeholder:text-[#111111]/50 focus:border-[#111111]'
                : 'bg-[#0D0D0D] text-white border-white/25 placeholder:text-white/45 focus:border-[#CBA14F]'
            }`}
          />
        )}
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`px-5 py-2.5 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em] border-2 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap ${
            isLight
              ? 'bg-[#0A0A0A] text-[#CBA14F] border-[#0A0A0A] hover:bg-[#CBA14F] hover:text-[#0A0A0A]'
              : 'bg-[#CBA14F] text-[#050505] border-[#CBA14F] hover:bg-white hover:border-white'
          }`}
        >
          {status === 'loading' ? <WatchSpinner label="SAVING" /> : buttonLabel}
        </button>
      </div>
      {status === 'error' && feedback && (
        <p className="text-xs font-medium text-red-400" role="alert">
          {feedback}
        </p>
      )}
    </form>
  );
}
