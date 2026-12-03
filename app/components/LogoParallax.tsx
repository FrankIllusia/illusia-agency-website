'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 358;
const FRAME_W = 1280;
const FRAME_H = 720;

export default function LogoParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // On portrait the logo would otherwise sit small inside a contained 16:9
    // frame; nudge it up so it reads at the intended size.
    const PORTRAIT_FILL = 1.44;

    // Cover-fit on landscape screens; contain-fit (boosted) on portrait ones.
    // The frames are 16:9 — plain cover on a tall phone crops to ~30% of the
    // image and beheads the logo; the background is black so the letterbox is
    // invisible.
    const drawFrame = (img: HTMLImageElement) => {
      const cw = canvas.width, ch = canvas.height;
      const portrait = ch > cw;
      const scale = portrait
        ? Math.min(cw / FRAME_W, ch / FRAME_H) * PORTRAIT_FILL
        : Math.max(cw / FRAME_W, ch / FRAME_H);
      const sw = FRAME_W * scale, sh = FRAME_H * scale;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);
    };

    const setSize = () => {
      // Size the backing store to the device pixel ratio so the logo is sharp
      // on retina/phone screens instead of a scaled-up low-res blur. Cap the
      // ratio so the canvas never balloons past what the 1280px frames warrant.
      // Cap lower on touch devices: a 2.5x canvas is heavier to redraw every
      // scroll tick and that is what makes the sequence stutter on phones.
      const maxDpr = window.matchMedia('(hover: none)').matches ? 2 : 2.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      // Resizing clears the canvas — repaint the current frame so rotating a
      // phone (or resizing the window) doesn't leave it blank until scroll.
      const frame = framesRef.current[Math.max(currentFrameRef.current, 0)];
      if (frame) drawFrame(frame);
    };
    setSize();
    window.addEventListener('resize', setSize);

    /* The 358 frames are ~18MB. Firing them all on mount — 358 parallel
       requests — saturated the connection while the hero was still painting
       and was, by a wide margin, the heaviest thing on the page.

       Instead: frame 0 immediately, so the canvas is never blank, and the
       rest once the section is within a viewport of the scroll position, in
       small sequential batches. onUpdate below already no-ops on a frame
       that has not arrived, so a partially loaded sequence just means a
       coarser flipbook for a moment, never a broken one. */
    framesRef.current = new Array(FRAME_COUNT).fill(null);
    let cancelled = false;

    const loadFrame = (i: number) =>
      new Promise<void>(resolve => {
        const img = new Image();
        img.src = `/images/blade-frames/${String(i).padStart(4, '0')}.webp`;
        const done = () => {
          framesRef.current[i] = img;
          if (i === 0 && currentFrameRef.current < 0) drawFrame(img);
          resolve();
        };
        img.onload = done;
        img.onerror = () => resolve();
      });

    void loadFrame(0);

    const BATCH = 8;
    const loadRest = async () => {
      for (let i = 1; i < FRAME_COUNT && !cancelled; i += BATCH) {
        await Promise.all(
          Array.from({ length: Math.min(BATCH, FRAME_COUNT - i) }, (_, k) => loadFrame(i + k))
        );
      }
    };

    /* Two gates, both of which must open. The section sits directly under
       the hero, so an IntersectionObserver alone fires at scroll 0 and the
       sequence still races the hero for bandwidth. Waiting for `load` as
       well means the hero's LCP is already settled before 18MB of frames
       starts arriving. */
    let seen = false;
    let loaded = document.readyState === 'complete';
    const maybeStart = () => {
      if (!seen || !loaded) return;
      void loadRest();
    };

    const io = new IntersectionObserver(
      entries => {
        if (!entries.some(e => e.isIntersecting)) return;
        io.disconnect();
        seen = true;
        maybeStart();
      },
      // Half a viewport of lead time: the frames are arriving well before
      // the section is actually scrubbing.
      { rootMargin: '50% 0px' }
    );
    io.observe(container);

    const onLoad = () => { loaded = true; maybeStart(); };
    if (!loaded) window.addEventListener('load', onLoad, { once: true });

    const st = ScrollTrigger.create({
      trigger: container,
      // Start while the section is still rising into view so the logo is
      // already spinning as it appears — no static black lead-in.
      start: 'top 80%',
      end: 'bottom top',
      // A small scrub lag eases the frame progression instead of snapping it
      // 1:1 to every scroll delta — this is what makes the spin read as smooth
      // parallax rather than a jumpy flipbook, especially on mobile.
      scrub: 0.6,
      onUpdate: (self) => {
        const idx = Math.min(Math.round(self.progress * (FRAME_COUNT - 1)), FRAME_COUNT - 1);
        if (idx === currentFrameRef.current) return;
        currentFrameRef.current = idx;
        const frame = framesRef.current[idx];
        if (frame) drawFrame(frame);
      },
    });

    return () => {
      cancelled = true;
      io.disconnect();
      window.removeEventListener('load', onLoad);
      window.removeEventListener('resize', setSize);
      st.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ height: '175vh', position: 'relative', background: '#000' }}
    >
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, #000 0%, transparent 40%, transparent 60%, #000 100%)',
          pointerEvents: 'none',
        }} />
      </div>
    </div>
  );
}
