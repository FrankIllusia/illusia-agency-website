/* ── Single source of truth for every business fact ──────────────────────────
   The footer, JSON-LD, metadata, sitemap and llms.txt all read from here, so
   the NAP that Google and the LLMs see can never drift between them. Changing
   a number here changes it everywhere.

   Numbers follow the SEO brief's decisions D1–D6 (CLAUDE-SEO-BRIEF.md §0):
   one public views figure, one team size, one founding year.
──────────────────────────────────────────────────────────────────────────── */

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
    views: '850M+',
    brands: '50+',
    founded: '2023',
    hq: 'NYC · New Jersey',
    team: 17,
  },
  boilerplate:
    'Illusia Agency is a social-first video production and content agency working across New York City and New Jersey, producing event and brand-activation video, short-form social content and brand films for brands and agencies nationwide.',
  slogan: 'We make content impossible to scroll past.',
  founders: [
    { name: 'Parker Russo', jobTitle: 'Co-Founder & CEO', anchor: 'parker-russo' },
    { name: 'Danny Drew', jobTitle: 'Co-Founder, Director of Videography', anchor: 'danny-drew' },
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

export const SAME_AS: string[] = [...Object.values(SITE.social), SITE.crunchbase];

/** "2212 US Highway 9, Howell, NJ 07731" — the one spelling of the address. */
export const ADDRESS_LINE = `${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode}`;
