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

/** A sourcing or caveat line under a claim — smaller and dimmer than body
    copy, because it qualifies the paragraph above rather than continuing it. */
export function Note({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: '13px',
        color: 'rgba(255,255,255,0.35)',
        lineHeight: 1.7,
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
export function KeyFacts({
  worksWith,
  /* An explainer page has no single buyer, so it drops the row rather than
     inventing one. */
  omitWorksWith = false,
  /** Page-specific rows, appended after Team. */
  extra,
}: {
  worksWith?: string;
  omitWorksWith?: boolean;
  extra?: Array<[string, React.ReactNode]>;
}) {
  const rows: Array<[string, React.ReactNode]> = [
    ['Based in', `Howell, New Jersey (${ADDRESS_LINE})`],
    // NYC first, matching the entity sentence and the footer tagline.
    ['Serves', 'New York City, New Jersey, and nationwide'],
    [
      'Turnaround',
      'Priority deliverables within 24 hours; same-day vertical social cuts when editors are on site',
    ],
    ['Lead time', 'Typically 2–3 weeks, or faster when the date requires it'],
    ...(omitWorksWith
      ? []
      : ([
          [
            'Works with',
            worksWith ??
              'Brand teams and experiential / creative agencies (brand-direct or white-label)',
          ],
        ] as Array<[string, React.ReactNode]>)),
    ['Team', `${SITE.stats.team}-person in-house team`],
    ...(extra ?? []),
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

/* ── Table ───────────────────────────────────────────────────────────────────
   Comparison and figures tables. Scrolls inside its own container, so a
   narrow screen never makes the page body scroll sideways. Plain <table>
   markup on purpose: it is the shape a parser can read as rows and columns. */
export function Table({
  caption,
  head,
  rows,
}: {
  caption?: string;
  head: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div
      style={{
        maxWidth: PROSE_MAX,
        margin: '0 0 32px',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '10px',
        overflowX: 'auto',
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14.5px', minWidth: '520px' }}>
        {caption && (
          <caption
            style={{
              captionSide: 'top',
              textAlign: 'left',
              padding: '14px 20px 0',
              fontSize: '11px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.38)',
            }}
          >
            {caption}
          </caption>
        )}
        <thead>
          <tr>
            {head.map(h => (
              <th
                key={h}
                scope="col"
                style={{
                  textAlign: 'left',
                  padding: '14px 20px',
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.45)',
                  fontWeight: 600,
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                  whiteSpace: 'nowrap',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td
                  key={j}
                  style={{
                    padding: '14px 20px',
                    color: j === 0 ? 'rgba(255,255,255,0.78)' : 'rgba(255,255,255,0.58)',
                    lineHeight: 1.65,
                    verticalAlign: 'top',
                    borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Numbered steps ──────────────────────────────────────────────────────────
   Numbered because the order is real: you cannot edit before you shoot. Used
   only where that holds. */
export function Steps({ items }: { items: React.ReactNode[] }) {
  return (
    <ol style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'grid', gap: '14px', maxWidth: PROSE_MAX }}>
      {items.map((item, i) => (
        <li
          key={i}
          style={{
            fontSize: '15.5px',
            color: 'rgba(255,255,255,0.58)',
            lineHeight: 1.75,
            display: 'grid',
            gridTemplateColumns: '28px 1fr',
            gap: '12px',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              letterSpacing: '0.08em',
              color: 'rgba(255,255,255,0.35)',
              paddingTop: '0.42em',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

/* ── Case-study summary ──────────────────────────────────────────────────────
   The <dl> at the top of every case page. Rows are passed in rather than fixed,
   because a row only appears when the fact behind it is public — a project with
   no published results simply has no Results row, instead of an empty one. */
export function CaseFacts({ rows }: { rows: Array<[string, React.ReactNode]> }) {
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

/* ── Video ───────────────────────────────────────────────────────────────────
   `preload="none"` so a 20 MB file is only fetched when someone presses play,
   and a poster so the slot is never an empty black box. `controls` always:
   these are films to watch, not background texture. */
export function Film({
  src,
  poster,
  label,
  vertical = false,
}: {
  src: string;
  poster: string;
  label: string;
  vertical?: boolean;
}) {
  return (
    <div style={{ maxWidth: vertical ? '380px' : PROSE_MAX, margin: '0 0 32px' }}>
      <video
        controls
        preload="none"
        poster={poster}
        aria-label={label}
        playsInline
        style={{
          width: '100%',
          display: 'block',
          borderRadius: '10px',
          background: '#111',
          aspectRatio: vertical ? '9 / 16' : '16 / 9',
          objectFit: 'cover',
        }}
      >
        <source src={src} type="video/mp4" />
        Your browser cannot play this video.
      </video>
    </div>
  );
}

/* A poster with a link, for films that exist on the site only as separate
   parts. Showing a still and saying where the film is beats stitching files
   together or pretending a single asset exists. */
export function FilmStill({
  poster,
  alt,
  caption,
}: {
  poster: string;
  alt: string;
  caption: React.ReactNode;
}) {
  return (
    <div style={{ maxWidth: PROSE_MAX, margin: '0 0 32px' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt={alt}
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        style={{
          width: '100%',
          display: 'block',
          borderRadius: '10px',
          filter: 'grayscale(100%)',
          objectFit: 'cover',
          aspectRatio: '16 / 9',
        }}
      />
      <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, marginTop: '12px' }}>
        {caption}
      </p>
    </div>
  );
}

/* ── NYC proof module (GEO-NYC-007) ──────────────────────────────────────────
   The same four public NYC jobs wherever NYC proof is needed, as <h3> plus a
   paragraph rather than a card, so the copy is crawlable text. Parker approved
   naming all four on 2026-12-09; each is already public on Illusia's LinkedIn
   or the site. No view counts or budgets on these: none are public. */
export const NYC_PROOF: Array<{ title: string; body: string; href?: string }> = [
  {
    title: 'Tyson 2.0 — citywide NYC launch',
    body: 'Illusia wrote the storyline, cast across New York and delivered a 1:50 film built around Mike Tyson’s in-store appearances for the brand’s citywide launch.',
    href: '/work/tyson-2-0-nyc-launch',
  },
  {
    title: 'Carmelo Anthony, STAYME7O — Brooklyn tour',
    body: 'Tour coverage in Brooklyn for Carmelo Anthony’s STAYME7O, shot and edited by Illusia. The cut is in the capabilities deck.',
    href: '/work/carmelo-anthony-stayme7o-brooklyn',
  },
  {
    title: 'Lotto × Greenberg’s Bagels × Capicú — Brooklyn',
    body: 'A Brooklyn block party for Lotto with Greenberg’s Bagels and Capicú, closing out summer 2026: custom domino tables, merch and a collaboration bagel. Illusia filmed and edited the day.',
  },
  {
    title: 'The Hunger Games: Sunrise on the Reaping — Manhattan',
    body: 'Captured Experiential Supply Co.’s multi-room Manhattan build for The Hunger Games: Sunrise on the Reaping: crowd reactions outside, the exhibit rooms inside and a fast edit that matched the energy of the launch.',
  },
];

/* ── Los Angeles proof module (2026-12-14) ───────────────────────────────────
   Three real LA jobs, approved for naming by Parker on 2026-12-14. Until now
   all three lived only inside the noindexed pitch decks, where nothing could
   crawl or quote them.

   Scope, crew and turnaround are published because they are what a buyer is
   actually choosing between. The "Investment" figures in those decks are
   client pricing and are deliberately not here. */
export const LA_PROOF: Array<{ title: string; body: string; href?: string }> = [
  {
    title: 'Predator: Badlands — 20th Century Studios red carpet premiere, Los Angeles',
    body: 'An out-of-market carpet on a single-night window: two videographers in and out without slowing the line, covering arrivals and the step-and-repeat, in-costume character moments, the marquee and the crowd, cut into a 1:00 premiere recap for social.',
  },
  {
    title: 'Hoppers — Shark Sedan activation, Los Angeles',
    body: 'Three shoot days across three different parts of LA, including a Hollywood Blvd premiere and the Canary Tree and animatronic elements. Each day was cut and delivered inside 24 hours, so the campaign had new work every day it ran, plus a premiere recap and an edited photo gallery.',
  },
  {
    title: 'Ready or Not 2 — custom 4D screening at OBB Studios, Los Angeles',
    body: 'A built 4D screening environment for roughly 150 guests, covered from a 14-camera rig across fixed and reaction angles with an on-site DIT. A full dry run and low-light testing ran the day before, effects were cued to the film, and every frame was back with the studio within eight hours of wrap.',
    href: '/work/ready-or-not-2-premiere-bts',
  },
];

export function LaProof({ heading = 'Los Angeles work' }: { heading?: string }) {
  return (
    <Section heading={heading}>
      <div style={{ display: 'grid', gap: '26px', maxWidth: PROSE_MAX }}>
        {LA_PROOF.map(item => (
          <div key={item.title}>
            <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#fff', marginBottom: '8px', lineHeight: 1.4 }}>
              {item.href ? <A href={item.href}>{item.title}</A> : item.title}
            </h3>
            <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.8, margin: 0 }}>
              {item.body}
            </p>
          </div>
        ))}
      </div>
      <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.8, maxWidth: PROSE_MAX, marginTop: '24px' }}>
        Illusia has also shot in California beyond Los Angeles — the{' '}
        <A href="/work/the-mummy-clipping-campaign">Mummy truck campaign</A> was captured at
        Coachella and in Las Vegas. See{' '}
        <A href="/work">all premieres and activations</A>.
      </p>
    </Section>
  );
}

export function NycProof({ heading = 'New York City work' }: { heading?: string }) {
  return (
    <Section heading={heading}>
      <div style={{ display: 'grid', gap: '26px', maxWidth: PROSE_MAX }}>
        {NYC_PROOF.map(item => (
          <div key={item.title}>
            <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#fff', marginBottom: '8px', lineHeight: 1.4 }}>
              {/* Only the two items with case pages link; the rest have
                  nowhere to go yet and stay as plain headings. */}
              {item.href ? <A href={item.href}>{item.title}</A> : item.title}
            </h3>
            <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.8, margin: 0 }}>
              {item.body}
            </p>
          </div>
        ))}
      </div>
      <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.8, maxWidth: PROSE_MAX, marginTop: '24px' }}>
        More in the <A href="/work">full premiere and activation work</A> and the{' '}
        <A href="/our-deck">capabilities and credentials deck</A>.
      </p>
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
