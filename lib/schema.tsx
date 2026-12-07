import { ADDRESS_LINE, SAME_AS, SITE } from './site';
import { NAV, PAGES, canonicalFor, type PageKey } from './seo';

export interface Faq {
  q: string;
  /** Must equal the visible answer character for character — both render from
      this one array, so they cannot drift. */
  a: string;
}

/* ── JSON-LD ─────────────────────────────────────────────────────────────────
   One @graph in the root layout, so every page carries the entity. Third
   parties disagree about Illusia's basics (one place record says Freehold,
   another "Fort Plains"); this graph is the authoritative statement, and the
   @id anchors let other pages reference it instead of restating it.

   Every value comes from SITE or lib/seo.ts, so schema, the visible footer and
   the <title> tags can't drift.
──────────────────────────────────────────────────────────────────────────── */

export const ORGANIZATION_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

/* The services exactly as they are named on /services. Google reads these as
   the catalogue; the names must match the visible headings. */
/* The seven service names exactly as /services shows them. Where a detail
   page exists, the Offer points at that URL instead of the hub. */
const SERVICE_NAMES: Array<[name: string, path: string]> = [
  ['Video Marketing', '/services/event-video-production'],
  ['Social Media Strategy', '/services/social-media-content'],
  ['Generative Content Production', '/services'],
  ['Branding & Identity', '/services'],
  ['Live Production', '/services'],
  ['Website Design', '/services'],
  ['Podcasting', '/services'],
  ['White-label agency production', '/services/white-label-agency-production'],
];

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
        // Square 512px icon: Google's logo guidance wants a square image, and
        // the 436x349 wordmark fails it.
        logo: {
          '@type': 'ImageObject',
          '@id': `${SITE.url}/#logo`,
          url: `${SITE.url}/icon.png`,
          width: 512,
          height: 512,
        },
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
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        areaServed: [
          { '@type': 'State', name: 'New Jersey' },
          { '@type': 'City', name: 'New York City' },
          { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
          { '@type': 'Country', name: 'United States' },
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            telephone: SITE.phone,
            email: SITE.email,
            areaServed: 'US',
            availableLanguage: 'English',
          },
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
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Illusia Agency services',
          itemListElement: SERVICE_NAMES.map(([name, path]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, url: `${SITE.url}${path}` },
          })),
        },
        numberOfEmployees: { '@type': 'QuantitativeValue', value: SITE.stats.team },
        sameAs: SAME_AS,
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE.url}/`,
        name: SITE.name,
        alternateName: ['Illusia', 'Illusia Agency NJ'],
        description:
          'Social-first video production and content agency serving New York City, New Jersey and nationwide.',
        publisher: { '@id': ORGANIZATION_ID },
        inLanguage: 'en-US',
        // Deliberately no SearchAction: Google retired the sitelinks search box.
      },
    ],
  };
}

/** Home › [Parent ›] Page. Walks the parent chain so a service detail page
    reads Home › Services › Event Video Production, not Home › Event Video
    Production. Google shows this in place of the raw URL under the title. */
function breadcrumbItems(path: Exclude<PageKey, '/'>) {
  const chain: PageKey[] = [];
  let cursor: PageKey | undefined = path;
  while (cursor && cursor !== '/') {
    chain.unshift(cursor);
    cursor = PAGES[cursor].parent;
  }
  return [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
    ...chain.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 2,
      name: PAGES[p].label,
      item: canonicalFor(p),
    })),
  ];
}

export function breadcrumbGraph(path: Exclude<PageKey, '/'>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems(path),
  };
}

/** Visible trail for <PageHeader>, derived from the same chain as the schema. */
export function breadcrumbTrail(path: Exclude<PageKey, '/'>) {
  const chain: PageKey[] = [];
  let cursor: PageKey | undefined = path;
  while (cursor && cursor !== '/') {
    chain.unshift(cursor);
    cursor = PAGES[cursor].parent;
  }
  return chain.map(p => ({ label: PAGES[p].label, href: p, current: p === path }));
}

/* ── Content-page graph ──────────────────────────────────────────────────────
   One @graph per page: the breadcrumb, an optional Service node, an optional
   FAQPage, and a WebPage carrying dateModified. The FAQ entries come from the
   same array the page renders, so the visible text and the structured text are
   the same string by construction rather than by discipline.
──────────────────────────────────────────────────────────────────────────── */
export function pageGraph({
  path,
  service,
  faqs,
  areaServed,
}: {
  path: Exclude<PageKey, '/'>;
  service?: { name: string; serviceType: string; description: string };
  faqs?: Faq[];
  areaServed?: Array<Record<string, string>>;
}) {
  const page = PAGES[path];
  const url = canonicalFor(path);
  const serviceId = `${url}#service`;

  const nodes: Record<string, unknown>[] = [
    { '@type': 'BreadcrumbList', itemListElement: breadcrumbItems(path) },
  ];

  if (service) {
    nodes.push({
      '@type': 'Service',
      '@id': serviceId,
      name: service.name,
      serviceType: service.serviceType,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: areaServed ?? [
        { '@type': 'State', name: 'New Jersey' },
        { '@type': 'City', name: 'New York City' },
        { '@type': 'Country', name: 'United States' },
      ],
      url,
      description: service.description,
    });
  }

  if (faqs?.length) {
    nodes.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  nodes.push({
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    ...(page.updated ? { dateModified: page.updated } : {}),
    isPartOf: { '@id': WEBSITE_ID },
    ...(service ? { about: { '@id': serviceId } } : {}),
    publisher: { '@id': ORGANIZATION_ID },
    inLanguage: 'en-US',
  });

  return { '@context': 'https://schema.org', '@graph': nodes };
}

/* Google does not officially use this for sitelinks, but it is harmless and
   other parsers read it. Labels match the visible nav exactly. */
export function siteNavigationGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': NAV.map(p => ({
      '@type': 'SiteNavigationElement',
      '@id': `${SITE.url}/#nav-${p.label.toLowerCase()}`,
      name: p.label,
      url: canonicalFor(p.path),
    })),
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
