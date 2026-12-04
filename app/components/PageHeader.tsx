import Link from 'next/link';
import { PAGES, type PageKey } from '@/lib/seo';
import { JsonLd, breadcrumbGraph } from '@/lib/schema';

/* ── Page header ─────────────────────────────────────────────────────────────
   The top of every non-home page: a visible breadcrumb, the single <h1>, and
   an optional intro paragraph — plus the matching BreadcrumbList JSON-LD, so
   the visible trail and the structured one can never disagree.
──────────────────────────────────────────────────────────────────────────── */

export default function PageHeader({
  path,
  intro,
}: {
  path: Exclude<PageKey, '/'>;
  intro?: string;
}) {
  const page = PAGES[path];
  return (
    <header style={{ maxWidth: '1400px', margin: '0 auto', padding: '120px 32px 48px' }}>
      <nav aria-label="Breadcrumb" style={{ marginBottom: '24px' }}>
        <ol
          style={{
            display: 'flex',
            gap: '8px',
            listStyle: 'none',
            padding: 0,
            margin: 0,
            fontSize: '11px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.35)',
          }}
        >
          <li>
            <Link href="/" style={{ color: 'rgba(255,255,255,0.45)', textDecoration: 'none' }}>
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" style={{ color: 'rgba(255,255,255,0.7)' }}>
            {page.label}
          </li>
        </ol>
      </nav>

      <h1
        style={{
          fontSize: 'clamp(32px, 5vw, 64px)',
          fontWeight: 500,
          color: '#fff',
          letterSpacing: '-0.03em',
          lineHeight: 1.05,
          maxWidth: '900px',
        }}
      >
        {page.h1}
      </h1>

      {intro && (
        <p
          style={{
            marginTop: '24px',
            fontSize: 'clamp(15px, 1.6vw, 18px)',
            color: 'rgba(255,255,255,0.5)',
            lineHeight: 1.75,
            maxWidth: '720px',
          }}
        >
          {intro}
        </p>
      )}

      <JsonLd data={breadcrumbGraph(path)} />
    </header>
  );
}
