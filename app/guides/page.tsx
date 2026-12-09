import type { Metadata } from 'next';
import PageHeader from '../components/PageHeader';
import { A, Cta, LastUpdated, Section } from '../components/PageSections';
import { metadataFor, PAGES, type PageKey } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';

const PATH = '/guides';
export const metadata: Metadata = metadataFor(PATH);

/* A minimal hub. Its job is to be a crawlable parent for the guides and to
   give the footer one "Resources" destination, not to be a landing page. */
const GUIDES: Array<{ path: PageKey; summary: string }> = [
  {
    path: '/guides/how-to-choose-a-content-agency-nyc',
    summary:
      'Nine questions to ask before hiring a content creation agency in New York City, including how the four kinds of content partner differ and what the market publicly charges.',
  },
  {
    path: '/social-first-content',
    summary:
      'What social-first content is, how it differs from traditional video production, the formats it covers, and how much comes out of a shoot day.',
  },
];

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Plain-language guides on social-first content, content creation and choosing a production partner. Written to be useful before you talk to anyone, Illusia included."
        graph={pageGraph({ path: PATH })}
      />

      <Section>
        <div style={{ display: 'grid', gap: '32px', maxWidth: '760px' }}>
          {GUIDES.map(g => (
            <div key={g.path}>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '8px', lineHeight: 1.4 }}>
                <A href={g.path}>{PAGES[g.path].h1}</A>
              </h2>
              <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.8, margin: 0 }}>
                {g.summary}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Cta>
        Looking for something specific? The <A href="/faq">FAQ</A> covers turnaround, locations and
        how to brief a project, or <A href="/contact">tell us about yours</A>.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
