import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '../components/PageHeader';
import Services from '../components/Services';
import AISection from '../components/AISection';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor('/services');

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        path="/services"
        intro="Illusia is a social-first video production and content agency in Howell, NJ. One in-house team handles strategy, production and distribution for brands and agencies across New Jersey, New York City and nationwide."
      />
      {/* The enquiry form lives on /contact for this page, so the services
          list ends on a link there instead of repeating the form. */}
      <Services showContact={false} />
      <AISection />
      <section style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px 120px' }}>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: '720px' }}>
          See{' '}
          <Link href="/work" style={{ color: '#fff' }}>recent premieres and activations</Link>,{' '}
          <Link href="/about" style={{ color: '#fff' }}>how the studio works</Link>, or{' '}
          <Link href="/contact" style={{ color: '#fff' }}>tell us about your project</Link>.
        </p>
      </section>
    </>
  );
}
