import { ADDRESS_LINE, ENTITY_SHORT, SAME_AS, SITE } from './site';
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
        /* NYC first, and the two boroughs with public proof named explicitly.
           No NYC `address`, `geo` or `location` anywhere in the graph: the
           only physical location is Howell. */
        areaServed: [
          {
            '@type': 'City',
            name: 'New York City',
            sameAs: 'https://en.wikipedia.org/wiki/New_York_City',
          },
          { '@type': 'AdministrativeArea', name: 'Manhattan, New York' },
          { '@type': 'AdministrativeArea', name: 'Brooklyn, New York' },
          {
            '@type': 'State',
            name: 'New Jersey',
            sameAs: 'https://en.wikipedia.org/wiki/New_Jersey',
          },
          { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
          {
            '@type': 'City',
            name: 'Los Angeles',
            sameAs: 'https://en.wikipedia.org/wiki/Los_Angeles',
          },
          {
            '@type': 'State',
            name: 'California',
            sameAs: 'https://en.wikipedia.org/wiki/California',
          },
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
          'social-first content',
          'travel video production crews',
          'out-of-market premiere coverage',
          'multi-city brand activation video',
          'content creation',
          'social media content production',
          'NYC event and activation video',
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
        description: ENTITY_SHORT,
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
/** NYC plus the two boroughs with public proof. Queens, the Bronx and Staten
    Island are deliberately absent: Illusia has shot there or not, but nothing
    public says so, and `areaServed` is a factual claim (Parker, 2026-12-09). */
/** A schema.org place node. `sameAs` is optional, so the whole array cannot be
    typed as Record<string, string>. */
export interface AreaServed {
  '@type': 'City' | 'State' | 'AdministrativeArea' | 'Country';
  name: string;
  sameAs?: string;
}

export const NYC_AREA_SERVED: AreaServed[] = [
  { '@type': 'City', name: 'New York City', sameAs: 'https://en.wikipedia.org/wiki/New_York_City' },
  { '@type': 'AdministrativeArea', name: 'Manhattan, New York' },
  { '@type': 'AdministrativeArea', name: 'Brooklyn, New York' },
];

/** Where a page makes no specific claim: the two states and the country. */
const DEFAULT_AREA_SERVED: AreaServed[] = [
  { '@type': 'City', name: 'New York City' },
  { '@type': 'State', name: 'New Jersey' },
  { '@type': 'Country', name: 'United States' },
];

/** Los Angeles, for the LA pages' Service nodes. California is included
    because Coachella (the Mummy campaign) is real California work that is not
    Los Angeles. No LA address, geo or location anywhere: the only physical
    location is Howell. */
export const LA_AREA_SERVED: AreaServed[] = [
  { '@type': 'City', name: 'Los Angeles', sameAs: 'https://en.wikipedia.org/wiki/Los_Angeles' },
  { '@type': 'State', name: 'California', sameAs: 'https://en.wikipedia.org/wiki/California' },
];

export function pageGraph({
  path,
  service,
  article,
  creativeWork,
  video,
  place,
  faqs,
  areaServed,
}: {
  path: Exclude<PageKey, '/'>;
  service?: {
    name: string;
    serviceType: string | string[];
    description: string;
    /** Sub-services this page sells, as an OfferCatalog. */
    offers?: Array<[name: string, path: string]>;
    /** A sibling Service, defined on another page. Carries name and url as
        well as the @id, so a parser reading only this page still knows what
        the reference is rather than seeing a pointer into nothing. */
    isRelatedTo?: { name: string; path: string };
  };
  /** An explainer or guide page. Emits an Article node, and points the
      WebPage's `about` at it instead of at a Service. */
  article?: {
    headline: string;
    datePublished: string;
    /** The term the article defines, as a DefinedTerm. */
    defines?: { name: string; description: string };
  };
  /** A case-study page. Emits a CreativeWork, which the WebPage points at
      with `mainEntity` — the project is what the page is, not a topic it
      covers. */
  creativeWork?: {
    name: string;
    description: string;
    genre?: string;
    /** The client or subject, when it is an organisation we can name. */
    about?: string;
    locationCreated?: AreaServed;
    image?: string;
  };
  /** Only ever set where a single real video file is embedded on the page.
      Durations come from probing the actual file, never estimated, and
      `uploadDate` is deliberately absent: nothing in the repo records when
      these were first published, and a deploy timestamp is not that date. */
  video?: {
    name: string;
    description: string;
    thumbnailUrl: string;
    contentUrl: string;
    /** ISO 8601, e.g. PT1M50S. */
    duration: string;
  };
  /** A physical location page (the studio). */
  place?: {
    name: string;
    description: string;
  };
  faqs?: Faq[];
  areaServed?: AreaServed[];
}) {
  const page = PAGES[path];
  const url = canonicalFor(path);
  const serviceId = `${url}#service`;
  const articleId = `${url}#article`;
  const workId = `${url}#creativework`;
  const videoId = `${url}#video`;
  const placeId = `${url}#place`;
  const webPageId = `${url}#webpage`;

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
      areaServed: areaServed ?? DEFAULT_AREA_SERVED,
      url,
      description: service.description,
      ...(service.offers
        ? {
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `${page.label} services`,
              itemListElement: service.offers.map(([name, p]) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name, url: `${SITE.url}${p}` },
              })),
            },
          }
        : {}),
      ...(service.isRelatedTo
        ? {
            isRelatedTo: {
              '@type': 'Service',
              '@id': `${SITE.url}${service.isRelatedTo.path}#service`,
              name: service.isRelatedTo.name,
              url: `${SITE.url}${service.isRelatedTo.path}`,
            },
          }
        : {}),
    });
  }

  if (article) {
    nodes.push({
      '@type': 'Article',
      '@id': articleId,
      headline: article.headline,
      description: page.description,
      url,
      mainEntityOfPage: { '@id': webPageId },
      author: { '@id': ORGANIZATION_ID },
      publisher: { '@id': ORGANIZATION_ID },
      datePublished: article.datePublished,
      dateModified: page.updated ?? article.datePublished,
      inLanguage: 'en-US',
      ...(article.defines
        ? {
            about: {
              '@type': 'DefinedTerm',
              name: article.defines.name,
              description: article.defines.description,
            },
          }
        : {}),
    });
  }

  if (creativeWork) {
    nodes.push({
      '@type': 'CreativeWork',
      '@id': workId,
      name: creativeWork.name,
      url,
      description: creativeWork.description,
      creator: { '@id': ORGANIZATION_ID },
      ...(creativeWork.about ? { about: { '@type': 'Organization', name: creativeWork.about } } : {}),
      ...(creativeWork.locationCreated ? { locationCreated: creativeWork.locationCreated } : {}),
      ...(creativeWork.genre ? { genre: creativeWork.genre } : {}),
      ...(creativeWork.image ? { image: `${SITE.url}${creativeWork.image}` } : {}),
      ...(video ? { video: { '@id': videoId } } : {}),
    });
  }

  if (video) {
    nodes.push({
      '@type': 'VideoObject',
      '@id': videoId,
      name: video.name,
      description: video.description,
      thumbnailUrl: [`${SITE.url}${video.thumbnailUrl}`],
      contentUrl: `${SITE.url}${video.contentUrl}`,
      duration: video.duration,
      publisher: { '@id': ORGANIZATION_ID },
    });
  }

  if (place) {
    nodes.push({
      '@type': 'Place',
      '@id': placeId,
      name: place.name,
      url,
      description: place.description,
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
    '@id': webPageId,
    url,
    name: page.title,
    description: page.description,
    ...(page.updated ? { dateModified: page.updated } : {}),
    isPartOf: { '@id': WEBSITE_ID },
    /* A case study IS its project, so the project is `mainEntity`. An
       explainer is about its Article, a money page about its Service, and the
       studio page about the Place it describes. */
    ...(creativeWork
      ? { mainEntity: { '@id': workId } }
      : article
        ? { about: { '@id': articleId } }
        : place
          ? { about: { '@id': placeId } }
          : service
            ? { about: { '@id': serviceId } }
            : {}),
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
