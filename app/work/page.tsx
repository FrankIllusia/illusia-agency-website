import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '../components/PageHeader';
import Work from '../components/Work';
import ParallaxVideo from '../components/ParallaxVideo';
import Clients from '../components/Clients';
import { CASE_PAGES, metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';
import { A, LaProof, LastUpdated, NycProof, Section } from '../components/PageSections';

export const metadata: Metadata = metadataFor('/work');

export default function WorkPage() {
  return (
    <>
      <PageHeader
        path="/work"
        graph={pageGraph({ path: "/work" })}
        intro="Premieres, red carpets, brand activations and always-on social content, produced by Illusia's in-house team across New York City and New Jersey."
      />
      <Work showAllLink={false} />

      {/* Case studies. Driven by CASE_PAGES so adding a project is one list
          entry, not an edit here, in the sitemap and in llms.txt. */}
      <Section heading="Case studies">
        <div style={{ display: 'grid', gap: '26px', maxWidth: '760px' }}>
          {CASE_PAGES.map(c => (
            <div key={c.path}>
              <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#fff', marginBottom: '8px', lineHeight: 1.4 }}>
                <A href={c.path}>{c.label}</A>
              </h3>
              <p style={{ fontSize: '15.5px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.8, margin: 0 }}>
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </Section>
      {/* The NYC subsection under the grid — the same four public NYC jobs the
          NYC pages carry (GEO-NYC-007), as crawlable text rather than cards. */}
      <NycProof heading="New York City" />
      <LaProof heading="Los Angeles" />
      <ParallaxVideo />
      <Clients />
      <section style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px 120px' }}>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: '720px' }}>
          Want the full picture? The{' '}
          <Link href="/our-deck" style={{ color: '#fff' }}>capabilities and credentials deck</Link>{' '}
          has the case studies in detail, or read about{' '}
          <Link href="/services" style={{ color: '#fff' }}>the services behind this work</Link>{' '}
          and{' '}
          <Link href="/team" style={{ color: '#fff' }}>the team who make it</Link>.{' '}
          <Link href="/contact" style={{ color: '#fff' }}>Start a project with Illusia</Link>.
        </p>
      </section>
      <LastUpdated date={PAGES['/work'].updated!} />
    </>
  );
}
