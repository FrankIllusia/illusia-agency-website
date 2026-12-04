'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { NAV } from '@/lib/seo';

/* Every tab is now its own page. Google treats /#work as the homepage, so
   while these were anchors there was nothing for it to offer as a sitelink.
   Labels come from lib/seo.ts so the header, the overlay, the footer and the
   BreadcrumbList all use identical anchor text. */
const links = NAV.map(p => ({ label: p.label, href: p.path }));

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navReady, setNavReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    // If already loaded this session, show nav immediately
    if (sessionStorage.getItem('illusiaLoaded')) {
      setNavReady(true);
      return;
    }
    const onLoaded = () => setNavReady(true);
    window.addEventListener('illusiaLoaded', onLoaded);
    return () => window.removeEventListener('illusiaLoaded', onLoaded);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        /* The pill keeps the hamburger on phones and tablets; from 900px the
           five tabs show as text, which is the site-wide nav Google sees. */
        @media (min-width: 900px) {
          .nav-desktop { display: flex !important; }
          .nav-burger  { display: none !important; }
        }
      `}</style>

      {/* Floating pill nav */}
      <div style={{
        position: 'fixed',
        top: '20px',
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 12px',
        pointerEvents: 'none',
        opacity: navReady ? 1 : 0,
        transition: 'opacity 0.4s ease',
      }}>
        <nav style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(10,10,10,0.82)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '100px',
          border: '1px solid rgba(255,255,255,0.08)',
          padding: isMobile ? '0 10px 0 14px' : '0 20px 0 24px',
          height: isMobile ? '44px' : '56px',
          width: '100%',
          maxWidth: '1360px',
          pointerEvents: 'all',
        }}>

          {/* Left — text nav on desktop, hamburger below 900px.
              Both are in the server HTML: the desktop set is what Google
              reads as the site-wide nav, and the overlay below is a real
              list of <a> too, not markup that appears only after a click. */}
          <div className="nav-desktop" style={{ display: 'none', alignItems: 'center', gap: '26px' }}>
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.72)',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#fff')}
                onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.72)')}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <button
            className="nav-burger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px', display: 'flex', flexDirection: 'column',
              gap: '5px', flexShrink: 0,
            }}
          >
            <span style={{
              display: 'block', width: '20px', height: '1.5px', background: '#fff',
              transition: 'transform 0.25s',
              transform: menuOpen ? 'rotate(45deg) translateY(6.5px)' : 'none',
            }} />
            <span style={{
              display: 'block', width: '20px', height: '1.5px', background: '#fff',
              transition: 'opacity 0.25s',
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              display: 'block', width: '20px', height: '1.5px', background: '#fff',
              transition: 'transform 0.25s',
              transform: menuOpen ? 'rotate(-45deg) translateY(-6.5px)' : 'none',
            }} />
          </button>

          {/* Center — logo */}
          <Link
            href="/"
            style={{
              position: 'absolute', left: '50%', transform: 'translateX(-50%)',
              textDecoration: 'none', display: 'flex', alignItems: 'center',
              opacity: navReady ? 1 : 0,
              transition: 'opacity 0.3s ease',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/illusia-logo.png"
              alt="Illusia"
              style={{ height: isMobile ? '20px' : '28px', width: 'auto' }}
            />
          </Link>

          {/* Right — CTA pill */}
          <a
            href="/contact"
            onClick={closeMenu}
            style={{
              display: 'flex', alignItems: 'center', gap: '4px',
              background: '#fff',
              color: '#000',
              borderRadius: '100px',
              padding: isMobile ? '6px 10px' : '8px 18px',
              fontSize: isMobile ? '9px' : '11px',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textDecoration: 'none',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.88)')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.background = '#fff')}
          >
            Work With Us
            <span style={{ fontSize: '13px' }}>↗</span>
          </a>

        </nav>
      </div>

      {/* Full-screen menu overlay */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 99,
        background: 'rgba(0,0,0,0.97)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '12px',
        pointerEvents: menuOpen ? 'all' : 'none',
        opacity: menuOpen ? 1 : 0,
        transition: 'opacity 0.3s',
      }}>
        {links.map(l => (
          <Link
            key={l.href}
            href={l.href}
            onClick={closeMenu}
            style={{
              color: '#fff',
              fontSize: 'clamp(36px, 7vw, 72px)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.4')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
          >
            {l.label}
          </Link>
        ))}
        <a
          href="/contact"
          onClick={closeMenu}
          style={{
            marginTop: '32px',
            background: '#fff', color: '#000',
            borderRadius: '100px',
            padding: '14px 36px',
            fontSize: '12px', fontWeight: 600,
            letterSpacing: '0.08em',
            textDecoration: 'none', textTransform: 'uppercase',
          }}
        >
          Work With Us ↗
        </a>
      </div>
    </>
  );
}
