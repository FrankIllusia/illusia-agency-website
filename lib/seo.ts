import { SITE } from './site';

/* ── Per-page SEO copy ───────────────────────────────────────────────────────
   One place for every title, description, H1 and breadcrumb label, so the
   <title>, the og/twitter tags, the sitemap and the BreadcrumbList can never
   drift apart.

   Rules from the sitelinks brief: titles <= 60 chars (Google truncates past
   that), descriptions 145-160, brand last, keyword first. scripts/seo-check.mjs
   enforces both against the deployed site.
──────────────────────────────────────────────────────────────────────────── */

export type PageKey = '/' | '/work' | '/services' | '/about' | '/team' | '/contact' | '/our-deck';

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
}

export const PAGES: Record<PageKey, PageSeo> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'Illusia Agency | Social-First Video Production, NJ & NYC',
    description:
      'Social-first video production and content agency in New York City and New Jersey: event video, short-form social, brand films and UGC for national brands.',
    h1: 'Social-First Content Production Agency in NJ & NYC',
  },
  '/work': {
    path: '/work',
    label: 'Work',
    title: 'Our Work: Movie Premieres, Activations & Social | Illusia',
    description:
      'Recent work: movie premieres, red carpets, brand activations and short-form social campaigns for Disney, Netflix, Joby, Expedia and more. See the projects.',
    h1: 'Our Work: Premieres, Activations & Social Content',
    inNav: true,
  },
  '/services': {
    path: '/services',
    label: 'Services',
    title: 'Video Production & Social Content Services | Illusia',
    description:
      'Video marketing, social media strategy, AI content, live production, branding, web design and podcasting from one in-house NJ and NYC production team.',
    h1: 'Video Production & Social Content Services',
    inNav: true,
  },
  '/about': {
    path: '/about',
    label: 'About',
    title: 'About Illusia Agency | NJ & NYC Video Content Studio',
    description:
      'Illusia Agency is a social-first video production and content company in New Jersey and NYC, founded in 2023 by Parker Russo and Danny Drew. Meet the team.',
    h1: 'About Illusia Agency',
    inNav: true,
  },
  '/team': {
    path: '/team',
    label: 'Team',
    title: 'Our Team: Directors, Editors & Producers | Illusia Agency',
    description:
      "Meet Illusia's 17-person in-house team: co-founders Parker Russo and Danny Drew plus directors, videographers, editors, producers and social managers.",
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
};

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
