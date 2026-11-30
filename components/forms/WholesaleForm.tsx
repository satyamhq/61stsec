// ============================================================
// 61st Sec — Wholesale Inquiry Form (/pages/sell-61st-sec)
// ============================================================
'use client';

import { useState } from 'react';

export function WholesaleForm() {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [businessType, setBusinessType] = useState('Retail / Grocery');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');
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
        body: JSON.stringify({
          type: 'wholesale',
          name,
          business,
          businessType,
          city,
          email,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus('error');
        setFeedback(data.error || 'Please check required fields.');
        return;
      }
      setStatus('success');
      setFeedback(data.message);
      setName('');
      setBusiness('');
      setCity('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="ws-name" className="block text-[12px] font-black uppercase tracking-[0.12em]">
            YOUR NAME *
          </label>
          <input
            id="ws-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="ld-input"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ws-biz" className="block text-[12px] font-black uppercase tracking-[0.12em]">
            BUSINESS NAME *
          </label>
          <input
            id="ws-biz"
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            required
            className="ld-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="ws-type" className="block text-[12px] font-black uppercase tracking-[0.12em]">
            BUSINESS TYPE
          </label>
          <select
            id="ws-type"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className="ld-input"
          >
            <option>Retail / Grocery</option>
            <option>Cafe / Restaurant</option>
            <option>Gym / Fitness</option>
            <option>Hospitality / Events</option>
            <option>Distributor</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ws-city" className="block text-[12px] font-black uppercase tracking-[0.12em]">
            CITY / REGION *
          </label>
          <input
            id="ws-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            className="ld-input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="ws-email" className="block text-[12px] font-black uppercase tracking-[0.12em]">
          WORK EMAIL *
        </label>
        <input
          id="ws-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="ld-input"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="ws-msg" className="block text-[12px] font-black uppercase tracking-[0.12em]">
          NOTES
        </label>
        <textarea
          id="ws-msg"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border-[3px] border-[#000000] p-4 text-[16px]"
        />
      </div>

      <button type="submit" disabled={status === 'submitting'} className="ld-btn ld-btn-black w-full">
        {status === 'submitting' ? 'SUBMITTING...' : 'SUBMIT WHOLESALE INQUIRY'}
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
