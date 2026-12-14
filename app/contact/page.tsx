import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '../components/PageHeader';
import ContactForm from '../components/ContactForm';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';
import { LastUpdated } from '../components/PageSections';
import { ADDRESS_LINE, SITE } from '@/lib/site';

export const metadata: Metadata = metadataFor('/contact');

const mapsQuery = encodeURIComponent(`${SITE.name}, ${ADDRESS_LINE}`);

export default function ContactPage() {
  return (
    <>
      <PageHeader
        path="/contact"
        graph={pageGraph({ path: "/contact" })}
        intro="Tell us the date, the location, the deliverables you need and when the first asset has to post. Serving New Jersey, New York City and nationwide."
      />

      <section style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px 48px' }}>
        <address style={{ fontStyle: 'normal', fontSize: '15px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.9 }}>
          <strong style={{ color: '#fff', display: 'block', fontWeight: 600, marginBottom: '4px' }}>{SITE.name}</strong>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            {ADDRESS_LINE}
          </a><br />
          <a href={`tel:${SITE.phone}`} style={{ color: 'rgba(255,255,255,0.55)' }}>{SITE.phoneDisplay}</a>
          {' · '}
          <a href={`mailto:${SITE.email}`} style={{ color: 'rgba(255,255,255,0.55)' }}>{SITE.email}</a><br />
          Monday to Friday, 9am to 6pm
        </address>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', marginTop: '16px' }}>
          <Link href="/studio" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Visit the studio
          </Link>{' '}
          — 3,100 sq ft in Howell, with a podcast set, available for rental.
        </p>
      </section>

      {/* The page already carries its own <h1>, so the form renders headingless
          and without the #contact anchor (that belongs to the homepage). */}
      <div style={{ paddingBottom: '120px' }}>
        <ContactForm heading={null} eyebrow={null} withAnchor={false} />
      </div>
      <LastUpdated date={PAGES['/contact'].updated ?? '2026-12-07'} />
    </>
  );
}
