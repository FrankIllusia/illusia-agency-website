import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '../components/PageHeader';
import About from '../components/About';
import Clients from '../components/Clients';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';
import { LastUpdated } from '../components/PageSections';
import { ADDRESS_LINE, SITE } from '@/lib/site';

export const metadata: Metadata = metadataFor('/about');

export default function AboutPage() {
  return (
    <>
      <PageHeader
        path="/about"
        graph={pageGraph({ path: "/about" })}
        intro={SITE.boilerplate}
      />
      <About />
      <Clients />

      <section style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px 120px' }}>
        <h2 style={{ fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 500, color: '#fff', marginBottom: '24px' }}>
          Who runs Illusia
        </h2>
        <div style={{ display: 'grid', gap: '20px', maxWidth: '720px' }}>
          {SITE.founders.map(f => (
            <p key={f.anchor} id={f.anchor} style={{ fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, scrollMarginTop: '96px' }}>
              <strong style={{ color: '#fff', fontWeight: 600 }}>{f.name}</strong> — {f.jobTitle}
            </p>
          ))}
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8 }}>
            Illusia Agency was founded in {SITE.foundingDate} and was formerly known as PJR Agency.
            The studio is a {SITE.stats.team}-person in-house team —{' '}
            <Link href="/team" style={{ color: '#fff' }}>meet the team</Link> — and the full
            credentials are in the{' '}
            <Link href="/our-deck" style={{ color: '#fff' }}>capabilities deck</Link>. See{' '}
            <Link href="/work" style={{ color: '#fff' }}>recent work</Link> or{' '}
            <Link href="/services" style={{ color: '#fff' }}>what we produce</Link>.
          </p>
        </div>

        <address style={{ fontStyle: 'normal', marginTop: '48px', fontSize: '15px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.9 }}>
          <strong style={{ color: '#fff', display: 'block', fontWeight: 600 }}>{SITE.name}</strong>
          {ADDRESS_LINE}<br />
          <a href={`tel:${SITE.phone}`} style={{ color: 'rgba(255,255,255,0.5)' }}>{SITE.phoneDisplay}</a>
          {' · '}
          <a href={`mailto:${SITE.email}`} style={{ color: 'rgba(255,255,255,0.5)' }}>{SITE.email}</a><br />
          Monday to Friday, 9am to 6pm
        </address>
      </section>
      <LastUpdated date={PAGES['/about'].updated ?? '2026-12-07'} />
    </>
  );
}
