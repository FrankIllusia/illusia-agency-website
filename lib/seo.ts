import { SITE } from './site';

/* ── Per-page SEO copy ───────────────────────────────────────────────────────
   One place for every title, description, H1 and breadcrumb label, so the
   <title>, the og/twitter tags, the sitemap and the BreadcrumbList can never
   drift apart.

   Rules from the sitelinks brief: titles <= 60 chars (Google truncates past
   that), descriptions 145-160, brand last, keyword first. scripts/seo-check.mjs
   enforces both against the deployed site.
──────────────────────────────────────────────────────────────────────────── */

export type PageKey =
  | '/'
  | '/work'
  | '/services'
  | '/about'
  | '/team'
  | '/contact'
  | '/our-deck'
  | '/services/event-video-production'
  | '/services/social-media-content'
  | '/services/white-label-agency-production'
  | '/new-jersey-video-production'
  | '/nyc-video-production'
  | '/faq'
  | '/social-first-content'
  | '/content-creation-agency-nyc'
  | '/guides'
  | '/guides/how-to-choose-a-content-agency-nyc';

export interface PageSeo {
  path: PageKey;
  /** Nav + breadcrumb label. Kept to one or two words so anchor text is consistent. */
  label: string;
  title: string;
  description: string;
  h1: string;
  /** `profile` for /team, `website` everywhere else. */
  ogType?: 'website' | 'profile';
  /** Omitted for the homepage, which is the breadcrumb root. */
  inNav?: boolean;
  /** Breadcrumb parent. Service detail pages sit under /services; everything
      else hangs straight off Home. */
  parent?: PageKey;
  /** ISO date behind the visible "Last updated" line and schema dateModified.
      Only ever a real publish or update date. */
  updated?: string;
}

