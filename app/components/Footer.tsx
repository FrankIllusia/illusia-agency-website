import Link from 'next/link';
import { ADDRESS_LINE, SITE } from '@/lib/site';
import { LEARN_PAGES, NAV, PAGES, RESOURCE_PAGES, SERVICE_PAGES } from '@/lib/seo';

/* ── Footer ──────────────────────────────────────────────────────────────────
   Does two SEO jobs the old homepage-only footer could not:

   1. NAP. The name, address and phone appear here as plain text on every
      page, spelled exactly as lib/site.ts spells them in the JSON-LD. Local
      ranking and LLM entity matching both need the visible copy and the
      schema to agree character for character.
   2. Crawlable links. This is the site's internal link graph — the nav is a
      hamburger overlay, so without these the homepage had almost no <a href>.

   A server component on purpose: no animation gate, so the text is in the
   HTML and on screen for crawlers and AI fetchers that never run JS.
──────────────────────────────────────────────────────────────────────────── */

const mapsQuery = encodeURIComponent(`${SITE.name}, ${ADDRESS_LINE}`);

const SOCIALS = [
  { label: 'Instagram', href: SITE.social.instagram },
  { label: 'TikTok', href: SITE.social.tiktok },
  { label: 'YouTube', href: SITE.social.youtube },
  { label: 'LinkedIn', href: SITE.social.linkedin },
  { label: 'Facebook', href: SITE.social.facebook },
];

/* Company: the five tabs plus the deck, labels identical to the header so
   Google sees one consistent anchor text per destination. */
const COMPANY_LINKS = [
  ...NAV.map(p => ({ label: p.label, href: p.path })),
  { label: PAGES['/our-deck'].label, href: '/our-deck' },
];

/* The three service detail pages, plus the hub. The other four live service
   names stay on /services until they have pages of their own. */
const SERVICE_LINKS = [
  ...SERVICE_PAGES.map(p => ({ label: p.label, href: p.path })),
  { label: 'All services', href: '/services' },
];

/* Locations, including the NYC content page. */
const RESOURCE_LINKS = RESOURCE_PAGES.map(p => ({ label: p.label, href: p.path }));

/* The explainer, the guides hub and the FAQ — the pages that exist to be read
   and cited rather than to sell a service. */
const LEARN_LINKS = LEARN_PAGES.map(p => ({ label: p.label, href: p.path }));

const linkStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'rgba(255,255,255,0.45)',
  textDecoration: 'none',
  letterSpacing: '0.01em',
};

const headingStyle: React.CSSProperties = {
  fontSize: '10px',
  fontWeight: 600,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.3)',
  marginBottom: '16px',
};

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '72px 0 48px',
        background: 'transparent',
      }}
    >
      <div className="ftr-inner" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px' }}>
        <div
          className="ftr-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.3fr 0.8fr 1fr 1fr 1fr 0.8fr',
            gap: '48px',
            paddingBottom: '48px',
          }}
        >
          {/* NAP — the canonical, machine-readable version of the business */}
          <div>
            <p
              style={{
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: '#fff',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              {SITE.name}
            </p>
            <address style={{ fontStyle: 'normal', lineHeight: 1.8, fontSize: '13px', color: 'rgba(255,255,255,0.45)' }}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...linkStyle, display: 'block' }}
              >
                {ADDRESS_LINE}
              </a>
              <span style={{ display: 'block' }}>
                <a href={`tel:${SITE.phone}`} style={linkStyle}>
                  {SITE.phoneDisplay}
                </a>
                {' · '}
                <a href={`mailto:${SITE.email}`} style={linkStyle}>
                  {SITE.email}
                </a>
              </span>
            </address>
            <p
              style={{
                fontSize: '13px',
                color: 'rgba(255,255,255,0.35)',
                lineHeight: 1.7,
                maxWidth: '380px',
                marginTop: '16px',
              }}
            >
              Social-first content and video production for brands and agencies in New York City,
              New Jersey and nationwide.
            </p>
          </div>

          {/* Internal links — the site-wide crawl paths */}
          <nav aria-label="Company">
            <p style={headingStyle}>Company</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
              {COMPANY_LINKS.map(l => (
                <li key={l.label}>
                  <Link href={l.href} style={linkStyle}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <p style={headingStyle}>Services</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
              {SERVICE_LINKS.map(l => (
                <li key={l.label}>
                  <Link href={l.href} style={linkStyle}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Locations and resources">
            <p style={headingStyle}>Where we work</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
              {RESOURCE_LINKS.map(l => (
                <li key={l.label}>
                  <Link href={l.href} style={linkStyle}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources">
            <p style={headingStyle}>Resources</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
              {LEARN_LINKS.map(l => (
                <li key={l.label}>
                  <Link href={l.href} style={linkStyle}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p style={headingStyle}>Connect</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
              {SOCIALS.map(s => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={`${SITE.name} on ${s.label}`}
                    target="_blank"
                    rel="me noopener noreferrer"
                    style={linkStyle}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>
            © {new Date().getFullYear()} {SITE.legalName}
          </span>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>
            Founded {SITE.foundingDate} · {SITE.stats.hq}
          </span>
        </div>
      </div>

      <style>{`
        footer a:hover { color: #fff !important; }
        @media (max-width: 1180px) {
          footer .ftr-grid { grid-template-columns: 1fr 1fr !important; gap: 36px !important; }
          footer .ftr-grid > div:first-child { grid-column: 1 / -1; }
        }
        @media (max-width: 560px) {
          footer .ftr-grid { grid-template-columns: 1fr !important; }
          footer .ftr-inner { padding: 0 24px !important; }
        }
      `}</style>
    </footer>
  );
}
