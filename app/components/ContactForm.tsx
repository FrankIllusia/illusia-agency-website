'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── Contact form ────────────────────────────────────────────────────────────
   Lifted out of Services so /contact can own it as a page while the homepage
   keeps it as a section. `heading` lets the caller decide the wording; the
   page passes its own <h1> above and sets `heading={null}`.
──────────────────────────────────────────────────────────────────────────── */

export default function ContactForm({
  heading = 'Ready to elevate your brand?',
  eyebrow = "Let's Build",
  withAnchor = true,
}: {
  heading?: string | null;
  eyebrow?: string | null;
  withAnchor?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.srv-cta', { yPercent: 110 });
      ScrollTrigger.create({
        trigger: '.srv-cta-wrap',
        start: 'top 85%',
        once: true,
        onEnter: () => gsap.to('.srv-cta', { yPercent: 0, duration: 0.8, ease: 'power3.out' }),
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  const inputStyle = (name: string): React.CSSProperties => ({
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: `1px solid ${focused === name ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)'}`,
    borderRadius: '6px',
    padding: '14px 16px',
    fontSize: '14px',
    color: '#fff',
    outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  });

  return (
    <div ref={wrapRef}>
      {heading && (
        <div
          {...(withAnchor ? { id: 'contact' } : {})}
          style={{ maxWidth: '680px', margin: '64px auto 40px', scrollMarginTop: '96px' }}
        >
          {eyebrow && <p className="section-label" style={{ marginBottom: '14px' }}>{eyebrow}</p>}
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 500, color: '#fff', lineHeight: 1.05 }}>
            {heading}
          </h2>
        </div>
      )}
{/* Contact Form */}
      <div className="srv-cta-wrap" style={{ overflow: 'hidden' }}>
        <div className="srv-cta" style={{ maxWidth: '680px', margin: '0 auto' }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <p style={{ fontSize: '18px', color: '#fff', fontWeight: 500, marginBottom: '8px' }}>We&apos;ll be in touch.</p>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>Thanks for reaching out — we typically respond within 24 hours.</p>
            </div>
          ) : (
            <form
              onSubmit={async e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                setSending(true);
                setSendError(false);
                /* The response used to be discarded in a finally block, so a
                   500 from the mail transport still rendered "We'll be in
                   touch." — enquiries were being dropped with the sender
                   told they'd landed. Only confirm on a genuine ok. */
                try {
                  const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      firstName: fd.get('firstName'),
                      lastName: fd.get('lastName'),
                      email: fd.get('email'),
                      business: fd.get('business'),
                      description: fd.get('description'),
                    }),
                  });
                  if (!res.ok) throw new Error(`contact endpoint returned ${res.status}`);
                  setSubmitted(true);
                } catch (err) {
                  console.error(err);
                  setSendError(true);
                } finally {
                  setSending(false);
                }
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <div className="form-name-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '8px' }}>First Name</label>
                  <input name="firstName" type="text" required placeholder="Jack" style={inputStyle('first')} onFocus={() => setFocused('first')} onBlur={() => setFocused(null)} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '8px' }}>Last Name</label>
                  <input name="lastName" type="text" required placeholder="Black" style={inputStyle('last')} onFocus={() => setFocused('last')} onBlur={() => setFocused(null)} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '8px' }}>Email</label>
                <input name="email" type="email" required placeholder="you@company.com" style={inputStyle('email')} onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '8px' }}>Business Name</label>
                <input name="business" type="text" required placeholder="Business Name" style={inputStyle('business')} onFocus={() => setFocused('business')} onBlur={() => setFocused(null)} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '8px' }}>Project Description</label>
                <textarea name="description" required rows={5} placeholder="Tell us about your project, goals, and timeline..." style={{ ...inputStyle('project'), resize: 'vertical' }} onFocus={() => setFocused('project')} onBlur={() => setFocused(null)} />
              </div>
              <button
                type="submit"
                disabled={sending}
                style={{ alignSelf: 'flex-start', background: '#fff', color: '#000', border: 'none', borderRadius: '6px', padding: '16px 40px', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: sending ? 'wait' : 'pointer', transition: 'opacity 0.2s', fontFamily: 'inherit', opacity: sending ? 0.6 : 1 }}
                onMouseEnter={e => { if (!sending) (e.currentTarget as HTMLButtonElement).style.opacity = '0.85'; }}
                onMouseLeave={e => { if (!sending) (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
              >
                {sending ? 'Sending...' : 'Submit'}
              </button>
              {sendError && (
                <p role="alert" style={{ fontSize: '13px', color: '#ff8a8a', lineHeight: 1.6 }}>
                  Something went wrong sending your message. Please email us directly at{' '}
                  <a href="mailto:parker@illusiaagency.com" style={{ color: '#ff8a8a', textDecoration: 'underline' }}>
                    parker@illusiaagency.com
                  </a>.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
