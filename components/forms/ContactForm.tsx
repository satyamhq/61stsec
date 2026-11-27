// ============================================================
// 61st Sec — Contact Form Component
// ============================================================
'use client';

import { useState } from 'react';
import { validateEmail } from '@/lib/validators';
import { WatchSpinner } from '@/components/brand/WatchCounter';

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
      <div className="p-6 border border-[#C9A227] bg-[#C9A227]/15 text-[#C9A227]" role="status">
        <p className="font-display text-2xl uppercase">MESSAGE SENT</p>
        <p className="text-sm mt-1">{feedback}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 bg-[#111111] border border-white/15 p-6 sm:p-8">
      <div>
        <label htmlFor="c-name" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
          Name *
        </label>
        <input
          id="c-name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
        />
      </div>

      <div>
        <label htmlFor="c-email" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
          Email *
        </label>
        <input
          id="c-email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
        />
      </div>

      <div>
        <label htmlFor="c-topic" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
          Topic
        </label>
        <select
          id="c-topic"
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-white/25 text-white focus:border-[#C9A227] outline-none"
        >
          <option>General</option>
          <option>Batch 1 / Notify Me</option>
          <option>Wholesale</option>
          <option>Careers</option>
          <option>Press</option>
        </select>
      </div>

      <div>
        <label htmlFor="c-message" className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
          Message *
        </label>
        <textarea
          id="c-message"
          rows={5}
          required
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
        {status === 'loading' ? <WatchSpinner label="SENDING" /> : 'SEND MESSAGE'}
      </button>
    </form>
  );
}
