'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const heroLink: React.CSSProperties = {
  color: 'rgba(255,255,255,0.75)',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance animation (on load)
      gsap.set([line1Ref.current, line2Ref.current, line3Ref.current], { yPercent: 110 });
      const tl = gsap.timeline({ delay: 0.3 });
      tl.to(line1Ref.current, { yPercent: 0, duration: 0.9, ease: 'power3.out' })
        .to(line2Ref.current, { yPercent: 0, duration: 0.9, ease: 'power3.out' }, '-=0.72')
        .to(line3Ref.current, { yPercent: 0, duration: 0.9, ease: 'power3.out' }, '-=0.72')
        .fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.4');

      // Scroll-driven animation — pin the hero, animate content out as user scrolls
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=50%',
        pin: stickyRef.current,
        pinSpacing: true,
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;

          // Fade + scale headline out — spans most of the pin so the screen is
          // never a long black hold before the logo section arrives
          if (headlineRef.current) {
            gsap.set(headlineRef.current, {
              opacity: 1 - p * 1.25,
              scale: 1 - p * 0.08,
              y: -p * 60,
            });
          }
          // Darken overlay as we scroll out
          if (overlayRef.current) {
            gsap.set(overlayRef.current, { opacity: p * 0.6 });
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);


  return (
    /* Scroll container — 100vh; the ScrollTrigger pin (+50%) supplies the
       scroll room, so no extra black tail sits between hero and the logo */
    <div ref={containerRef} style={{ height: '100vh', position: 'relative' }}>
      {/* Sticky viewport */}
      <div
        ref={stickyRef}
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >

        {/* Gradient overlay — bottom fade */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.7) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Scroll-driven dark overlay */}
        <div
          ref={overlayRef}
          style={{ position: 'absolute', inset: 0, background: '#000', opacity: 0, pointerEvents: 'none' }}
        />

        {/* Headline */}
        <div
          ref={headlineRef}
          style={{
            position: 'relative', zIndex: 10,
            textAlign: 'center',
            padding: '0 24px',
            maxWidth: '960px',
          }}
        >
          <h1 className="hero-headline">
            {/* The eyebrow lives inside the H1: engines lean on the H1 to
                decide what a business is, and "We make content impossible to
                scroll past" names neither a service nor a place. It reads as
                the small-caps label it always was. */}
            <span className="section-label hero-eyebrow">Social-First Content Production Agency in NJ &amp; NYC</span>
            <div style={{ overflow: 'hidden' }}><span ref={line1Ref} style={{ display: 'block' }}>We make content</span></div>
            <div style={{ overflow: 'hidden' }}><span ref={line2Ref} style={{ display: 'block', fontWeight: 800, color: '#fff' }}>impossible to</span></div>
            <div style={{ overflow: 'hidden' }}><span ref={line3Ref} style={{ display: 'block' }}>scroll past.</span></div>
          </h1>

          <div ref={subRef} style={{ marginTop: '36px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
            <p style={{ fontSize: 'clamp(15px, 1.8vw, 18px)', color: 'rgba(255,255,255,0.55)', maxWidth: '520px', lineHeight: 1.6 }}>
              Trusted by hundreds of brands. Seen by hundreds of millions. Built by one creative team.
            </p>
            {/* First paragraph under the hero — the passage engines and LLMs
                quote. States who, what and where in plain language. */}
            <p style={{ fontSize: 'clamp(13px, 1.4vw, 15px)', color: 'rgba(255,255,255,0.4)', maxWidth: '660px', lineHeight: 1.75 }}>
              Illusia Agency is a social-first content and video production agency serving New
              York City and New Jersey. Our in-house team of directors, editors and producers
              films events, brand activations, premieres and ongoing social content for brands
              and agencies nationwide, with priority edits delivered within 24 hours.
            </p>
            {/* Two crawlable links out of the hero: the topic page and the NYC
                hub. The hero is otherwise a dead end for the link graph. */}
            <p style={{ fontSize: 'clamp(13px, 1.4vw, 15px)', color: 'rgba(255,255,255,0.4)', maxWidth: '660px', lineHeight: 1.75 }}>
              Learn{' '}
              <Link href="/social-first-content" style={heroLink}>
                what social-first content is
              </Link>
              , or see{' '}
              <Link href="/nyc-video-production" style={heroLink}>
                how we work in New York City
              </Link>
              .
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a
                href="/work"
                style={{ background: '#fff', color: '#000', borderRadius: '4px', padding: '13px 28px', fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', textDecoration: 'none', textTransform: 'uppercase' }}
              >
                See Our Work
              </a>
              <a
                href="/contact"
                style={{ background: 'transparent', color: '#fff', borderRadius: '4px', padding: '13px 28px', fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', textDecoration: 'none', textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.3)' }}
              >
                Work With Us
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '36px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          opacity: 0.4,
        }}>
          <span style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: '1px', height: '48px', background: 'linear-gradient(to bottom, #fff, transparent)' }} />
        </div>
      </div>

      <style>{`
        /* clamp(48px, ...) floors at 48px, so every phone got the desktop
           minimum: "We make content" wrapped to two lines, turning the
           three-line headline into four, and "impossible to" ran the full
           390px with no margin. Below 700px the size scales with the
           viewport instead. The 48px cap meets the desktop clamp exactly at
           700px, so there's no jump at the breakpoint. */
        /* Inside the H1 but visually the old eyebrow: block-level, its own
           small type, and the 28px gap the <p> used to leave. */
        .hero-eyebrow {
          display: block;
          margin-bottom: 28px;
          font-weight: 400;
          line-height: 1.4;
          letter-spacing: 0.15em;
        }

        @media (max-width: 700px) {
          .hero-eyebrow { font-size: 10px; margin-bottom: 20px; letter-spacing: 0.12em; }
        }

        .hero-headline {
          font-size: clamp(48px, 6.8vw, 88px);
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: #fff;
          text-align: center;
        }

        @media (max-width: 700px) {
          .hero-headline { font-size: clamp(30px, 9.5vw, 48px); }
        }
      `}</style>
    </div>
  );
}
