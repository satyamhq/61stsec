// ============================================================
// 61st Sec — Notify Me Row (§6 Exact Spec)
// Total height 52px; input + button joined cleanly.
// Border 3px solid black (2px inside cards). Focus 3px gold outline.
// ============================================================
'use client';

import { useState } from 'react';
import { validateEmail } from '@/lib/validators';
import { LoadingSpinner } from '@/components/brand/SecondCounter';

interface NotifyMeFormProps {
  formType?: 'notify' | 'join' | 'club' | 'merch' | 'account';
  productSlug?: string;
  buttonLabel?: string;
  placeholder?: string;
  variant?: 'dark' | 'light';
  compactBorder?: boolean;
  includePhone?: boolean;
  className?: string;
  onSuccessCallback?: () => void;
}

export function NotifyMeForm({
  formType = 'notify',
  productSlug,
  buttonLabel = 'NOTIFY ME',
  placeholder = 'you@email.com',
  variant = 'dark',
  compactBorder = false,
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
  const borderClass = compactBorder ? 'border-[2px]' : 'border-[3px]';

  if (status === 'success') {
    return (
      <div
        className={`p-3.5 border-[3px] text-[14px] font-bold leading-[1.4] ${
          isLight
            ? 'bg-[#ffffff] text-[#1d7a2f] border-[#1d7a2f]'
            : 'bg-[#000000] text-[#c9a227] border-[#c9a227]'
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
      {includePhone && (
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone (optional)"
          aria-label="Phone number (optional)"
          className={`w-full h-[52px] px-[14px] text-[16px] ${borderClass} outline-none ${
            isLight
              ? 'bg-[#ffffff] text-[#0a0a0a] border-[#000000] placeholder:text-[#6b6b6b]'
              : 'bg-[#ffffff] text-[#0a0a0a] border-[#c9a227] placeholder:text-[#6b6b6b]'
          }`}
        />
      )}

      {/* Joined 52px Notify Me Row */}
      <div className="flex w-full h-[52px]">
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
          className={`min-w-0 flex-1 h-[52px] px-[14px] text-[16px] ${borderClass} border-r-0 outline-none ${
            isLight
              ? 'bg-[#ffffff] text-[#0a0a0a] border-[#000000] placeholder:text-[#6b6b6b]'
              : 'bg-[#ffffff] text-[#0a0a0a] border-[#c9a227] placeholder:text-[#6b6b6b]'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`h-[52px] px-5 ${borderClass} text-[14px] font-black leading-none tracking-[0.08em] uppercase transition-colors duration-150 cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 ${
            isLight
              ? 'bg-[#000000] text-[#c9a227] border-[#000000] hover:bg-[#c9a227] hover:text-[#000000]'
              : 'bg-[#c9a227] text-[#000000] border-[#c9a227] hover:bg-[#ffffff] hover:border-[#ffffff]'
          }`}
        >
          {status === 'loading' ? <LoadingSpinner label="SAVING" /> : buttonLabel}
        </button>
      </div>

      {status === 'error' && feedback && (
        <p className="text-[14px] font-bold text-[#b00020] bg-[#ffffff] px-2 py-1 inline-block" role="alert">
          {feedback}
        </p>
      )}
    </form>
  );
}