export const PAGES: Record<PageKey, PageSeo> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'Illusia Agency | Social-First Video Production, NJ & NYC',
    description:
      'Social-first content and video production agency serving New York City and New Jersey: event video, short-form social, brand films and UGC for national brands.',
    h1: 'Social-First Content Production Agency in NJ & NYC',
  },
  '/work': {
    path: '/work',
    updated: '2026-12-07',
    label: 'Work',
    title: 'Our Work: Movie Premieres, Activations & Social | Illusia',
    description:
      'Recent work: movie premieres, red carpets, brand activations and short-form social campaigns for Disney, Netflix, Joby, Expedia and more. See the projects.',
    h1: 'Our Work: Premieres, Activations & Social Content',
    inNav: true,
  },
  '/services': {
    path: '/services',
    updated: '2026-12-07',
    label: 'Services',
    title: 'Video Production & Social Content Services | Illusia',
    description:
      'Video marketing, social media strategy, AI content, live production, branding, web design and podcasting from one in-house NJ and NYC production team.',
    h1: 'Video Production & Social Content Services',
    inNav: true,
  },
  '/about': {
    path: '/about',
    updated: '2026-12-07',
    label: 'About',
    title: 'About Illusia Agency | NJ & NYC Video Content Studio',
    description:
      'Illusia Agency is a social-first content and video production agency serving NYC and New Jersey, founded in 2023 by Parker Russo and Danny Drew. Meet the team.',
    h1: 'About Illusia Agency',
    inNav: true,
  },
  '/team': {
    path: '/team',
    label: 'Team',
    updated: '2026-12-07',
    title: 'Our Team: Directors, Editors & Producers | Illusia Agency',
    description:
      `Meet Illusia's ${SITE.stats.team}-person in-house team: co-founders Parker Russo and Danny Drew plus directors, videographers, editors, producers and social managers.`,
    h1: 'Our Team: The People Behind the Work',
    ogType: 'profile',
    inNav: true,
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Contact Illusia Agency | Start a Video Project, NJ & NYC',
    description:
      'Start a project with Illusia, a social-first video production agency at 2212 US Hwy 9, Howell, NJ. Call (732) 757-2198 or send us a brief online.',
    h1: 'Start a Project With Illusia',
    inNav: true,
  },
  '/our-deck': {
    path: '/our-deck',
    label: 'Capabilities deck',
    title: 'Capabilities & Credentials 2026 | Illusia Agency',
    description:
      'How Illusia plugs in as a social-first production partner for brands, agencies and live events: services, output model, case studies, 850M+ views and team.',
    h1: 'Capabilities & Credentials 2026',
  },

  '/services/event-video-production': {
    path: '/services/event-video-production',
    label: 'Event Video Production',
    parent: '/services',
    updated: '2026-12-07',
    title: 'Event & Activation Video Production | NJ & NYC | Illusia',
    description:
      'Event and activation video for brands and agencies in NJ and NYC: multi-camera coverage, on-site editors, same-day social cuts and recap films within 24 hours.',
    h1: 'Event & Brand Activation Video Production',
  },
  '/services/social-media-content': {
    path: '/services/social-media-content',
    label: 'Social Media Content',
    parent: '/services',
    updated: '2026-12-07',
    title: 'Social Media Content Agency | NJ & NYC | Illusia',
    description:
      'Monthly short-form content programs for NJ and NYC brands: strategy, filming, editing, Reels and TikToks, posting and reporting from one in-house team.',
    h1: 'Social Media Content Production & Management',
  },
  '/services/white-label-agency-production': {
    path: '/services/white-label-agency-production',
    label: 'White-Label Production',
    parent: '/services',
    updated: '2026-12-07',
    title: 'White-Label Event & Content Production | Agencies | Illusia',
    description:
      'White-label production for experiential and creative agencies: crews, on-site editors and producers under your name and direction, in NJ, NYC and nationwide.',
    h1: 'White-Label Production for Agencies',
  },
  '/new-jersey-video-production': {
    path: '/new-jersey-video-production',
    label: 'New Jersey Video Production',
    updated: '2026-12-07',
    title: 'New Jersey Video Production Company | Illusia, Howell',
    description:
      "Video and social content from Illusia's Howell, NJ studio: events, brand films and short-form social for brands across Monmouth County, the Shore and statewide.",
    h1: 'New Jersey Video Production & Social Content',
  },
  /* The NYC hub. Slug deliberately unchanged — it has link equity and a
     rename would cost it — but the title, H1 and copy now cover social-first
     content and not only activation video (GEO-NYC-002). The old description
     claimed "all five boroughs"; public proof is Manhattan and Brooklyn, so
     it says "on site in NYC" instead. */
  '/nyc-video-production': {
    path: '/nyc-video-production',
    label: 'NYC Video Production',
    updated: '2026-12-09',
    title: 'NYC Social-First Content & Video Production | Illusia',
    description:
      'Social-first content and video for NYC brands: activation coverage, monthly content programs and same-day social cuts from a Howell, NJ team on site in NYC.',
    h1: 'Social-First Content & Video Production in New York City',
  },
  '/faq': {
    path: '/faq',
    label: 'FAQ',
    updated: '2026-12-09',
    title: 'Video Production FAQ: Turnaround, Process | Illusia',
    description:
      'How Illusia works: turnaround, lead time, white-label production, and what we deliver for event video and social content programs. Answers to common questions.',
    h1: 'Video Production & Content FAQ',
  },

  /* ── The GEO pages (2026-12-09) ──────────────────────────────────────────
     Topic pages, not location doorways. /social-first-content defines the
     term; /content-creation-agency-nyc answers the monthly-pipeline buyer,
     which is a different question from the hub's event coverage; the guides
     exist to be cited. */
  '/social-first-content': {
    path: '/social-first-content',
    label: 'Social-First Content',
    updated: '2026-12-09',
    title: 'What Is Social-First Content? A Guide | Illusia Agency',
    description:
      'Social-first content is made for how people watch on Instagram, TikTok and YouTube Shorts. See the formats, process and turnaround, from Illusia Agency.',
    h1: 'What Is Social-First Content?',
  },
  '/content-creation-agency-nyc': {
    path: '/content-creation-agency-nyc',
    label: 'Content Creation for NYC Brands',
    updated: '2026-12-09',
    title: 'Content Creation Agency for NYC Brands | Illusia',
    description:
      'Content creation for NYC brands: strategy, on-location shoots, Reels, TikToks and photo from one in-house team. Based in Howell, NJ, regularly on site in NYC.',
    h1: 'Content Creation for New York City Brands',
  },
  '/guides': {
    path: '/guides',
    label: 'Guides',
    updated: '2026-12-09',
    title: 'Guides | Illusia Agency',
    description:
      'Plain-language guides from Illusia Agency on social-first content, content creation and choosing a production partner in New York City and New Jersey.',
    h1: 'Guides',
  },
  '/guides/how-to-choose-a-content-agency-nyc': {
    path: '/guides/how-to-choose-a-content-agency-nyc',
    label: 'How to Choose a Content Agency in NYC',
    parent: '/guides',
    updated: '2026-12-09',
    title: 'How to Choose a Content Agency in NYC | Illusia',
    description:
      'Nine questions to ask before hiring a content creation agency in New York City: scope, in-house vs outsourced, turnaround, pricing models, proof and ownership.',
    h1: 'How to Choose a Content Agency in New York City',
  },
};

