import { ADDRESS_LINE, SAME_AS, SITE } from './site';

/* ── JSON-LD ─────────────────────────────────────────────────────────────────
   One @graph in the root layout, so every page carries the entity. Third
   parties disagree about Illusia's basics (one place record says Freehold,
   another "Fort Plains"); this graph is the authoritative statement, and the
   @id anchors let later service and case pages reference it instead of
   restating it.

   Every value comes from SITE, so schema and the visible footer can't drift.
──────────────────────────────────────────────────────────────────────────── */

export const ORGANIZATION_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export function organizationGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': ORGANIZATION_ID,
        name: SITE.name,
        legalName: SITE.legalName,
        alternateName: [...SITE.alternateName],
        url: `${SITE.url}/`,
        logo: `${SITE.url}/images/illusia-logo.png`,
        image: `${SITE.url}/og-image.jpg`,
        description: SITE.boilerplate,
        slogan: SITE.slogan,
        foundingDate: SITE.foundingDate,
        founder: SITE.founders.map(f => ({
          '@type': 'Person',
          '@id': `${SITE.url}/#${f.anchor}`,
          name: f.name,
          jobTitle: f.jobTitle,
        })),
        email: SITE.email,
        telephone: SITE.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE.address.streetAddress,
          addressLocality: SITE.address.addressLocality,
          addressRegion: SITE.address.addressRegion,
          postalCode: SITE.address.postalCode,
          addressCountry: SITE.address.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE.geo.latitude,
          longitude: SITE.geo.longitude,
        },
        openingHours: SITE.hours,
        areaServed: [
          { '@type': 'State', name: 'New Jersey' },
          { '@type': 'City', name: 'New York City' },
          { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
          { '@type': 'Country', name: 'United States' },
        ],
        knowsAbout: [
          'social-first video production',
          'event and brand activation video',
          'short-form video',
          'UGC content production',
          'brand films',
          'movie premiere and red carpet coverage',
          'white-label agency production',
          'AI-generated campaign content',
          'live-stream production',
          'video podcast production',
        ],
        numberOfEmployees: { '@type': 'QuantitativeValue', value: SITE.stats.team },
        sameAs: SAME_AS,
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE.url}/`,
        name: SITE.name,
        publisher: { '@id': ORGANIZATION_ID },
        inLanguage: 'en-US',
      },
    ],
  };
}

/** Renders a graph as the <script type="application/ld+json"> Google expects. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Pre-serialised: React would otherwise escape the JSON into something
      // no validator can parse.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export { ADDRESS_LINE };
