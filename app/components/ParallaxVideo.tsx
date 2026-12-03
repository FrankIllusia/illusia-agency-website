'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── Hero reel ───────────────────────────────────────────────────────────────
   One cut film, replacing the six full-length recaps (5.5 minutes, 55MB) that
   used to rotate through here on a 10s timer. 42 shots, ~1.6s each.

   Two encodes: the sources top out at 960x540, so 720p is already above native
   for most shots and 1080p mostly buys a cleaner upscale on large displays.
   We pick per-viewport rather than making phones pull the big one.
──────────────────────────────────────────────────────────────────────────── */
const REEL_1080 = '/images/hero-reel-1080.mp4';
const REEL_720 = '/images/hero-reel-720.mp4';
const REEL_POSTER = '/images/hero-reel-poster.jpg';

/* Fine grain, as an inline SVG so it costs no request. Grain is what keeps
   upscaled footage from reading as soft — it gives the eye a consistent
   high-frequency texture to land on instead of the mush between real detail. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

export default function ParallaxVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  /* Safari refuses inline autoplay in Low Power Mode and Low Data Mode, and
     paints its own play button over the clip when it does. There's no way to
     suppress that overlay — the only fix is to get playback started, so retry
     on every signal that might let it through.

     Every retry is gated on the section being in view. play() forces a load
     no matter what `preload` says, so an ungated attempt on mount fetches the
     whole reel at scroll 0 — the thing preload="none" is there to prevent. */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true; // has to hold as a property, not just the attribute

    // Chose here rather than with <source media>, which browsers ignore for
    // video. Honour Data Saver when the browser exposes it.
    type Conn = { saveData?: boolean };
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    const wantsLight = conn?.saveData === true || window.innerWidth < 1280;
    video.src = wantsLight ? REEL_720 : REEL_1080;

    let inView = false;
    const attempt = () => { if (inView) video.play().catch(() => {}); };
    video.addEventListener('canplay', attempt);
    video.addEventListener('loadeddata', attempt);

    /* A user gesture lifts the block, so the visitor's first touch or scroll is
       the reliable second chance. */
    const opts = { once: true, passive: true } as const;
    window.addEventListener('touchstart', attempt, opts);
    window.addEventListener('scroll', attempt, opts);

    /* Entering view is what starts both the fetch and playback. */
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) attempt(); else video.pause();
      },
      { threshold: 0.1 }
    );
    io.observe(video);

    return () => {
      video.removeEventListener('canplay', attempt);
      video.removeEventListener('loadeddata', attempt);
      window.removeEventListener('touchstart', attempt);
      window.removeEventListener('scroll', attempt);
      io.disconnect();
    };
  }, []);

  // Parallax drift
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    gsap.fromTo(
      video,
      { yPercent: -15 },
      {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(st => { if (st.vars.trigger === section) st.kill(); });
    };
  }, []);

  const layer: React.CSSProperties = { position: 'absolute', inset: 0, pointerEvents: 'none' };

  return (
    <section
      ref={sectionRef}
      style={{ position: 'relative', height: '80vh', overflow: 'hidden', background: '#000' }}
    >
      <video
        ref={videoRef}
        poster={REEL_POSTER}
        muted
        loop
        playsInline
        /* No `autoPlay`: it overrides preload="none" and Chrome pulls the whole
           reel at scroll 0, while the section is still two screens away. The
           IntersectionObserver above calls play() when it actually comes into
           view, which is what autoPlay was for. `src` is set there too. */
        preload="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '130%',
          top: '-15%',
          objectFit: 'cover',
          display: 'block',
          /* The reel is upscaled from 960x540 masters. A touch of saturation
             and contrast makes it read richer rather than washed. */
          filter: 'saturate(1.06) contrast(1.03)',
        }}
      />

      {/* ── Glass treatment ──────────────────────────────────────────────────
          Three stacked layers that together stop the eye settling on the
          softness of the upscale: a top/bottom scrim, a vignette that pulls
          attention to the centre of frame, and fine grain over the top. */}
      <div style={{
        ...layer,
        background:
          'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.08) 38%, rgba(0,0,0,0.10) 62%, rgba(0,0,0,0.50) 100%)',
      }} />
      <div style={{
        ...layer,
        background: 'radial-gradient(120% 85% at 50% 50%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.38) 100%)',
      }} />
      <div style={{
        ...layer,
        backgroundImage: GRAIN,
        backgroundSize: '160px 160px',
        opacity: 0.16,
        mixBlendMode: 'overlay',
      }} />
    </section>
  );
}
