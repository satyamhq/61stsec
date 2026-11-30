// ============================================================
// 61st Sec — Reusable Notify Me Form & Modal
// ============================================================
'use client';

import { useState, useEffect } from 'react';
import { useSite } from '@/components/providers/SiteProvider';
import type { FormType } from '@/app/api/forms/route';

interface NotifyFormProps {
  formType?: FormType;
  productSlug?: string;
  buttonLabel?: string;
  placeholder?: string;
  dark?: boolean;
  className?: string;
}

export function NotifyForm({
  formType = 'notify',
  productSlug,
  buttonLabel = 'NOTIFY ME',
  placeholder = 'you@email.com',
  dark = false,
  className = '',
}: NotifyFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus('error');
      setMessage('Please enter your email address.');
      return;
    }
    setStatus('submitting');
    setMessage('');

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: formType, email, productSlug }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setMessage(data.error || 'Could not submit your email.');
        return;
      }
      setStatus('success');
      setMessage(data.message);
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-3 ${className}`} noValidate>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          aria-label="Email address"
          required
          className={`ld-input flex-1 ${dark ? 'border-[#ffffff]' : ''}`}
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`ld-btn h-[52px] shrink-0 ${dark ? 'ld-btn-gold' : 'ld-btn-black'}`}
        >
          {status === 'submitting' ? 'SENDING...' : buttonLabel}
        </button>
      </div>
      {message && (
        <p
          role="status"
          className={`text-[14px] font-semibold ${
            status === 'error'
              ? dark
                ? 'text-[#ff8a8a]'
                : 'text-[#b00020]'
              : dark
                ? 'text-[#e8c85a]'
                : 'text-[#1d7a2f]'
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}

export function NotifyModal() {
  const { notifyModal, closeNotifyModal } = useSite();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && notifyModal.open) closeNotifyModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [notifyModal.open, closeNotifyModal]);

  if (!notifyModal.open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/75"
      role="dialog"
      aria-modal="true"
      aria-label={notifyModal.title}
    >
      <div className="bg-[#ffffff] text-[#0a0a0a] border-[3px] border-[#000000] ld-hard-shadow max-w-[520px] w-full p-8 relative space-y-5">
        <button
          type="button"
          onClick={closeNotifyModal}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-10 h-10 border-2 border-[#000000] flex items-center justify-center hover:bg-[#c9a227] cursor-pointer"
        >
          ✕
        </button>
        <p className="ld-kicker">COMING SOON</p>
        <h2 className="ld-h3">{notifyModal.title}</h2>
        <p className="text-[15.5px] text-[#151515]">{notifyModal.subtitle}</p>
        <NotifyForm
          formType={notifyModal.formType}
          productSlug={notifyModal.productSlug}
          buttonLabel="NOTIFY ME"
        />
      </div>
    </div>
  );
}
