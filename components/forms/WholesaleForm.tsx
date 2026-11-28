// ============================================================
// 61st Sec — Wholesale Inquiry Form Component (§6 Exact Sizes)
// One column, max-width 640px, field gap 14px, 52px inputs
// ============================================================
'use client';

import { useState } from 'react';
import { validateEmail } from '@/lib/validators';
import { LoadingSpinner } from '@/components/brand/SecondCounter';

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
      <div className="max-w-[640px] p-6 border-[3px] border-[#1d7a2f] bg-[#ffffff] text-[#1d7a2f] ld-hard-shadow" role="status">
        <p className="font-display text-[26px] font-black uppercase">INQUIRY RECEIVED</p>
        <p className="text-[14px] font-bold mt-2">{feedback}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="max-w-[640px] flex flex-col gap-[14px] bg-[#ffffff] text-[#0a0a0a] border-[3px] border-[#000000] p-6 sm:p-8 ld-hard-shadow"
    >
      <div>
        <label htmlFor="ws-name" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Name *
        </label>
        <input
          id="ws-name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        />
      </div>

      <div>
        <label htmlFor="ws-business" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Business Name *
        </label>
        <input
          id="ws-business"
          type="text"
          required
          value={form.business}
          onChange={(e) => setForm({ ...form, business: e.target.value })}
          className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        />
      </div>

      <div>
        <label htmlFor="ws-type" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Type of Business
        </label>
        <select
          id="ws-type"
          value={form.businessType}
          onChange={(e) => setForm({ ...form, businessType: e.target.value })}
          className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        >
          <option>Bar / Pub</option>
          <option>Café / Restaurant</option>
          <option>Gym / Fitness Studio</option>
          <option>Office / Co-working</option>
          <option>Retail / Bottle Shop</option>
        </select>
      </div>

      <div>
        <label htmlFor="ws-city" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          City *
        </label>
        <input
          id="ws-city"
          type="text"
          required
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        />
      </div>

      <div>
        <label htmlFor="ws-email" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Email *
        </label>
        <input
          id="ws-email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        />
      </div>

      <div>
        <label htmlFor="ws-phone" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Phone
        </label>
        <input
          id="ws-phone"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        />
      </div>

      <div>
        <label htmlFor="ws-message" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Message
        </label>
        <textarea
          id="ws-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full min-h-[120px] p-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        />
      </div>

      {status === 'error' && feedback && (
        <p className="text-[14px] font-bold text-[#b00020]" role="alert">
          {feedback}
        </p>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn-primary w-full mt-2">
        {status === 'loading' ? <LoadingSpinner label="SENDING" /> : 'SUBMIT WHOLESALE INQUIRY'}
      </button>
    </form>
  );
}
