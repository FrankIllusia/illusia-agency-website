import type { Metadata } from 'next';
import Link from 'next/link';
import { ADDRESS_LINE, SITE } from '@/lib/site';
import { NAV, RESOURCE_PAGES } from '@/lib/seo';

/* ── 404 ─────────────────────────────────────────────────────────────────────
   Next's default returns the right status but borrows the homepage's title,
   OG tags and canonical — so a missing URL claimed to *be* the homepage. This
   page keeps the 404 status and the noindex, states its own identity, and
   deliberately sets no canonical: pointing one at `/` tells Google the dead
   URL is a duplicate of the homepage, which is how 404s turn into soft 200s.
──────────────────────────────────────────────────────────────────────────── */

const DESCRIPTION =
  "That page isn't on illusiaagency.com. Go to our work, services or contact pages, or reach the Howell, NJ video production team to start a project.";

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found | Illusia Agency' },
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  /* Explicitly null, not merely omitted: the root layout sets a canonical and
     Next inherits it, so a missing URL was claiming to be the homepage. That
     is how a 404 gets treated as a soft 200. */
  alternates: { canonical: null },
  openGraph: {
    title: 'Page Not Found | Illusia Agency',
    description: DESCRIPTION,
    siteName: SITE.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Page Not Found | Illusia Agency',
    description: DESCRIPTION,
  },
};

const linkStyle: React.CSSProperties = {
  color: 'rgba(255,255,255,0.6)',
  textDecoration: 'none',
  fontSize: '14px',
  borderBottom: '1px solid rgba(255,255,255,0.18)',
  paddingBottom: '2px',
};

export default function NotFound() {
  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '140px 32px 120px' }}>
      <p
        style={{
          fontSize: '11px',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.35)',
          marginBottom: '18px',
        }}
      >
        404
      </p>
      <h1
        style={{
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 500,
          color: '#fff',
          letterSpacing: '-0.03em',
          lineHeight: 1.05,
          maxWidth: '680px',
        }}
      >
        That page isn&apos;t here.
      </h1>
      <p
        style={{
          marginTop: '20px',
          fontSize: '16px',
          color: 'rgba(255,255,255,0.5)',
          lineHeight: 1.8,
          maxWidth: '620px',
        }}
      >
        It may have moved, or the link may be wrong. Here is everything else on the site.
      </p>

      <nav aria-label="Site" style={{ marginTop: '40px', display: 'flex', flexWrap: 'wrap', gap: '14px 28px' }}>
        <Link href="/" style={linkStyle}>
          Home
        </Link>
        {NAV.map(p => (
          <Link key={p.path} href={p.path} style={linkStyle}>
            {p.label}
          </Link>
        ))}
        {RESOURCE_PAGES.map(p => (
          <Link key={p.path} href={p.path} style={linkStyle}>
            {p.label}
          </Link>
        ))}
      </nav>

      <address
        style={{
          fontStyle: 'normal',
          marginTop: '56px',
          fontSize: '14px',
          color: 'rgba(255,255,255,0.4)',
          lineHeight: 1.9,
        }}
      >
        <strong style={{ color: 'rgba(255,255,255,0.7)', display: 'block', fontWeight: 600 }}>
          {SITE.name}
        </strong>
        {ADDRESS_LINE}
        <br />
        <a href={`tel:${SITE.phone}`} style={{ color: 'rgba(255,255,255,0.4)' }}>
          {SITE.phoneDisplay}
        </a>
        {' · '}
        <a href={`mailto:${SITE.email}`} style={{ color: 'rgba(255,255,255,0.4)' }}>
          {SITE.email}
        </a>
      </address>
    </div>
  );
}