/** The service detail pages, in the order they appear on /services. */
export const SERVICE_PAGES: PageSeo[] = [
  '/services/event-video-production',
  '/services/social-media-content',
  '/services/white-label-agency-production',
].map(p => PAGES[p as PageKey]);

/** "Where we work" in the footer — the location pages plus the NYC content
    page, which is a location-intent page even though its slug reads as a
    service. */
export const RESOURCE_PAGES: PageSeo[] = [
  '/new-jersey-video-production',
  '/nyc-video-production',
  '/content-creation-agency-nyc',
].map(p => PAGES[p as PageKey]);

/** "Resources" in the footer — the explainer, the guides hub and the FAQ. */
export const LEARN_PAGES: PageSeo[] = [
  '/social-first-content',
  '/guides',
  '/faq',
].map(p => PAGES[p as PageKey]);

/** The five tabs, in nav order. /our-deck is footer-only. */
export const NAV: PageSeo[] = ['/work', '/services', '/about', '/team', '/contact'].map(
  p => PAGES[p as PageKey]
);

/** Absolute canonical for a route — one spelling, used by the <link>, og:url,
    the sitemap and the breadcrumbs.

    No trailing slash anywhere, the homepage included: with `trailingSlash:
    false` Next strips it off every canonical it emits, so a sitemap entry of
    `https://illusiaagency.com/` could never match the `https://illusiaagency.com`
    in the head. The two are the same resource (RFC 3986), and agreeing with
    ourselves matters more than which form we pick. */
export function canonicalFor(path: PageKey): string {
  return path === '/' ? SITE.url : `${SITE.url}${path}`;
}

/** Next `metadata` for a route — title, description, canonical, OG and Twitter. */
export function metadataFor(path: PageKey) {
  const p = PAGES[path];
  const url = canonicalFor(path);
  return {
    // `absolute` so a layout-level title template can never append the brand twice.
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title: p.title,
      description: p.description,
      url,
      siteName: SITE.name,
      images: [
        {
          url: `${SITE.url}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: 'Illusia Agency — social-first content production, NJ & NYC',
        },
      ],
      locale: 'en_US',
      type: p.ogType ?? ('website' as const),
    },
    twitter: {
      // No `site` or `creator`: Illusia has no X profile (Parker, 2026-12-03).
      // These are share tags, not a profile claim.
      card: 'summary_large_image' as const,
      title: p.title,
      description: p.description,
      images: [`${SITE.url}/og-image.jpg`],
    },
  };
}
