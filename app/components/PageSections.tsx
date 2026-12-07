import Link from 'next/link';
import { ADDRESS_LINE, SITE } from '@/lib/site';
import type { Faq } from '@/lib/schema';

/* ── Shared building blocks for the service, location and FAQ pages ──────────
   Server components: every word has to be in the curl output, not injected
   after hydration, or neither Google nor an answer engine can quote it.
──────────────────────────────────────────────────────────────────────────── */

const WRAP: React.CSSProperties = { maxWidth: '1400px', margin: '0 auto', padding: '0 32px' };
const PROSE_MAX = '760px';

export function Section({
  heading,
  children,
  id,
}: {
  heading?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} style={{ ...WRAP, paddingBottom: '56px', scrollMarginTop: '96px' }}>
      {heading && (
        <h2
          style={{
            fontSize: 'clamp(22px, 2.8vw, 34px)',
            fontWeight: 500,
            color: '#fff',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            marginBottom: '20px',
            maxWidth: '900px',
          }}
        >
          {heading}
        </h2>
      )}
      {children}
    </section>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: '16px',
        color: 'rgba(255,255,255,0.58)',
        lineHeight: 1.85,
        maxWidth: PROSE_MAX,
        marginBottom: '18px',
      }}
    >
      {children}
    </p>
  );
}

export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul
      style={{
        listStyle: 'none',
        padding: 0,
        margin: '0 0 24px',
        display: 'grid',
        gap: '10px',
        maxWidth: PROSE_MAX,
      }}
    >
      {items.map((item, i) => (
        <li
          key={i}
          style={{
            fontSize: '15.5px',
            color: 'rgba(255,255,255,0.58)',
            lineHeight: 1.75,
            paddingLeft: '18px',
            position: 'relative',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: '0.72em',
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.3)',
            }}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
      {children}
    </Link>
  );
}

/* ── Key facts ───────────────────────────────────────────────────────────────
   The <dl> answer engines lift wholesale. Same five rows on every money page;
   `worksWith` is the only line that changes per page. */
export function KeyFacts({ worksWith }: { worksWith?: string }) {
  const rows: Array<[string, React.ReactNode]> = [
    ['Based in', `Howell, New Jersey (${ADDRESS_LINE})`],
    ['Serves', 'New Jersey, New York City, and nationwide'],
    [
      'Turnaround',
      'Priority deliverables within 24 hours; same-day vertical social cuts when editors are on site',
    ],
    ['Lead time', 'Typically 2–3 weeks, or faster when the date requires it'],
    [
      'Works with',
      worksWith ??
        'Brand teams and experiential / creative agencies (brand-direct or white-label)',
    ],
    ['Team', `${SITE.stats.team}-person in-house team`],
  ];

  return (
    <dl
      style={{
        margin: '0 0 40px',
        maxWidth: PROSE_MAX,
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '10px',
        padding: '8px 24px',
      }}
    >
      {rows.map(([term, def], i) => (
        <div
          key={term}
          style={{
            display: 'grid',
            gridTemplateColumns: '150px 1fr',
            gap: '16px',
            padding: '14px 0',
            borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <dt
            style={{
              fontSize: '11px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.38)',
              paddingTop: '3px',
            }}
          >
            {term}
          </dt>
          <dd style={{ margin: 0, fontSize: '15px', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7 }}>
            {def}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ── FAQ ─────────────────────────────────────────────────────────────────────
   Renders the visible Q&A from the same array that feeds the FAQPage JSON-LD
   (see pageGraph), so the two are the same string by construction. The first
   two questions are promoted to <h2> on most pages — pass `promote` to render
   them as headings rather than inside the list. */
export function FaqList({
  faqs,
  heading = 'Common questions',
  /* On a page that is entirely questions, each question is a top-level
     section, so it renders as an h2 rather than nested under one. */
  as = 'h3',
}: {
  faqs: Faq[];
  heading?: string;
  as?: 'h2' | 'h3';
}) {
  const Q = as;
  return (
    <Section heading={as === 'h3' ? heading : undefined}>
      <div style={{ display: 'grid', gap: as === 'h2' ? '34px' : '26px', maxWidth: PROSE_MAX }}>
        {faqs.map(f => (
          <div key={f.q}>
            <Q
              style={{
                fontSize: as === 'h2' ? '20px' : '17px',
                fontWeight: 600,
                color: '#fff',
                marginBottom: '8px',
                lineHeight: 1.4,
              }}
            >
              {f.q}
            </Q>
            <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.8, margin: 0 }}>
              {f.a}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** A question promoted to an <h2> with its answer — the shape answer engines
    quote most readily. The text is the same entry as in the FAQ array. */
export function QuestionSection({ faq }: { faq: Faq }) {
  return (
    <Section heading={faq.q}>
      <P>{faq.a}</P>
    </Section>
  );
}

export function LastUpdated({ date }: { date: string }) {
  const label = new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <div style={{ ...WRAP, paddingBottom: '96px' }}>
      <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.04em' }}>
        Last updated: <time dateTime={date}>{label}</time>
      </p>
    </div>
  );
}

/** Closing CTA. Descriptive anchor text, never "learn more". */
export function Cta({ children }: { children: React.ReactNode }) {
  return (
    <Section>
      <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.85, maxWidth: PROSE_MAX }}>
        {children}
      </p>
    </Section>
  );
}
