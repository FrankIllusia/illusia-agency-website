/* ── Single source of truth for every business fact ──────────────────────────
   The footer, JSON-LD, metadata, sitemap and llms.txt all read from here, so
   the NAP that Google and the LLMs see can never drift between them. Changing
   a number here changes it everywhere.

   Numbers follow the SEO brief's decisions D1–D6 (CLAUDE-SEO-BRIEF.md §0):
   one public views figure, one team size, one founding year.
──────────────────────────────────────────────────────────────────────────── */

/** Headcount. The public roster on /team and the homepage carousel must have
    exactly this many people in it — scripts/seo-check.mjs asserts that the
    schema's numberOfEmployees matches, and every sentence below that states a
    team size is built from this constant rather than typing the digits again.
    Went 17 -> 18 when Aaron Tolete joined (2026-12-11). */
export const TEAM_SIZE = 18;

/** ENTITY-1 — the short entity sentence. Goes in the WebSite schema
    `description`, page meta, GBP and the LinkedIn tagline. `SITE.boilerplate`
    (ENTITY-2) is this string plus one detail sentence, concatenated below, so
    the short and long forms cannot drift apart. */
export const ENTITY_SHORT =
  'Illusia Agency is a social-first content and video production agency serving New York City and New Jersey.';

/** The detail sentence that turns ENTITY-1 into ENTITY-2. Separate only so the
    concatenation above stays visible; never use it on its own. */
const ENTITY_DETAIL =
  `Based in Howell, New Jersey, its ${TEAM_SIZE}-person in-house team produces event and brand-activation video, short-form social content, brand films and UGC for brands and agencies, working brand-direct or as a white-label production partner.`;

export const SITE = {
  url: 'https://illusiaagency.com',
  name: 'Illusia Agency',
  legalName: 'Illusia Agency LLC',
  alternateName: ['Illusia', 'PJR Agency'],
  email: 'parker@illusiaagency.com',
  phone: '+1-732-757-2198',
  phoneDisplay: '(732) 757-2198',
  /* The township is the registered address and has to match the Google
     Business Profile character for character — local ranking and entity
     matching both depend on that. It appears in the schema, the footer NAP
     and on /contact, and deliberately nowhere else: the brand copy leads
     with NYC and New Jersey (Parker, 2026-12-04). */
  address: {
    streetAddress: '2212 US Highway 9',
    addressLocality: 'Howell',
    addressRegion: 'NJ',
    postalCode: '07731',
    addressCountry: 'US',
  },
  geo: { latitude: 40.182522, longitude: -74.249752 },
  hours: 'Mo-Fr 09:00-18:00',
  foundingDate: '2023',
  stats: {
    views: '900M+',
    brands: '50+',
    founded: '2023',
    hq: 'NYC · New Jersey',
    team: TEAM_SIZE,
  },
  /* ENTITY-2: the one entity sentence, long form. AI answers repeat the
     sentence they see most consistently, so this exact string is the homepage
     "Who We Are" paragraph, the /about intro, the first /faq answer, the
     Organization `description` and the llms.txt blockquote. Change it once and
     it changes in all five. It leads with New York City and New Jersey;
     Howell appears only in the second sentence, as the team's origin. */
  boilerplate: `${ENTITY_SHORT} ${ENTITY_DETAIL}`,
  slogan: 'We make content impossible to scroll past.',
  founders: [
    { name: 'Parker Russo', jobTitle: 'Co-Founder & CEO', anchor: 'parker-russo' },
    { name: 'Danny Drew', jobTitle: 'Co-Founder, Executive Creative Director', anchor: 'danny-drew' },
  ],
  social: {
    instagram: 'https://www.instagram.com/illusiaagency',
    tiktok: 'https://www.tiktok.com/@illusiaagency',
    youtube: 'https://www.youtube.com/@IllusiaAgency',
    linkedin: 'https://www.linkedin.com/company/illusia-agency',
    facebook: 'https://www.facebook.com/illusiaagency/',
  },
  /* Not a social profile to link from the footer, but a real third-party
     record Google reads, so it belongs in schema `sameAs`.
     There is deliberately no X/Twitter entry: Illusia has no X profile
     (Parker, 2026-12-03). */
  crunchbase: 'https://www.crunchbase.com/organization/illusia-agency',
} as const;

/** The one true way to state where Illusia is, used on every NYC mention.
    Parker confirmed this wording on 2026-12-09: on site in NYC, based in NJ,
    and never an implied NYC office. */
export const LOCATION_LINE =
  'Based in Howell, New Jersey and regularly on site in New York City.';

/** The same, for Los Angeles. Illusia has no LA address either: the crew
    flies out, which for a premiere or a multi-day activation is the product
    rather than a caveat (Parker, 2026-12-14). */
export const LA_LOCATION_LINE =
  'Based in Howell, New Jersey and regularly on site in Los Angeles.';

export const SAME_AS: string[] = [...Object.values(SITE.social), SITE.crunchbase];

/** "2212 US Highway 9, Howell, NJ 07731" — the one spelling of the address. */
export const ADDRESS_LINE = `${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode}`;
