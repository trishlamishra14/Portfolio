'use client';

import { useState, type FormEvent } from 'react';
import Reveal from '../Reveal';

const CHIPS = [
  { label: '🤖 AI / GenAI Engineer role', subject: 'AI / GenAI Engineer role — referral / interview' },
  { label: '💼 LLM / RAG role', subject: 'LLM / RAG Engineer role' },
  { label: '📄 Send me your résumé', subject: 'Send résumé — Trishla Mishra' },
];

const SERVICE_OPTIONS = [
  'Full-time AI / GenAI Engineer role',
  'Contract / part-time AI work',
  'LLM / RAG consulting',
  'Just exploring — not sure yet',
];

const EMAIL = 'mishratrishla002@gmail.com';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, service, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Something went wrong');
      }
      setStatus('sent');
      setName('');
      setEmail('');
      setService(SERVICE_OPTIONS[0]);
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: 12,
    border: '1px solid var(--border)',
    background: 'var(--glass)',
    color: 'var(--text)',
    fontSize: 14,
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    backdropFilter: 'blur(10px)',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--muted)',
    marginBottom: 8,
    textAlign: 'left',
  };

  return (
    <Reveal as="section" id="contact" className="contact-section">
      <div className="section-eyebrow" style={{ justifyContent: 'center' }}>
        Press start
      </div>
      <h2>
        Hiring an <span className="grad">AI / GenAI Engineer?</span>
      </h2>
      <p>
        I&apos;m open to full-time AI / GenAI roles. One short call to walk
        you through the production agents, RAG, and document-AI systems I
        already ship — then you decide.
      </p>

      <div
        style={{
          margin: '0 auto 32px',
          display: 'flex',
          justifyContent: 'center',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <a
          href="/Trishla_Mishra_AI_Engineer_Resume.pdf"
          className="btn-primary"
          download
        >
          📄 Download résumé (PDF)
        </a>
        <a
          href="https://www.linkedin.com/in/trishla-mishra14/"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          LinkedIn →
        </a>
      </div>

      {status === 'sent' ? (
        <div
          style={{
            maxWidth: 520,
            margin: '0 auto',
            padding: '32px 28px',
            border: '1px solid var(--neon-1)',
            borderRadius: 16,
            background: 'rgba(168, 85, 247, 0.08)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 12 }}>✉️</div>
          <h3 style={{ fontSize: 22, marginBottom: 8 }}>Got it.</h3>
          <p style={{ color: 'var(--muted)', margin: 0 }}>
            I&apos;ll reply within 24 hours. Usually faster.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            style={{
              marginTop: 20,
              fontSize: 12,
              color: 'var(--neon-1)',
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
          >
            Send another →
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: 520,
            margin: '0 auto',
            display: 'grid',
            gap: 18,
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <label htmlFor="name" style={labelStyle}>
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="email" style={labelStyle}>
                Email *
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label htmlFor="service" style={labelStyle}>
              What are you reaching out about?
            </label>
            <select
              id="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              style={{ ...inputStyle, cursor: 'pointer' }}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt} style={{ background: '#0b0118' }}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" style={labelStyle}>
              Quick note *
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Company, role, and what made you reach out — even one paragraph is plenty."
              required
              rows={4}
              style={{ ...inputStyle, resize: 'vertical', minHeight: 110, fontFamily: 'inherit' }}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-primary"
            style={{
              justifyContent: 'center',
              width: '100%',
              opacity: status === 'sending' ? 0.7 : 1,
              cursor: status === 'sending' ? 'wait' : 'pointer',
            }}
          >
            {status === 'sending' ? 'Sending…' : 'Send the note →'}
          </button>

          {status === 'error' && (
            <div
              style={{
                fontSize: 13,
                color: '#ff7676',
                textAlign: 'center',
                marginTop: -4,
              }}
            >
              Couldn&apos;t send: {errorMsg}. Try the email link below ↓
            </div>
          )}
        </form>
      )}

      <div
        style={{
          margin: '40px auto 0',
          fontSize: 11,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
        }}
      >
        — or send a quick email —
      </div>

      <div className="quick-chips">
        {CHIPS.map((c) => (
          <a
            key={c.label}
            className="chip"
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(c.subject)}`}
          >
            {c.label}
          </a>
        ))}
      </div>

      <div className="reply-fast">⚡ I REPLY FAST. LIKE REALLY FAST.</div>
    </Reveal>
  );
}
