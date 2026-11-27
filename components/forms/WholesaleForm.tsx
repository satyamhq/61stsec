// ============================================================
// 61st Sec — Wholesale Inquiry Form Component
// ============================================================
'use client';

import { useState } from 'react';
import { validateEmail } from '@/lib/validators';
import { WatchSpinner } from '@/components/brand/WatchCounter';

export function WholesaleForm() {
  const [form, setForm] = useState({
    name: '',
    business: '',
    businessType: 'Bar / Pub',
    city: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailCheck = validateEmail(form.email);
    if (!form.name.trim() || !form.business.trim() || !form.city.trim()) {
      setStatus('error');
      setFeedback('Please fill in your name, business name, and city.');
      return;
    }
    if (!emailCheck.valid) {
      setStatus('error');
      setFeedback(emailCheck.error || 'Please enter a valid email.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'wholesale', ...form }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setFeedback(data.error || 'Submission failed.');
        return;
      }
      setStatus('success');
      setFeedback(data.message);
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="p-6 border border-[#C9A227] bg-[#C9A227]/15 text-[#C9A227]" role="status">
        <p className="font-display text-2xl uppercase">INQUIRY RECEIVED</p>
        <p className="text-sm mt-1">{feedback}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 bg-[#111111] border border-white/15 p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ws-name" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
            Name *
          </label>
          <input
            id="ws-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
          />
        </div>
        <div>
          <label htmlFor="ws-business" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
            Business Name *
          </label>
          <input
            id="ws-business"
            type="text"
            required
            value={form.business}
            onChange={(e) => setForm({ ...form, business: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ws-type" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
            Type of Business
          </label>
          <select
            id="ws-type"
            value={form.businessType}
            onChange={(e) => setForm({ ...form, businessType: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
          >
            <option>Bar / Pub</option>
            <option>Café / Restaurant</option>
            <option>Gym / Fitness Studio</option>
            <option>Office / Co-working</option>
            <option>Retail / Bottle Shop</option>
          </select>
        </div>
        <div>
          <label htmlFor="ws-city" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
            City *
          </label>
          <input
            id="ws-city"
            type="text"
            required
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ws-email" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
            Email *
          </label>
          <input
            id="ws-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
          />
        </div>
        <div>
          <label htmlFor="ws-phone" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
            Phone
          </label>
          <input
            id="ws-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="ws-message" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
          Message
        </label>
        <textarea
          id="ws-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
        />
      </div>

      {status === 'error' && feedback && (
        <p className="text-xs font-medium text-red-400" role="alert">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full py-3.5 px-6 bg-[#C9A227] text-[#0A0A0A] font-display text-lg uppercase tracking-wider hover:bg-white transition-colors cursor-pointer disabled:opacity-60"
      >
        {status === 'loading' ? <WatchSpinner label="SENDING" /> : 'SUBMIT WHOLESALE INQUIRY'}
      </button>
    </form>
  );
}
