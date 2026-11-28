// ============================================================
// 61st Sec — Contact Form Component (§6 Exact Sizes)
// One column, max-width 640px, field gap 14px, 52px inputs / min 120px textarea
// ============================================================
'use client';

import { useState } from 'react';
import { validateEmail } from '@/lib/validators';
import { LoadingSpinner } from '@/components/brand/SecondCounter';

export function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'General',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please enter your name and message.');
      return;
    }
    const emailCheck = validateEmail(form.email);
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
        body: JSON.stringify({ type: 'contact', ...form }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setFeedback(data.error || 'Could not send message.');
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
        <p className="font-display text-[26px] font-black uppercase">MESSAGE SENT</p>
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
        <label htmlFor="c-name" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Name *
        </label>
        <input
          id="c-name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        />
      </div>

      <div>
        <label htmlFor="c-email" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Email *
        </label>
        <input
          id="c-email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        />
      </div>

      <div>
        <label htmlFor="c-topic" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Topic
        </label>
        <select
          id="c-topic"
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          className="w-full h-[52px] px-[14px] text-[16px] bg-[#ffffff] border-[3px] border-[#000000] text-[#0a0a0a]"
        >
          <option>General</option>
          <option>Batch 1 / Notify Me</option>
          <option>Wholesale</option>
          <option>Careers</option>
          <option>Press</option>
        </select>
      </div>

      <div>
        <label htmlFor="c-message" className="block text-[13.5px] font-bold uppercase tracking-[0.04em] text-[#0a0a0a] mb-1.5">
          Message *
        </label>
        <textarea
          id="c-message"
          rows={5}
          required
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
        {status === 'loading' ? <LoadingSpinner label="SENDING" /> : 'SEND MESSAGE'}
      </button>
    </form>
  );
}
