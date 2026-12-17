'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── Statement band ──────────────────────────────────────────────────────────
   Two rows of the same phrase, one filled and one outlined, running in
   opposite directions. The motion is two things layered, which is what gives
   it the parallax read:

     the inner track  — a continuous CSS marquee, so the band is alive even
                        when the page is still
     the outer row    — a GSAP scroll offset on top, so scrolling pushes the
                        rows apart

   The two rows are offset in opposite directions at different rates, so the
   filled and outlined copies never line up vertically as they pass.

   Seamlessness comes from the track holding the phrase twice and translating
   exactly -50%: the second half is under the cursor at the moment the first
   half leaves, so the loop point is invisible. Any other distance shows a jump.
──────────────────────────────────────────────────────────────────────────── */

const PHRASE = 'We Breathe Social Content';
/* One copy of the phrase measures about 1.3x the viewport width at every
   size the clamp produces, so three per half is already ~4x the screen —
   more than the loop and the scroll offset can ever consume. Six doubled the
   composited layer for nothing, which is felt on a phone before a desktop. */
const REPEATS = 3;

export default function StatementBand() {
  const rootRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
        onUpdate: self => {
          // -0.5..0.5 across the band's travel through the viewport, so the
          // rows sit at their neutral offset when the band is centered.
          const p = self.progress - 0.5;
          gsap.set(topRef.current, { xPercent: p * -14 });
          gsap.set(botRef.current, { xPercent: p * 14 });
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const words = Array.from({ length: REPEATS }, (_, i) => (
    <span key={i} className="sb-word">
      {PHRASE}
    </span>
  ));

  return (
    <section
      ref={rootRef}
      className="sb"
      aria-label={PHRASE}
      style={{ overflow: 'hidden' }}
    >
      {/* aria-hidden on the visual rows: the phrase is on the section once,
          so a screen reader hears it a single time rather than twelve. */}
      <div ref={topRef} className="sb-row" aria-hidden="true">
        <div className="sb-track sb-fill">
          {words}
          {words}
        </div>
      </div>
      <div ref={botRef} className="sb-row" aria-hidden="true">
        <div className="sb-track sb-outline">
          {words}
          {words}
        </div>
      </div>

      <style>{`
        .sb { padding: 96px 0 104px; }
        .sb-row { overflow: hidden; width: 100%; }
        .sb-track {
          display: flex;
          width: max-content;
          /* Deliberately NOT var(--font-heading).
             -webkit-text-stroke outlines every contour in a glyph, and
             variable fonts keep their overlapping contours unmerged, because
             unioned outlines cannot interpolate between weights. Stroking one
             therefore draws the crossbar of an A, the arms of an F and every
             other internal seam as its own shape. Inter does it at every
             weight; so does the macOS system face, which is also variable.
             A static grotesque has merged outlines and strokes cleanly, and
             Helvetica/Arial are on effectively every machine, so the band
             costs no extra font download. Verified against both, filled and
             outlined. */
          font-family: 'Helvetica Neue', Helvetica, Arial, 'Liberation Sans', sans-serif;
          font-weight: 700;
          font-size: clamp(42px, 8.4vw, 132px);
          line-height: 0.98;
          letter-spacing: -0.03em;
          text-transform: uppercase;
          white-space: nowrap;
          will-change: transform;
        }
        /* One space-width gap between repeats, matching the reference — no
           bullet or divider, the phrase simply runs on. */
        .sb-word { display: inline-block; padding-right: 0.32em; }
        .sb-fill { color: #fff; }
        .sb-outline {
          color: transparent;
          -webkit-text-stroke: 1.25px rgba(255,255,255,0.55);
        }
        /* Hairline strokes disappear on a low-DPI screen; thicken slightly. */
        @media (-webkit-max-device-pixel-ratio: 1.5) {
          .sb-outline { -webkit-text-stroke-width: 1.5px; }
        }
        .sb-fill, .sb-outline { animation: sb-marquee 38s linear infinite; }
        /* The outlined row runs the other way, so the two never travel as a
           block — that counter-motion is most of the effect. */
        .sb-outline { animation-direction: reverse; animation-duration: 46s; }

        @keyframes sb-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        @media (max-width: 760px) {
          /* Less dead space either side on a phone, where the band is a
             larger share of the screen than it is on a monitor. */
          .sb { padding: 56px 0 60px; }
          .sb-fill, .sb-outline { animation-duration: 22s; }
          .sb-outline { animation-duration: 28s; }
          /* A hairline stroke at 42px reads thinner than the same stroke at
             132px, so it needs a touch more weight to survive. */
          .sb-outline { -webkit-text-stroke-width: 1.1px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sb-fill, .sb-outline { animation: none; }
        }
      `}</style>
    </section>
  );
}
