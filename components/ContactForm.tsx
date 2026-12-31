'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<{ loading: boolean; success?: string; error?: string }>({
    loading: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ loading: true });

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send message');

      setStatus({
        loading: false,
        success: 'Message sent successfully! I will get back to you soon.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send message';
      setStatus({ loading: false, error: message });
    }
  };

  const inputClass =
    'w-full rounded-xl px-3.5 py-2.5 text-sm border transition-all duration-200 focus:outline-none focus:border-[#2B54E8] focus:ring-2 focus:ring-[#2B54E8]/15 dark:focus:border-[#5B7CFA] dark:focus:ring-[#5B7CFA]/20 bg-white dark:bg-[var(--bg)] border-[var(--border)] text-[var(--text)] placeholder-[var(--text-faint)]';

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      {status.success && (
        <div className="p-3 rounded-xl border text-xs flex items-center gap-2 bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-medium">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {status.success}
        </div>
      )}
      {status.error && (
        <div className="p-3 rounded-xl border text-xs flex items-center gap-2 bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" /> {status.error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-semibold mb-1.5 text-[#16233B] dark:text-[#f4f6fb]">
            Your name
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClass}
            placeholder="Full name"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5 text-[#16233B] dark:text-[#f4f6fb]">
            Your email
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1.5 text-[#16233B] dark:text-[#f4f6fb]">
          Your message
        </label>
        <textarea
          required
          rows={7}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={`${inputClass} resize-none`}
          placeholder="Tell me about your project..."
        />
      </div>

      <button
        type="submit"
        disabled={status.loading}
        className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 bg-[#2B54E8] text-white hover:bg-[#1E43CC] shadow-sm cursor-pointer"
      >
        {status.loading ? (
          'Sending...'
        ) : (
          <>
            <span>Send message</span>
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>
    </form>
  );
}
