'use client';

import { useState } from 'react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Question');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', name, email, topic, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setFeedback(data.error || 'Please fill in all required fields.');
        return;
      }
      setStatus('success');
      setFeedback(data.message);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <label htmlFor="contact-name" className="block text-[12px] font-black uppercase tracking-[0.12em]">
          NAME *
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="ld-input"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-email" className="block text-[12px] font-black uppercase tracking-[0.12em]">
          EMAIL *
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="ld-input"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-topic" className="block text-[12px] font-black uppercase tracking-[0.12em]">
          TOPIC
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="ld-input"
        >
          <option>General Question</option>
          <option>Retail &amp; Wholesale</option>
          <option>Press &amp; Collaborations</option>
          <option>Merch &amp; Orders</option>
          <option>Accessibility</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-msg" className="block text-[12px] font-black uppercase tracking-[0.12em]">
          MESSAGE *
        </label>
        <textarea
          id="contact-msg"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="w-full border-[3px] border-[#000000] p-4 text-[16px]"
        />
      </div>

      <button type="submit" disabled={status === 'submitting'} className="ld-btn ld-btn-black w-full">
        {status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
      </button>

      {feedback && (
        <p
          role="status"
          className={`text-[14.5px] font-bold ${
            status === 'error' ? 'text-[#b00020]' : 'text-[#1d7a2f]'
          }`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
