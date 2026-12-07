'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VideoOrbit from './VideoOrbit';
import { ParallaxY, Reveal, ScrubText } from './fx';
import Link from 'next/link';
import { ADDRESS_LINE, SITE } from '@/lib/site';

gsap.registerPlugin(ScrollTrigger);

const CHARS = '0123456789';

function scrambleTo(el: HTMLElement, finalValue: string, duration = 1.1) {
  const numeric = finalValue.replace(/[^0-9]/g, '');
  const prefix  = finalValue.replace(/[0-9]+/, '');   // e.g. "" for "2023"
  const suffix  = finalValue.slice(numeric.length + prefix.length - (prefix.length ? prefix.length : 0));

  if (!numeric) {
    // Pure text (NJ/NYC) — character scramble
    let iterations = 0;
    const totalFrames = Math.floor(duration * 30);
    const interval = setInterval(() => {
      el.textContent = finalValue
        .split('')
        .map((char, i) => {
          if (char === '/' || char === '+' || char === ' ') return char;
          if (iterations / totalFrames > i / finalValue.length) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');
      iterations++;
      if (iterations >= totalFrames) {
        el.textContent = finalValue;
        clearInterval(interval);
      }
    }, 1000 / 30);
    return;
  }

  // Numeric scramble — count up with random digit noise
  const target = parseInt(numeric, 10);
  let frame = 0;
  const totalFrames = Math.floor(duration * 50);

  const interval = setInterval(() => {
    const progress = frame / totalFrames;
    // easeOutExpo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(eased * target);

    // Add digit noise during early frames
    const noise = progress < 0.85
      ? String(current + Math.floor(Math.random() * (target * 0.08)))
          .slice(0, String(target).length)
      : String(current);

    el.textContent = finalValue.replace(numeric, noise.padStart(0, '0'));
    frame++;
    if (frame > totalFrames) {
      el.textContent = finalValue;
      clearInterval(interval);
    }
  }, 1000 / 50);
}

export default function About() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          const statEls = statsRef.current?.querySelectorAll('[data-stat]');
          statEls?.forEach((el, i) => {
            const final = el.getAttribute('data-stat') || '';
            setTimeout(() => scrambleTo(el as HTMLElement, final, 1.1), i * 120);
          });
        },
        // The values are rendered server-side (see below), so there is
        // nothing to reveal if the animation never runs.
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" style={{ background: 'transparent', padding: '100px 0 120px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>

        {/* Label + divider */}
        <Reveal y={18} duration={0.7}>
          <p className="section-label" style={{ marginBottom: '20px', color: 'rgba(255,255,255,0.35)' }}>
            Who We Are
          </p>
        </Reveal>
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '56px' }} />

        {/* ── Entity block (SEO-036 / A1) ───────────────────────────────────
            A short, factual, quotable paragraph: who, where, founded, by whom,
            team size, what we make, how fast. This is the passage answer
            engines lift when asked "what is Illusia Agency" — it is written to
            be extracted, not to be read as marketing. Renders on / and /about,
            since both mount this component. */}
        <div style={{ marginBottom: '56px', maxWidth: '820px' }}>
          <h2
            style={{
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.4)',
              marginBottom: '16px',
            }}
          >
            What is Illusia Agency?
          </h2>
          <p style={{ fontSize: 'clamp(15px, 1.6vw, 17px)', color: 'rgba(255,255,255,0.62)', lineHeight: 1.8 }}>
            Illusia Agency (Illusia Agency LLC, formerly PJR Agency) is a social-first video
            production and content agency based at{' '}
            <Link href="/new-jersey-video-production" style={{ color: '#fff' }}>
              {ADDRESS_LINE}
            </Link>
            . Founded in {SITE.foundingDate} by {SITE.founders[0].name} and {SITE.founders[1].name},
            a {SITE.stats.team}-person in-house team produces{' '}
            <Link href="/services/event-video-production" style={{ color: '#fff' }}>
              event and brand-activation video
            </Link>
            ,{' '}
            <Link href="/services/social-media-content" style={{ color: '#fff' }}>
              short-form social content
            </Link>
            , brand films and UGC for brands and agencies across New Jersey, New York City and
            nationwide, with priority edits delivered within 24 hours.
          </p>
        </div>

        {/* Large statement — lights up word by word as you scroll past it */}
        <ScrubText>
          <h2 style={{
            fontSize: 'clamp(24px, 3.2vw, 52px)',
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            maxWidth: '900px',
            marginBottom: '80px',
          }}>
            A creative production company built for brands and public figures worldwide.
          </h2>
        </ScrubText>

        {/* Image + text row */}
        <div className="about-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center',
        }}>
          {/* Left — video fan. Parallax drifts the whole block, not its
              contents, so nothing clips against the rounded crop. */}
          <ParallaxY offset={26}>
            <div style={{ aspectRatio: '4/3', borderRadius: '16px', overflow: 'hidden' }}>
              <VideoOrbit />
            </div>
          </ParallaxY>

          {/* Right — description + CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {/* Two paragraphs share one slot so the column's 48px gap still
                separates copy from stats, not sentence from sentence. */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <Reveal><p style={{
                fontSize: 'clamp(15px, 1.6vw, 18px)',
                color: 'rgba(255,255,255,0.65)',
                lineHeight: 1.75,
                maxWidth: '480px',
              }}>
                {SITE.boilerplate}
              </p></Reveal>

              <Reveal><p style={{
                fontSize: 'clamp(15px, 1.6vw, 18px)',
                color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.75,
                maxWidth: '480px',
              }}>
                We become the full content marketing arm of your business — managing strategy, production, and distribution so your brand shows up with consistency and authority across every platform. Every partner we take on gets a team fully committed to building a high-end, trustworthy presence worth following.
              </p></Reveal>
            </div>

            {/* Stats */}
            {/* The values used to ship as "—" and be filled in by the
                scramble animation, so crawlers and AI fetchers read
                "— Organic views — Active brands". They are server-rendered
                now; the count-up just animates over text that is already
                there. Figures come from lib/site.ts. */}
            <div ref={statsRef} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', maxWidth: '360px' }}>
              {[
                { stat: SITE.stats.views,   label: 'Organic views' },
                { stat: SITE.stats.brands,  label: 'Active brands' },
                { stat: SITE.stats.founded, label: 'Founded' },
                { stat: SITE.stats.hq,      label: 'HQ' },
              ].map(item => (
                <div key={item.label} style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px' }}>
                  <p
                    data-stat={item.stat}
                    style={{
                      // The HQ value is twice the length of the figures
                      // it sits beside and wrapped onto two lines at 24px,
                      // shunting its label out of alignment with the others.
                      fontSize: item.stat.length > 8 ? '17px' : '24px',
                      fontWeight: 600,
                      color: '#fff',
                      letterSpacing: '-0.02em',
                      fontVariantNumeric: 'tabular-nums',
                      whiteSpace: 'nowrap',
                      lineHeight: item.stat.length > 8 ? 1.6 : 1.2,
                    }}
                  >
                    {item.stat}
                  </p>
                  <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '4px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{item.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <a
                href="mailto:parker@illusiaagency.com?subject=We%27re%20Interested%20In%20Working%20Together!"
                style={{ width: '52px', height: '52px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', flexShrink: 0, transition: 'transform 0.2s' }}
                onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.08)')}
                onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)')}
              >
                <span style={{ fontSize: '20px', color: '#000', lineHeight: 1 }}>↗</span>
              </a>
              <a
                href="mailto:parker@illusiaagency.com?subject=We%27re%20Interested%20In%20Working%20Together!"
                style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}
              >
                Work With Us
              </a>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          #about .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          #about h2 { margin-bottom: 48px !important; }
        }
        @media (max-width: 700px) {
          #about { padding: 64px 0 80px !important; }
          #about > div { padding: 0 24px !important; }
        }
      `}</style>
    </section>
  );
}
