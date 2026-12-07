import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '../components/PageHeader';
import Services from '../components/Services';
import AISection from '../components/AISection';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';
import { LastUpdated } from '../components/PageSections';

export const metadata: Metadata = metadataFor('/services');

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        path="/services"
        graph={pageGraph({ path: "/services" })}
        intro="Illusia is a social-first video production and content agency working across New York City and New Jersey. One in-house team handles strategy, production and distribution for brands and agencies nationwide."
      />
      {/* The enquiry form lives on /contact for this page, so the services
          list ends on a link there instead of repeating the form. */}
      <Services showContact={false} />
      <section style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px 64px' }}>
        <h2 style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 500, color: '#fff', marginBottom: '12px' }}>
          White-label production for agencies
        </h2>
        <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: '660px' }}>
          Crews, on-site editors and producers under your agency&apos;s name and creative
          direction, with deliverables that carry your branding, not ours.{' '}
          <Link href="/services/white-label-agency-production" style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
            How white-label production works
          </Link>
          .
        </p>
      </section>

      <AISection />
      <section style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px 120px' }}>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: '720px' }}>
          See{' '}
          <Link href="/work" style={{ color: '#fff' }}>recent premieres and activations</Link>,{' '}
          <Link href="/about" style={{ color: '#fff' }}>how the studio works</Link>, or{' '}
          <Link href="/contact" style={{ color: '#fff' }}>tell us about your project</Link>.
        </p>
      </section>
      <LastUpdated date={PAGES['/services'].updated ?? '2026-12-07'} />
    </>
  );
}
