# CLAUDE CODE: Illusia SEO + AI-Search Implementation Brief

> Prepared by Sage (Illusia's SEO & AI Search specialist), Dec 3, 2026. Drop this file in the root of the illusiaagency.com repo.

## How to use this file (Claude Code, read first)
1. Read this whole file, then inspect the repo to learn the framework, routing and deploy setup before changing anything.
2. Work through the tasks **in ID order, starting with Section 3 (P0 quick wins, SEO-001 to SEO-017)**. Do not start Section 4+ until every P0 is done and Parker has reviewed it.
3. Each task has "why", exact implementation (copy, meta, JSON-LD) and acceptance criteria. Use the copy and JSON-LD as written unless it conflicts with the codebase; adapt the code, not the facts.
4. Open decisions (Section 0, "Decisions for Parker"): use the listed defaults until Parker says otherwise. Never invent facts (numbers, clients, addresses, phone) that aren't in this file.
5. After finishing each task, change its `Status: todo` to `Status: done (YYYY-MM-DD)` in this file.
6. Commit in small, logical commits on a new branch (e.g. `seo/p0-quick-wins`). **Do not deploy or merge to main until Parker reviews the diff.** At the end, give Parker a short summary of what changed and anything you couldn't do.
7. Off-site work (Google Business Profile, Search Console, reviews, directories) is Parker's job and is intentionally not in this file.

---

# Illusia Agency — SEO + GEO/AEO Plan (v1)

**Owner:** Sage (SEO/GEO bot, reports to Ari) · **Executor:** Parker's Claude Code (site repo) + Parker/team (off-site, Section 7)
**Created:** 2026-11-18, America/New_York · **Site:** https://illusiaagency.com (Next.js app router on Vercel, prerendered)
**Evidence / raw notes:** `/home/box/illusia/kb/agents/08-seo-geo.md`

---

## 0. Summary

illusiaagency.com is one strong-looking homepage that Google and AI engines can barely read. Audit of 2026-11-18:

1. **No robots.txt, sitemap.xml or llms.txt** (all 404).
2. **Effectively one indexable page.** `/work`, `/services`, `/about`, `/contact`, `/team` all 404. The nav items (Work, Services, About, Team) are `<button>`s, not links. The only other live pages are `/talent` and `/our-deck`. Nothing links to either. `/mediaradar-pricing-deck` is also live and is correctly `noindex`.
3. **No structured data and no NAP.** There is no JSON-LD anywhere. The site never shows the address, city, phone or service area. "New Jersey", "Howell" and "New York" never appear as text. The only "NJ/NYC" sits in a stat that ships as "—" until JavaScript fills it.
4. **Not ranking.** illusiaagency.com showed up for 0 of 22 non-brand queries checked. Even the query "Illusia Agency" returns LinkedIn, not the site. Scout's competitors hold the NJ/NYC event, activation and social queries with service and location pages plus FAQ schema: Raised Media Co., LUME, Goose, Wave Media, XPOSRE and Riccardi. Raised, LUME, Goose and Riccardi also publish an llms.txt.
5. **Broken share image and GBP link.** `og:image` (`/og-image.jpg`) returns 404. A public place record that appears to mirror the Google listing links to `https://www.illusiaagency.com/contact-us`, which also returns 404.
6. **The homepage is very heavy.** It preloads 50 images, one of them a **33.3 MB** PNG (`/images/work/predator-thumb.png`). Images total about 39 MB. The 17 self-hosted MP4s total about 307 MB, and 4 of them use `preload="auto"`. No image sets width, height or lazy loading.
7. **The best content is hidden.** `/our-deck` has about 1,750 words of real case studies but no canonical, no schema, no inbound links, and alt text missing on 36 of 61 images. The case studies are The Odyssey premiere, Tyson 2.0's NYC launch, ESC's "The Mummy" (11.9M views on $6,125), Joby Project Nexus and the Searchlight BTS film.

**Plan:** (a) ship the Section 3 quick wins in one PR; (b) build the pages Google and AI engines need before they will cite Illusia: 8 service pages, NJ and NYC location pages, a Howell studio page, a Work hub with 5 case studies, and About, Contact and FAQ pages; (c) fix off-site entity signals (GBP, directories, LinkedIn About, reviews).

**Task counts:** **Total 53: P0 20 · P1 25 · P2 8** (OFF-012 added 2026-11-23; OFF-013 and OFF-014 added 2026-11-30)

### Decisions for Parker (Claude Code uses the defaults until told otherwise)
| # | Decision | Default |
|---|---|---|
| D1 | One public views number. The homepage says 800M+, /our-deck says 850M+, the KB press toolkit says 900M+ | `850M+` (latest public deck), single constant |
| D2 | Public phone | `+1-732-757-2198` (already public on the place listing) |
| D3 | Team size: the homepage shows 17 people, the deck says 18 full-time | "18-person in-house team" |
| D4 | Client names on case pages | Only what /our-deck already publishes; no new metrics |
| D5 | Publish "starting at" pricing? (Raised, Goose-style competitors, PNDA and Rosalia publish prices, and AI cost answers quote them) | Not in v1 |
| D6 | Founding year | `2023` (as the site shows); About says "formerly PJR Agency" |

---

## 1. Target queries

Checked 2026-11-18 with the box's WebSearch tool, which is not a logged-in Google SERP, so read positions as directional. Scout's competitor ranks are in [brackets].

| # | Query | Target page | Illusia now | Who ranks / is cited now |
|---|---|---|---|---|
| Q1 | video production company New Jersey | /new-jersey-video-production | Not found | BLL Films, Perlow, Custom Video Productions (Red Bank), Indigo, SKO Films |
| Q2 | video production company Monmouth County NJ | /new-jersey-video-production, /studio | Not found | Cineselector, Monmouth Media House, The Production House, CFW, Bizzmore |
| Q3 | content studio / video production Howell NJ | /studio | LinkedIn page only (#4) | Edit Cellar (Howell), Zeelum Studios (Howell), Dice Media |
| Q4 | video production Jersey Shore / Red Bank / Asbury Park | /new-jersey-video-production | Not found | Wave Media [#12], Evora, Red Eye Media |
| Q5 | social media content agency New Jersey | /services/social-media-content | Not found | Goose Media Group [#11], PNDA, Marketing Outlet Group, Rosalia, RCL |
| Q6 | social media content agency NYC (short-form) | /services/social-media-content, /nyc-video-production | Not found | Prvail Labs, Big Wave Content, Click Alb, Rizzle |
| Q7 | video production company NYC for brands / social | /nyc-video-production | Not found | Absolute R [#18], Gos4, True Shot, LO Media, Dendera |
| Q8 | event video production NYC / activation recap | /services/event-video-production | Not found | LUME [#5], Raised Media Co. [#2], Riccardi, Plural, CVNYC |
| Q9 | event videography New Jersey | /services/event-video-production, /new-jersey-video-production | Not found | Riccardi, Keith Edward, Shore Brand Events, ASL |
| Q10 | (AI) who can film our NYC activation and deliver same-day social? | /services/event-video-production | Not cited | Raised, WeCapture, Riccardi, LUME |
| Q11 | experiential content capture agency NYC | /services/event-video-production | Not found | Raised, Reckon, HappyMonday, WeCapture, LUME |
| Q12 | white-label event video partner for experiential agencies | /services/white-label-agency-production | Not found | ProEvent Video, XPOSRE [#8], Production Solved, MemeHouse |
| Q13 | movie premiere / red carpet video production | /work/the-odyssey-premiere | Not found | Booth Empire, ERA Media, Broadcast Management Group |
| Q14 | UGC / short-form content production agency | /services/ugc-content-production | Not found | PlusROI, Narrative, VID, Spark UGC, WayOut [#13] |
| Q15 | UGC content creation agency NJ / NYC | /services/ugc-content-production | Not found | NJ Content Studio, Nickie Marketing NJ, GliscoLab, BEGOOD |
| Q16 | brand content studio New York / New Jersey | / , /services/brand-video-production | Not found | Underscore, Overskies, EOTI, Slate Studios, Prospekt |
| Q17 | (AI) best social-first content agencies for brands | / + off-site lists | Not cited | We Are Social, VaynerMedia, Born Social (medianug, sociallyin lists) |
| Q18 | (AI) best video production companies in NJ 2026 | off-site (Clutch, lists) | Not cited | trendygrandad list, awakenedfilms list, Clutch NJ, SKO, Blue Marble |
| Q19 | (AI) how much does an event recap video cost NYC/NJ | /guides/event-recap-video-cost | Not cited | MC Productions NJ, Celebration Ent., inspire-station |
| Q20 | social content retainer NJ restaurants / hospitality | /services/social-media-content | Not found | Brand To Table, Restaurant Media Group, Goose, Rowe [#17] |
| Q21 | video podcast studio Monmouth County NJ | /services/podcast-production, /studio | Not found | AVP.Live (Freehold), Unlimited Studios (Long Branch), Peerspace |
| Q22 | AI-generated commercial production agency NY | /services/ai-generated-content | Not found | Artroom8, Briese Digital, Dreamachine, Polar Opposite |
| Q23 | Illusia Agency (brand) | / | LinkedIn ranks, not the site | LinkedIn, Gappsy (outdated, says Freehold) |
| Q24 | live-stream production Kick/Twitch NJ NYC | /services/live-production | **Not checked** | — |
| Q25 | sizzle reel / event recap production company | /services/event-video-production | **Not checked** | — |

**Recheck 2026-11-23** (same WebSearch tool, directional, not a logged-in Google SERP): **Q23 brand query "Illusia Agency" now returns illusiaagency.com at #1** (LinkedIn #2), up from LinkedIn-only on Nov 18. "what is Illusia Agency" also surfaces the site, LinkedIn, Crunchbase and Gappsy, and the tool's AI synthesis describes Illusia as a New Jersey creative production agency [proxy only]. Non-brand: still **0 of 24** (Q1–Q22, Q24, Q25 now checked). Q3 Howell: Illusia's LinkedIn no longer appears (was #4); Edit Cellar holds it. Q10 same-day activation: LUME, Raised, WeCapture, Tone Films. Q24 live-stream: Absolute Gravity, The Livestream Experts, Lark Media, LiveX. Q25 sizzle reel: Splyce House, Argus HD, Long Island Streaming. Logged-in AI engines still **not queried** [UNVERIFIED].

**Recheck 2026-11-30** (same WebSearch tool, directional proxy, not a logged-in Google SERP): **Q23 holds:** "Illusia Agency" returns illusiaagency.com #1, LinkedIn #2, /talent #3, Crunchbase #4 and Parker's personal LinkedIn #5. That LinkedIn profile lists the Illusia role "in Freehold, New Jersey", and the tool's synthesis for "Illusia Agency Howell NJ video production reviews" now says "Howell/Freehold" (see OFF-013). `site:illusiaagency.com` still returns no results. Non-brand: still **0 of 24**. New names in the top 5 since Nov 23: Shades Studios (Tinton Falls; Q1, Q18) and Ascari Digital (Cherry Hill; Q1, Q9, Q19; has llms.txt, FAQPage and VideoObject schema, and publishes prices). Yuson Media and Mackanic Media (Howell, both LinkedIn pages) now appear for Q3, which Edit Cellar still leads. Kasey Bruce Media and Kicker Video appear for Q12, Eterna Concepts for Q11, Fused Films for Q10, and EXV ("from $15K") for Q25. Q17 now cites 2026 lists from amielmarketing.com, nogood.io and convrt.media (see OFF-014). Logged-in AI engines were still **not queried** [NOT VERIFIED].

**AI engines:** ChatGPT, Claude, Gemini, AI Overviews and Copilot were **not queried** because they need logins. Perplexity returned 403. The "cited" column comes from the search tool's own AI summary, which is only a proxy. Recheck by hand once the work ships (OFF-011).

---

## 2. Rules for Claude Code
- Work top to bottom: Section 3 first (one PR), then 4, 5, 6. Mark `Status: done` and add a changelog line as each task ships.
- Keep every business fact in one place, `lib/site.ts`. Generate the footer, JSON-LD, llms.txt and metadata from it.
- The canonical host is `https://illusiaagency.com` (www already 308s to the apex).
- Never invent metrics. Use only numbers already public on the site or /our-deck, or the D1–D6 defaults above.
- Leave noindex decks noindex. Don't add client-specific pricing decks to the sitemap.

```ts
// lib/site.ts
export const SITE = {
  url: "https://illusiaagency.com",
  name: "Illusia Agency",
  legalName: "Illusia Agency LLC",
  alternateName: ["Illusia", "PJR Agency"],
  email: "parker@illusiaagency.com",
  phone: "+1-732-757-2198", // D2
  address: { streetAddress: "2212 US Highway 9", addressLocality: "Howell", addressRegion: "NJ", postalCode: "07731", addressCountry: "US" },
  geo: { latitude: 40.182522, longitude: -74.249752 }, // public place record; verify in GBP
  hours: "Mo-Fr 09:00-18:00",                          // public place record; verify in GBP
  foundingDate: "2023",                                // D6
  stats: { views: "850M+", brands: "50+", founded: "2023", hq: "Howell, NJ · NYC", team: 18 }, // D1, D3
  boilerplate: "Illusia Agency is a social-first creative production company based in Howell, New Jersey, producing event and brand-activation video, short-form social content and brand films for brands and agencies across New Jersey, New York City and nationwide.",
  sameAs: [
    "https://www.instagram.com/illusiaagency",
    "https://www.tiktok.com/@illusiaagency",
    "https://www.youtube.com/@IllusiaAgency",
    "https://www.linkedin.com/company/illusia-agency",
    "https://www.facebook.com/illusiaagency/",
  ],
};
```

---

## 3. Quick wins: P0, low effort, high impact (ship first)

### SEO-001 · P0 · Add robots.txt · Status: done (2026-12-03)
**Why:** `/robots.txt` returns 404, so crawlers and AI bots get no sitemap pointer.
**Implement:** `app/robots.ts`
```ts
import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/mediaradar-pricing-deck", "/api/"] },
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot-Extended", "Bingbot"], allow: "/" },
    ],
    sitemap: "https://illusiaagency.com/sitemap.xml",
    host: "https://illusiaagency.com",
  };
}
```
Disallow any other client-specific pricing or proposal decks too, and keep their `noindex` meta.
**Accept:** `curl -s https://illusiaagency.com/robots.txt` returns 200 and includes the Sitemap line.

### SEO-002 · P0 · Add sitemap.xml · Status: done (2026-12-03)
**Why:** `/sitemap.xml` returns 404, and `/our-deck` and `/talent` are orphan pages that nothing links to.
**Implement:** `app/sitemap.ts` that lists every indexable route: `/`, `/our-deck`, `/team`, plus each Section 4 page as it ships. Use real `lastModified` dates and leave out `noindex` routes.
**Accept:** returns 200 XML; every URL in it returns 200 and is self-canonical. Parker submits it in GSC and Bing (OFF-002).

### SEO-003 · P0 · Rewrite homepage title, description, OG/Twitter text · Status: done (2026-12-03)
**Why:** The current title is "Illusia Agency — Creative Production" and the description is "We build empires… the world's most recognizable brands". Neither has a service or place keyword. The OG description is just "Creative Production Agency".
**Implement (exact):**
- title: `Illusia Agency | Social-First Video & Content Production, NJ & NYC`
- description: `Illusia is a social-first content production agency in Howell, NJ serving New Jersey, New York City and nationwide: event and activation video, short-form social content, brand films, UGC and podcasts.`
- og:title / twitter:title: `Illusia Agency — Social-First Brand Content, NJ & NYC`
- og:description / twitter:description: `Event and activation video, short-form social content and brand films from an 18-person in-house team in Howell, NJ, with priority edits inside 24 hours.`
- Root layout: `metadataBase: new URL("https://illusiaagency.com")`.
**Accept:** view-source on `/` shows these exact strings.

### SEO-004 · P0 · Organization + ProfessionalService + WebSite JSON-LD · Status: done (2026-12-03)
**Why:** The site has no structured data, and third parties disagree about the basics: Gappsy says Freehold, a place record says "Fort Plains", LinkedIn says Howell. Schema is the main way to tell Google's Knowledge Graph and LLMs who Illusia is.
**Implement:** in the root layout (every page), generated from `SITE`:
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://illusiaagency.com/#organization",
      "name": "Illusia Agency",
      "legalName": "Illusia Agency LLC",
      "alternateName": ["Illusia", "PJR Agency"],
      "url": "https://illusiaagency.com/",
      "logo": "https://illusiaagency.com/images/illusia-logo.png",
      "image": "https://illusiaagency.com/og-image.jpg",
      "description": "Illusia Agency is a social-first creative production company based in Howell, New Jersey, producing event and brand-activation video, short-form social content and brand films for brands and agencies across New Jersey, New York City and nationwide.",
      "slogan": "We make content impossible to scroll past.",
      "foundingDate": "2023",
      "founder": [
        {"@type": "Person", "@id": "https://illusiaagency.com/#parker-russo", "name": "Parker Russo", "jobTitle": "Co-Founder & CEO"},
        {"@type": "Person", "@id": "https://illusiaagency.com/#danny-drew", "name": "Danny Drew", "jobTitle": "Co-Founder, Director of Videography"}
      ],
      "email": "parker@illusiaagency.com",
      "telephone": "+1-732-757-2198",
      "address": {"@type": "PostalAddress", "streetAddress": "2212 US Highway 9", "addressLocality": "Howell", "addressRegion": "NJ", "postalCode": "07731", "addressCountry": "US"},
      "geo": {"@type": "GeoCoordinates", "latitude": 40.182522, "longitude": -74.249752},
      "openingHours": "Mo-Fr 09:00-18:00",
      "areaServed": [
        {"@type": "State", "name": "New Jersey"},
        {"@type": "City", "name": "New York City"},
        {"@type": "AdministrativeArea", "name": "Monmouth County, NJ"},
        {"@type": "Country", "name": "United States"}
      ],
      "knowsAbout": ["social-first video production", "event and brand activation video", "short-form video", "UGC content production", "brand films", "movie premiere and red carpet coverage", "white-label agency production", "AI-generated campaign content", "live-stream production", "video podcast production"],
      "numberOfEmployees": {"@type": "QuantitativeValue", "value": 18},
      "sameAs": [
        "https://www.instagram.com/illusiaagency",
        "https://www.tiktok.com/@illusiaagency",
        "https://www.youtube.com/@IllusiaAgency",
        "https://www.linkedin.com/company/illusia-agency",
        "https://www.facebook.com/illusiaagency/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://illusiaagency.com/#website",
      "url": "https://illusiaagency.com/",
      "name": "Illusia Agency",
      "publisher": {"@id": "https://illusiaagency.com/#organization"},
      "inLanguage": "en-US"
    }
  ]
}
```
As each service page ships (SEO-018–024), add `hasOfferCatalog` → `Offer` → `itemOffered: {"@id": "https://illusiaagency.com/services/<slug>#service"}`.
**Accept:** Rich Results Test and validator.schema.org report 0 errors, and the NAP matches the footer (SEO-005) character for character.

### SEO-005 · P0 · NAP + service area in the footer; dynamic © year · Status: done (2026-12-03)
**Why:** No address, city or phone appears anywhere on the site. Local ranking and LLM entity matching need visible NAP that matches the GBP. The footer still says "© 2025".
**Implement:** plain-text footer block on every page:
```
Illusia Agency
2212 US Highway 9, Howell, NJ 07731
(732) 757-2198 · parker@illusiaagency.com
Social-first video and content production for brands and agencies in New Jersey, New York City and nationwide.
© {new Date().getFullYear()} Illusia Agency LLC
```
Link the address to the Google Maps place URL once Parker confirms it (OFF-001).
**Accept:** the NAP shows as text on every page and matches the schema exactly.

### SEO-006 · P0 · Fix the 404 og:image · Status: done (2026-12-03)
**Why:** `og:image` and `twitter:image` point to `https://illusiaagency.com/og-image.jpg`, which returns 404, so link shares show no image.
**Implement:** add a 1200×630 JPG (under 300 KB) at `public/og-image.jpg`, such as a reel still with the logo, or use `app/opengraph-image.tsx`. Check that `/our-deck/img/og-cover.jpg` resolves too.
**Accept:** `curl -I` returns 200 `image/jpeg`, and LinkedIn Post Inspector shows the image.

### SEO-007 · P0 · Redirect /contact-us (GBP link) + legacy/likely URLs · Status: done (2026-12-03)
**Why:** The public place record that mirrors the Google listing sends visitors to `https://www.illusiaagency.com/contact-us` (404). Old-site URLs may also still carry backlinks; Gappsy still describes the old site.
**Implement:** add these permanent redirects to `next.config` `redirects()`:
- `/contact-us` → `/contact` (until SEO-029 ships, use `/#contact`)
- `/about-us` → `/about` (until it ships, use `/`)
- `/talent` → `/team` (rename the route, SEO-016)
- `/portfolio` and `/case-studies` → `/work` (until it ships, use `/#work`)
**Accept:** `curl -I https://illusiaagency.com/contact-us` returns 308 and lands on a 200 page.

### SEO-008 · P0 · Publish /llms.txt (+ /llms-full.txt later) · Status: done (2026-12-03)
**Why:** Raised, LUME, Goose and Riccardi all publish one; Illusia's returns 404. It gives AI crawlers a clean summary of who Illusia is.
**Implement:** `public/llms.txt`. List only URLs that return 200, so ship with Services/Locations/Work lines commented out and add each one as its page goes live:
```markdown
# Illusia Agency

> Illusia Agency (Illusia Agency LLC, formerly PJR Agency) is a social-first creative production company based in Howell, New Jersey (2212 US Highway 9, Howell, NJ 07731). An 18-person in-house team of strategists, directors, photographers, editors and creatives produces event and brand-activation video, short-form social content, brand films, UGC, AI-generated campaigns, live-stream and podcast production for brands, agencies and public figures across New Jersey, New York City and nationwide.

Key facts:
- Positioning: social-first brand content, premium production built to perform on Instagram, TikTok, YouTube and X.
- Works brand-direct and as a white-label production partner for experiential and creative agencies.
- Turnaround: priority deliverables within 24 hours; on-site editors for same-day social when the schedule demands it. Typical lead time 2–3 weeks.
- Studio in Howell, NJ (Monmouth County) with a podcast set. Serves NJ and NYC; travels nationwide.
- Brands and productions worked with (direct or agency-supported) include Disney, Netflix, Hulu, Lionsgate, Searchlight Pictures, 20th Century Studios, Joby Aviation, BLADE, Expedia, Salesforce, Prada, Ford, WWE, Topps, Tyson 2.0 and Experiential Supply Co.
- Founders: Parker Russo (Co-Founder & CEO) and Danny Drew (Co-Founder, Director of Videography).
- Contact: parker@illusiaagency.com · +1-732-757-2198

## Services
- [Event & brand activation video](https://illusiaagency.com/services/event-video-production): recap films, same-day social cuts, premieres, red carpets, launches, festivals, conferences
- [Social media content](https://illusiaagency.com/services/social-media-content): monthly short-form content programs, strategy, posting
- [Brand video production](https://illusiaagency.com/services/brand-video-production): brand films, commercials, campaign stills
- [UGC content production](https://illusiaagency.com/services/ugc-content-production): creator-style short-form for organic and paid social
- [White-label agency production](https://illusiaagency.com/services/white-label-agency-production): crews, editors and producers under your agency's name
- [AI-generated campaigns](https://illusiaagency.com/services/ai-generated-content)
- [Live-stream production](https://illusiaagency.com/services/live-production): Kick, Twitch, X, OBS builds
- [Video podcast production](https://illusiaagency.com/services/podcast-production)

## Locations
- [New Jersey video production](https://illusiaagency.com/new-jersey-video-production)
- [New York City video production](https://illusiaagency.com/nyc-video-production)
- [Howell, NJ studio](https://illusiaagency.com/studio)

## Work
- [All work](https://illusiaagency.com/work)
- [The Odyssey official movie premiere](https://illusiaagency.com/work/the-odyssey-premiere)
- [Tyson 2.0 citywide NYC launch](https://illusiaagency.com/work/tyson-2-0-nyc-launch)
- [Experiential Supply Co. — The Mummy clipping campaign, 11.9M views](https://illusiaagency.com/work/the-mummy-clipping-campaign)
- [Joby Aviation — Project Nexus, Texas](https://illusiaagency.com/work/joby-project-nexus)
- [Ready or Not 2 premiere BTS for Searchlight Pictures](https://illusiaagency.com/work/ready-or-not-2-premiere-bts)

## Company
- [Capabilities deck](https://illusiaagency.com/our-deck)
- [Team](https://illusiaagency.com/team)
- [About](https://illusiaagency.com/about) · [FAQ](https://illusiaagency.com/faq) · [Contact](https://illusiaagency.com/contact)
```
Once Section 4 ships, generate `/llms-full.txt` at build time from the plain-text body of every service, location and case page.
**Accept:** returns 200 as text, and every link in it returns 200.

### SEO-009 · P0 · Turn nav buttons into real links · Status: done (2026-12-03)
**Why:** Work, Services, About and Team are `<button>`s, so the homepage has no crawlable internal links. Its only links are `#work`, `#contact` and `/`. The "View All Projects →" link points to `#contact`.
**Implement:** use `<Link href>` for Work `/work`, Services `/services`, About `/about`, Team `/team` and Work With Us `/contact`, using `/#section` anchors until each page exists. Point "View All Projects →" to `/work`. Add a footer nav that links every service page, both location pages, `/our-deck` and `/faq`.
**Accept:** view-source shows `<a href>` for every nav item, with no `<button>` nav.

### SEO-010 · P0 · Self-canonical on every page · Status: done (2026-12-03)
**Why:** No page has `<link rel="canonical">`.
**Implement:** with `metadataBase` set (SEO-003), add `alternates: { canonical: "/<path>" }` to every route. The homepage canonical is `https://illusiaagency.com/`.
**Accept:** every 200 page has exactly one absolute self-canonical.

### SEO-011 · P0 · Server-render the stats (they ship as "—") · Status: done (2026-12-03)
**Why:** The four stats render as `—` in the HTML. The real values (`800M+`, `50+`, `2023`, `NJ/NYC`) live only in `data-stat` attributes that JavaScript fills in. Crawlers and many AI fetchers see "— Organic views — Active brands — Founded — HQ".
**Implement:** render `SITE.stats` values as text in the DOM, with any count-up animation layered on top. Apply D1 (850M+) and change the HQ value to `Howell, NJ · NYC`.
**Accept:** `curl -s https://illusiaagency.com/ | grep '>850M+<'` matches.

### SEO-012 · P0 · Stop preloading 50 images; shrink the 33 MB thumbnail · Status: done (2026-12-03)
**Why:** The homepage emits 50 `<link rel="preload" as="image">` tags covering every logo, headshot and work thumbnail. `predator-thumb.png` is 33.3 MB, `joby.png` 1.6 MB and `rove-thumb.png` 1.0 MB, about 39 MB of images in total. No image sets `width`, `height` or `loading`. This is the biggest page-speed and LCP problem on the site.
**Implement:**
1. Re-encode the work thumbnails to AVIF/WebP at display size, each ≤ 200 KB.
2. Use `next/image` with `width`, `height` and `sizes`. Only the hero/LCP image gets `priority`; everything else lazy-loads.
3. Client logos as SVG or ≤ 20 KB WebP, not preloaded. Team headshots as ≤ 60 KB WebP, lazy.
**Accept:** ≤ 3 image preloads in the HTML; no image over 400 KB; under 2 MB of images on first load.

### SEO-013 · P0 · Stop auto-loading ~36 MB of video · Status: done (2026-12-03)
**Why:** The 17 MP4s total about 307 MB. Four use `preload="auto"`: `ig-reel-1`, `ig-reel-2` and `ig-reel-3` (about 33.5 MB together) and `airo-web` (2.4 MB). Several videos have no poster.
**Implement:** set `preload="none"` (or `metadata`) and a `poster` on every `<video>`, and only play when the video scrolls into view. Background loops should be ≤ 5 MB 720p cuts. Longer term, host the reels on YouTube or Mux too (this also helps SEO-027).
**Accept:** no `preload="auto"` anywhere, and under 5 MB transferred on a cold first load of `/`.

### SEO-014 · P0 · Fix LinkedIn admin link + social link labels · Status: done (2026-12-03)
**Why:** The footer LinkedIn icon points to `https://www.linkedin.com/company/100301560/admin/dashboard/`, an admin page that sends visitors to a login wall. The social icons have no accessible names, and Instagram appears under two URL variants.
**Implement:** link LinkedIn to `https://www.linkedin.com/company/illusia-agency`, give every icon an `aria-label` (e.g. "Illusia Agency on LinkedIn") plus `rel="me noopener"`, and use `https://www.instagram.com/illusiaagency` as the single Instagram URL.
**Accept:** no `/admin/` URL anywhere in the HTML.

### SEO-015 · P0 · Alt text on all content images · Status: done (2026-12-03)
**Why:** 7 of 74 homepage images have empty alt, including all 5 work thumbnails. On /our-deck, 36 of 61 images have none.
**Implement (homepage, exact):**
- `odyssey-thumb.jpg` → `The Odyssey official movie premiere: red carpet and activation coverage by Illusia Agency`
- `ig-thumb-1.png` → `Devil Wears Prada 2 premiere content for 20th Century Studios`
- `rove-thumb.png` → `Rove summer launch hero campaign`
- `joby.png` → `Joby Aviation NYC vertiport launch event coverage`
- `predator-thumb.png` → `Predator red carpet premiere video for 20th Century Studios`
- The decorative dots `illusia-icon-dot-left/right.png` keep `alt=""` and get `aria-hidden="true"`.
- /our-deck: give each image a descriptive alt (client + what's shown).
**Accept:** the Lighthouse "image-alt" audit passes on `/` and `/our-deck`.

### SEO-016 · P0 · Unique metadata for /talent (→ /team) and /our-deck; link both · Status: done (2026-12-03)
**Why:** `/talent` reuses the homepage title and description word for word, and search engines have indexed it. `/our-deck` is the richest page on the site but has no canonical and no inbound links.
**Implement:**
- Move `/talent` to `/team` (308 per SEO-007). Title: `Our Team | Illusia Agency — Directors, Editors & Producers, NJ & NYC`. Description: `Meet the 18-person in-house team behind Illusia Agency: co-founders Parker Russo and Danny Drew plus directors, videographers, editors, producers and social media managers in Howell, NJ.`
- `/our-deck`: title `Capabilities & Credentials 2026 | Illusia Agency`; description `How Illusia plugs in as a social-first production partner for brands, agencies and live events: services, output model, case studies and team.` Add a self-canonical and links from the nav/footer and from `/work`.
**Accept:** no two indexable pages share a title or a description.

### SEO-017 · P0 · Homepage H1 + intro that say what and where · Status: done (2026-12-03)
**Why:** The H1 "We make content impossible to scroll past." carries no service or location. Engines lean on the H1 and first paragraph to decide what a business is.
**Implement:**
- `<h1><span class="eyebrow">Social-First Content Production Agency in NJ & NYC</span> We make content impossible to scroll past.</h1>`. The visual headline stays as is; the eyebrow is small caps above it.
- New paragraph under the hero: `Illusia Agency is a social-first creative production company based in Howell, New Jersey. Our in-house team of directors, editors and producers films events, brand activations, premieres and ongoing social content for brands and agencies in New Jersey, New York City and nationwide, with priority edits delivered within 24 hours.`
- Change the services H2 to `Video, social and live production services`, and link each service H3 to its page once that page exists.
**Accept:** exactly one H1, and it contains "NJ" and "NYC".

---

## 4. Page architecture (P1, after quick wins)

```
/services                               hub
/services/event-video-production        flagship
/services/social-media-content
/services/brand-video-production
/services/ugc-content-production
/services/white-label-agency-production
/services/ai-generated-content
/services/live-production
/services/podcast-production
/new-jersey-video-production            location
/nyc-video-production                   location
/studio                                 Howell studio + podcast set
/work  +  /work/<5 case studies>
/about  /team  /faq  /contact  /our-deck
```
Branding & Identity and Website Design stay as sections on `/services`, since they don't bring in production clients.

**Template for every service page:** given title, meta and H1. Then a 40–60-word answer-first intro (who, what, where, proof, speed) and a "Key facts" `<dl>` (Based in · Serves · Turnaround · Lead time · Works with). H2s: What we produce · How it works · Turnaround & deliverables · Selected work (2–3 case links) · Where we work (links to both location pages) · FAQ (4–6) · CTA to /contact. 700–1,200 words, 1–3 videos with posters. JSON-LD: `Service`, `FAQPage`, `BreadcrumbList`:
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://illusiaagency.com/services/event-video-production#service",
  "name": "Event and brand activation video production",
  "serviceType": "Event video production",
  "provider": {"@id": "https://illusiaagency.com/#organization"},
  "areaServed": [{"@type": "State", "name": "New Jersey"}, {"@type": "City", "name": "New York City"}, {"@type": "Country", "name": "United States"}],
  "url": "https://illusiaagency.com/services/event-video-production",
  "description": "Multi-camera event and brand activation coverage with on-site editors: recap films, same-day vertical social cuts, photo galleries, interviews and PR string-outs."
}
```
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://illusiaagency.com/"},
    {"@type": "ListItem", "position": 2, "name": "Services", "item": "https://illusiaagency.com/services"},
    {"@type": "ListItem", "position": 3, "name": "Event Video Production", "item": "https://illusiaagency.com/services/event-video-production"}
  ]
}
```
FAQPage pattern (fill from each page's visible FAQ; the text must match exactly):
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {"@type": "Question", "name": "How fast can you deliver event content?", "acceptedAnswer": {"@type": "Answer", "text": "Priority deliverables land within 24 hours, and with on-site editors we can post vertical social cuts the same day while the event is still running."}}
  ]
}
```
Note: since 2023 Google shows FAQ rich results only for authoritative government and health sites. FAQ blocks are here for AI-answer extraction and conversion, not SERP snippets.

### SEO-018 · P1 · /services/event-video-production (flagship, full copy) · Status: todo
**Why:** This covers Q8–Q11, Q13 and Q25, and it is where Illusia has its strongest proof. LUME, Raised and Riccardi rank with exactly this kind of page.
**Meta:** title `Event & Brand Activation Video Production | NJ & NYC | Illusia` · description `Event and activation video for brands and experiential agencies in NJ, NYC and nationwide: multi-camera coverage, on-site editors, same-day social cuts and recap films within 24 hours.`
**H1:** `Event & Brand Activation Video Production`
**Copy:**
> Illusia films events, brand activations, premieres and launches across New Jersey, New York City and nationwide. On-site editors deliver vertical social cuts the same day, and the finished recap film lands within 24 hours.
>
> **What we produce:** a hero recap film (the anchor cut) · rapid social reels and vertical cutdowns · a full photo gallery and selects · interviews and soundbites captured on site · behind-the-scenes content of the build and team · broadcast-ready PR string-outs · paid and web assets sized per channel · an archive kept for future campaign cuts.
>
> **Built for live environments:** red carpets and movie premieres, pop-ups and immersive activations, product launches, festivals, tours, conferences and summits, sponsor and hospitality environments. Crews scale from one or two shooters at an activation to multi-camera main-stage coverage, with photo and video working in sync.
>
> **How it works:** 1) Send us five things: date, times and location (call to wrap, load-in included); the run of show; the deliverables you need; when the first asset has to post; and how the content will be used (organic, paid, press or internal). 2) We scope the crew, shot list and edit plan. 3) We capture, with editors on site when the schedule calls for it. 4) Priority deliverables land inside 24 hours, followed by consolidated revisions, finals and the raw-media handoff. Typical lead time is 2–3 weeks, or faster when the date requires it.
>
> **Brand-direct or white-label:** we work directly with brand teams, or as an experiential agency's production partner under its name.
>
> **Selected work:** The Odyssey official movie premiere · *Ready or Not 2* premiere BTS for Searchlight Pictures (with Experiential Supply Co.) · Joby Aviation Project Nexus · The Mummy truck at Coachella and Las Vegas.
>
> **Where we work:** based in Howell, NJ; regularly on site in Manhattan, Brooklyn and across New Jersey; we travel nationwide.

**FAQ (visible + FAQPage):**
- *How fast can you deliver event content?* Priority deliverables land within 24 hours. With on-site editors, we can post vertical social cuts the same day, while the event is still running.
- *Do you cover events in New York City?* Yes. Illusia is based in Howell, New Jersey, and regularly films activations, premieres and launches in Manhattan, Brooklyn and across NYC, as well as nationwide.
- *What do you need from us to quote an event?* The date, times and location (call to wrap, including load-in), the run of show, the deliverables you need, when the first asset has to post, and how the content will be used.
- *Can you work under our agency's name?* Yes. We often work as a white-label production partner for experiential agencies, under their creative direction and their branding.
- *Do you shoot photo and video at the same time?* Yes. The photo and video crews work in sync, so one day can produce a recap film, social cutdowns, a photo gallery, interviews and PR string-outs.
**Accept:** ≥ 700 words; Service, FAQPage and Breadcrumb schema all validate; links to ≥ 2 case pages and to both location pages.

### SEO-019 · P1 · /services/social-media-content · Status: todo
**Meta:** title `Social Media Content Agency in NJ & NYC | Short-Form Video | Illusia` · description `Monthly short-form content programs for brands in New Jersey and New York: strategy, filming, editing, Reels and TikToks, posting and reporting from one in-house team.` · **H1** `Social Media Content Production & Management`
**Intro:** `Illusia plans, films and edits short-form social content for brands every month (Reels, TikToks, Shorts and photos) and can run posting and community management, shooting at our Howell, NJ studio or on location in New Jersey and New York City.`
**Outline:** What a monthly program includes: content pillars and shoot days. Typical output, scoped per brand, is about 7–12 short videos and 20–35 photos from a half-day, or about 12–20 videos and 40–60 photos from a full day. Who it's for: hospitality, restaurants, retail, fitness, consumer brands. Minimum term is usually 3 months. Distribution through a clipping network (link the Mummy case). Reporting. FAQ: Which platforms? Do we approve posts? How much content do we get? Can you post for us? How long is the contract?

### SEO-020 · P1 · /services/brand-video-production · Status: todo
**Meta:** title `Brand Video Production & Commercials | NJ & NYC | Illusia Agency` · description `Brand films, commercials and campaign stills for social, streaming and broadcast: concept, casting, production and post, versioned for every platform. Based in Howell, NJ.` · **H1** `Brand Films, Commercials & Campaign Content`
**Outline:** Creative development (treatment, story, casting). TV & streaming commercials, using the deck's line "crewed, lit and finished to network and streaming delivery specs, then versioned down". Post (color, sound, motion). Cases: Tyson 2.0 NYC launch, plus the Garmany of Red Bank and Dana Ford Lincoln narrative-comedy spots, which are already public on LinkedIn (confirm per D4). FAQ.

### SEO-021 · P1 · /services/ugc-content-production · Status: todo
**Meta:** title `UGC & Creator-Style Video Production for Brands | Illusia Agency` · description `Creator-style short-form video for organic and paid social: scripts, hooks, smartphone and cinema capture, fast edits and variations, produced in NJ & NYC.` · **H1** `UGC & Creator-Style Content Production`
**Outline:** What "UGC-style" means at Illusia, stated honestly: in-house content creators shooting on smartphones, not a creator marketplace. Hooks and variants for testing. Usage rights. Paid-social cutdowns. Turnaround. FAQ: Do you supply creators? Who owns usage rights? How many variations? Against PlusROI, Narrative, VID and WayOut, the difference to stress is the in-house crew and premium finish.

### SEO-022 · P1 · /services/white-label-agency-production · Status: todo
**Meta:** title `White-Label Event & Content Production for Agencies | Illusia` · description `Production partner for experiential, PR and creative agencies: crews, on-site editors and producers working under your name and creative direction in NJ, NYC and nationwide.` · **H1** `White-Label Production for Agencies`
**Outline:** How we plug in, using the deck's line "the in-house production team they never had to hire": crew augmentation, remote producer collaboration, 24-hour turnaround, on-site editors. No Illusia branding on deliverables; confidentiality. Multi-city coordination. Case: the Searchlight BTS film made for Experiential Supply Co. Partner FAQ: NDAs, whose branding, travel, how agency pricing works. XPOSRE and Raised ("Ours nowhere on it") both win with pages like this.

### SEO-023 · P1 · AI, live-stream, podcast service pages · Status: todo
Three pages on the shared template, 600–900 words each:
- `/services/ai-generated-content`: title `AI-Generated Campaigns & Commercials | Illusia Agency` · description `Campaign visuals and spots that look like a full location shoot, made without one, for when budget, timeline or location rule out a real shoot.` · H1 `AI-Generated Campaign Content`. Use the existing homepage AI reel: Carmelo Anthony STAYME7O, Miami Swim Week, Aegean Love Story, F4.
- `/services/live-production`: title `Live-Stream Production for Kick, Twitch & X | Illusia Agency` · description `End-to-end live show production: custom scenes, OBS builds, multi-cam and real-time directing for creators and brands in NJ & NYC.` · H1 `Live-Stream Production`.
- `/services/podcast-production`: title `Video Podcast Production Studio in Howell, NJ | Illusia Agency` · description `Full-service video podcast production from our Howell, NJ studio and podcast set: strategy, multi-cam recording, editing, clips and distribution.` · H1 `Video Podcast Production`. Targets Q21 and links to `/studio`.

### SEO-024 · P1 · /services hub · Status: todo
Title `Services | Event Video, Social Content & Brand Films | Illusia` · description `Every Illusia service: event and activation video, social content programs, brand films, UGC, white-label agency production, AI campaigns, live-stream and podcast production.` · H1 `Production Services`. Eight cards linking to the service pages, plus short in-page sections for Branding & Identity and Website Design.

### SEO-025 · P1 · /new-jersey-video-production · Status: todo
**Why:** Covers Q1–Q5 and Q9. The site has no NJ copy at all today. This must not be a thin city-swap page; it needs real NJ proof.
**Meta:** title `Video Production Company in New Jersey | Illusia Agency, Howell NJ` · description `New Jersey video and social content production from Illusia's Howell studio: events, brand films, short-form content and podcasts for brands across Monmouth County, the Jersey Shore and statewide.` · **H1** `New Jersey Video Production & Social Content`
**Outline:**
- Intro: `Illusia Agency is a video and social content production company headquartered at 2212 US Highway 9 in Howell, New Jersey…`
- The studio: about 3,100 sq ft with a podcast set and conference room (confirm the size can be published).
- Areas: Monmouth County (Red Bank, Asbury Park, Freehold, Manasquan), Ocean County, Central and North Jersey, Jersey City/Hoboken.
- NJ work: Garmany of Red Bank, Dana Ford Lincoln, Manasquan Bank, hospitality clients (D4 clearance).
- Links to every service page, an embedded map, and an FAQ: Do you film outside Monmouth County? Can we shoot in your studio? Do you work with local businesses?
**Accept:** ≥ 800 words, ≥ 3 NJ proof points, a map embed, linked from the footer and from every service page.

### SEO-026 · P1 · /nyc-video-production · Status: todo
**Why:** Covers Q6–Q8 and Q10–Q11. Most of Illusia's biggest-brand proof is from NYC: the Joby NYC launch, Tyson 2.0's citywide NYC launch, the Mike Tyson NYC launch, the Carmelo Anthony STAYME7O Brooklyn tour, Champion KOTC NYC and the Times Square billboards.
**Meta:** title `NYC Video Production for Brands & Activations | Illusia Agency` · description `Event, activation and social-first video production in New York City: premieres, launches and brand content with same-day social cuts, from an NJ-based crew on site across the five boroughs.` · **H1** `New York City Video Production for Brands`
**Outline:**
- Intro that states accurately that Illusia is based in Howell, NJ and works on site in NYC. Parker should confirm the cadence wording.
- A grid of NYC work, with sections on activation coverage, NYC content days and logistics (permits, crew, load-in).
- FAQ: Are you based in NYC? Same-day edits in Manhattan? Do you travel beyond NYC?
- **No NYC street address** unless one actually exists.
**Accept:** ≥ 800 words, ≥ 4 NYC case links, no fake address.

### SEO-027 · P1 · VideoObject schema, captions, video sitemap · Status: todo
**Why:** Video is the product, but no video on the site has metadata, captions or a watch page.
**Implement:** for each featured video: a poster, a `<track kind="captions">` VTT file, a visible title and description, and:
```json
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "The Odyssey — Official Movie Premiere recap | Illusia Agency",
  "description": "Recap film of the official movie premiere of The Odyssey: arrivals, talent interactions and the atmosphere of the room, captured by Illusia Agency and versioned for press, paid and social.",
  "thumbnailUrl": ["https://illusiaagency.com/images/work/odyssey-thumb.jpg"],
  "uploadDate": "FILL-FROM-REAL-DATA (ISO 8601)",
  "duration": "FILL-FROM-ffprobe (e.g. PT1M30S)",
  "contentUrl": "https://illusiaagency.com/images/work/odyssey-web.mp4",
  "publisher": {"@id": "https://illusiaagency.com/#organization"}
}
```
Never guess `uploadDate` or `duration`. Add `<video:video>` entries to the sitemap. Upload the key reels to YouTube @IllusiaAgency with keyword titles that link back to the site; YouTube is a major AI-answer source.
**Accept:** Rich Results Test detects VideoObject on every case page.

### SEO-028 · P1 · /work hub + 5 case-study pages · Status: todo
**Why:** AI engines recommend vendors they can describe from evidence. Today Illusia's case content sits only inside the deck slides.
**Hub:** title `Work | Event, Premiere & Brand Content Case Studies | Illusia` · description `Case studies from Illusia Agency: movie premieres, citywide launches, activations and social campaigns for brands and studios in NJ, NYC and nationwide.` · H1 `Our Work`. Filters: Events & premieres · Brand & commercial · Social & distribution · AI.
**Case page template:** H1 = client + project. Summary box (Client · Agency partner · Location · Services · Deliverables · Turnaround · Results), then Challenge → What we did → Results → video → gallery → related services → CTA. JSON-LD: `CreativeWork` (creator → `#organization`) + `VideoObject`. Use only facts already public on /our-deck (D4):
1. `/work/the-odyssey-premiere`: title `The Odyssey Official Movie Premiere — Event Video Case Study | Illusia`. Red carpet, talent & VIP, photo gallery, recap film, same-day social. 323K+ views, 1,700+ new followers for the client, 2 major accounts won.
2. `/work/tyson-2-0-nyc-launch`: title `Tyson 2.0 Citywide NYC Launch Commercial — Case Study | Illusia`. Open brief; Illusia wrote the storyline, cast bikers across NYC and added a Tyson Santa, all built around Mike Tyson's in-store appearances; 1:50 film. The KB's "200M+ views / 102K+ followers" claim is **not** for publication until Parker confirms attribution.
3. `/work/the-mummy-clipping-campaign`: title `The Mummy: 11.9M Views on a $6,125 Budget — Clipping Campaign | Illusia`. Shot the Mummy truck at Coachella and Las Vegas for Experiential Supply Co. 91 creators, 506 approved clips, 11.9M views, $0.51 effective CPM against a $1.00 target, 195% of the view target, Apr 15–16. Keep the deck's disclaimer.
4. `/work/joby-project-nexus`: title `Joby Aviation Project Nexus, Texas — Event & PR Content | Illusia`. A nine-day embed with nightly photo selects, recaps and media-ready string-outs for owned, partner, government and press channels.
5. `/work/ready-or-not-2-premiere-bts`: title `Ready or Not 2 Premiere BTS for Searchlight Pictures | Illusia`. Documented the full build (load-in, rig, rehearsal, show night) for Experiential Supply Co.; the 4:45 film is now that agency's pitch reel.
**Accept:** 5 pages live at ≥ 500 words each, each linked from the hub, a service page and a location page, with no metric that isn't on /our-deck.

### SEO-029 · P1 · /about, /contact, /faq, /studio · Status: todo
- **/about**: title `About Illusia Agency | Social-First Production Company, Howell NJ` · description `Illusia Agency (formerly PJR Agency) is a social-first creative production company founded by Parker Russo and Danny Drew in Howell, New Jersey.` · H1 `About Illusia`. Founder story ("Design first. Marketing second. Production at scale."), how we plug in, clients, team link. `AboutPage` schema plus `Person` for both founders, with `sameAs` links from Parker.
- **/contact**: title `Contact Illusia Agency | Start a Production in NJ, NYC or Nationwide` · description `Tell us the date, location, run of show, deliverables and turnaround. Illusia Agency, 2212 US Highway 9, Howell, NJ 07731 · (732) 757-2198.` · H1 `Let's scope the production`. Full NAP, map, the five-essentials checklist and the form. The current `<form>` has no `action`, so test that the JS handler really delivers. `ContactPage` schema.
- **/faq**: all service FAQs plus the company FAQs below, with `FAQPage` schema.
- **/studio**: title `Content & Podcast Studio in Howell, NJ | Illusia Agency` · description `Illusia's Howell, NJ production studio with podcast set and conference room: in-studio shoots, product content and video podcasts in Monmouth County.` Photos with alt text and directions. Confirm whether outside clients can book it before using the word "rental".
**Company FAQ copy:**
- *What is Illusia Agency?* Illusia Agency is a social-first creative production company based in Howell, New Jersey. Its in-house team produces event and brand-activation video, short-form social content, brand films, UGC, AI-generated campaigns, live-streams and podcasts for brands, agencies and public figures.
- *Where is Illusia Agency located?* At 2212 US Highway 9, Howell, NJ 07731, in Monmouth County. The team works across New Jersey and New York City and travels nationwide.
- *Who founded Illusia Agency?* Parker Russo (Co-Founder & CEO) and Danny Drew (Co-Founder, Director of Videography). The company was formerly known as PJR Agency.
- *Which brands has Illusia worked with?* Direct and agency-supported work includes Disney, Netflix, Hulu, Lionsgate, Searchlight Pictures, 20th Century Studios, Joby Aviation, BLADE, Expedia, Salesforce, Prada, Ford, WWE, Topps and Tyson 2.0.
- *Is Illusia a production company or a social media agency?* Both. It plans, films, edits and distributes content, so strategy, production and posting sit with one accountable team.
**Accept:** all four pages live, in the sitemap and llms.txt, with valid schema.

### SEO-030 · P1 · Measurement hooks · Status: todo
Once Parker supplies the tokens (OFF-002), add `verification: { google: "<token>", other: { "msvalidate.01": "<token>" } }` to the root metadata. Add Vercel Speed Insights or `web-vitals` reporting. Never commit any secret. (No CWV/Lighthouse baseline exists yet because the PSI API was rate-limited during the audit; take one after deploy.)
**Accept:** GSC and Bing verified, sitemap submitted, CWV data reporting.

### SEO-031 · P1 · Internal linking rules · Status: todo
- Each service page links to both location pages, ≥ 2 case pages and /contact.
- Each case page links to its service(s) and its location page.
- Each location page links to every service.
- The footer links every service, both locations, /our-deck and /faq.
- Anchor text is the target keyword (for example "event video production in NYC"), never "learn more".
**Accept:** a crawl finds no orphan pages, and every page has ≥ 3 inbound internal links.

### SEO-032 · P1 · One entity boilerplate everywhere · Status: todo
Use `SITE.boilerplate` on the homepage intro, /about, llms.txt, the schema description, LinkedIn and GBP (the last two are OFF-001 and OFF-005). Retire "We build empires" and "the world's most recognizable brands" from all metadata. Unify the stats per D1 and D3.
**Accept:** the boilerplate appears on /, /about, llms.txt and in the schema.

### SEO-033 · P1 · Branded 404 · Status: todo
404s currently show Next's default page, which is `noindex` (correct). Add `app/not-found.tsx` with links to services, work and contact while keeping the 404 status.

---

## 5. Performance follow-ups (P2)

### SEO-034 · P2 · Cut JS/hydration · Status: todo
The audit measured about 271 KB of decompressed JS+CSS across 10 scripts. TTFB is fine (about 0.12 s from Vercel's edge cache). Lazy-load the team carousel and the AI reel grid with `next/dynamic`.
**Accept:** Lighthouse mobile Performance ≥ 85 and TBT < 200 ms.

### SEO-035 · P2 · Media guardrail script · Status: todo
Add `scripts/optimize-media.mjs` (sharp + ffmpeg), run as a pre-commit check. It blocks `/public` images over 500 KB and videos over 8 MB, and generates AVIF/WebP versions and posters.

---

## 6. GEO/AEO content

### SEO-036 · P1 · Answer-first blocks + Key facts box on all money pages · Status: todo
Every service, location and case page opens with a 40–60-word factual paragraph covering who, what, where, one public proof point, and speed, followed by a `<dl>` Key facts box. These are the passages LLMs quote.

### SEO-037 · P2 · /guides (buyer-question articles) · Status: todo
1,200–1,800 words each, with a dated byline (Parker or Frank, `Person` schema) and `Article` schema:
1. `/guides/event-recap-video-cost`: How much does an event recap video cost in NYC and NJ? (Q19). Publish price ranges only if D5 is approved; otherwise explain the cost drivers: crew, hours, rush, deliverable count, photo, raw footage, travel.
2. `/guides/brand-activation-content-checklist`: the five essentials, shot list, same-day posting workflow, usage rights.
3. `/guides/white-label-production-for-agencies`: how agencies brief a partner, NDAs, branding, pricing models.
4. `/guides/social-content-retainer-what-to-expect`: output per shoot day, cadence, approvals, reporting, terms.
5. `/guides/clipping-campaigns-explained`: CPM math, using the Mummy case as the worked example.

### SEO-038 · P2 · /why-illusia comparison page · Status: todo
Compare production company vs. social agency vs. creator marketplace, and show where Illusia fits: one accountable team, brand-direct or white-label, 24-hour turnaround, an NJ studio with NYC coverage. Don't knock named competitors.

### SEO-039 · P2 · Team bios + Person schema · Status: todo
Write a 2–3 sentence bio for each person on /team. Give the founders anchors (`#parker-russo`, `#danny-drew`) with `sameAs` links. Get each person's consent before linking their social profiles.

---

## 8. Definition of done for v1
- robots.txt, sitemap.xml and llms.txt are live; og:image works; /contact-us redirects.
- ≥ 20 indexable pages, each with a unique title and description, a canonical, schema and ≥ 3 internal inbound links.
- The NAP is identical across the site, schema, GBP, LinkedIn and ≥ 8 directories.
- Homepage first load is under 5 MB.
- [EST] Within 60–90 days: illusiaagency.com is #1 for its brand name, indexed for Howell/Monmouth queries, and showing first non-brand GSC impressions for event/NYC queries. This is an estimate, not a promise.


---

## 9. Implementation log — P0 (branch `seo/p0-quick-wins`, 2026-12-03)

All 17 Section 3 tasks shipped. Branched from `origin/main` (42 commits ahead of the
local `main` at the time), so it merges cleanly onto Frank's latest.

**Deviations from the brief, and why**
- **Facts live in `lib/site.ts`, schema in `lib/schema.tsx`.** The footer, metadata,
  JSON-LD, robots and sitemap all read from `SITE`, so the visible NAP and the schema
  cannot drift apart.
- **Links point at anchors that exist.** `/contact`, `/about` and `/work` are not built
  yet, so the nav, footer, redirects and llms.txt use `/#contact`, `/#about`, `/#work`.
  Repoint them as Section 4 ships.
- **`#contact` moved onto the contact form** (it previously resolved to the footer, i.e.
  past the thing it promised). The nav's two "Work With Us" CTAs now go there instead of
  `mailto:` — `app/api/contact` delivers to the same inbox, and the links are crawlable.
- **"View All Projects →" points at `/our-deck`,** not `/work`. It pointed at `#contact`.
  Until `/work` exists the deck is the real "all projects" page, and this also gives
  `/our-deck` the inbound link SEO-016 asks for.
- **`og:image` uses the Hamilton/NYC still, not a premiere still.** The share card appears
  on every page; a red-carpet frame centres identifiable talent whose likeness Illusia does
  not control. Rebuild with `node scripts/build-og-image.mjs`.
- **Sitemap `lastModified` dates are literals, not file mtimes.** Vercel builds from a
  fresh clone, so every mtime is the checkout time and an mtime-based sitemap would claim
  the whole site changed on every deploy. Bump the dates in `app/sitemap.ts` by hand.
- **`/illusia-capabilities` gained a `noindex`.** It is a per-recipient deck and was the
  only one without one.

**Found during the work, not in the audit**
- **`/images/blade-frames/`: a 358-frame scroll sequence, ~18MB,** every frame fetched in
  parallel on mount. This was by far the heaviest thing on the homepage — the audit missed
  it because `LogoParallax.tsx` builds the paths in a template string. Now: frame 0
  immediately, the rest in batches of 8, gated on *both* `window.load` and an
  IntersectionObserver, and re-encoded to WebP (17.9MB → 12.2MB, visually identical on
  canvas). See `scripts/optimize-frames.mjs`.
- **`autoPlay` silently overrode `preload="none"`** on the sizzle reel, so Chrome fetched
  2.3MB at scroll 0 while the section was two screens away. Playback is now driven purely
  by the IntersectionObserver that was already there.
- **Work and AI reels had no `preload` at all** (13 clips defaulting to a metadata fetch
  each). All four `<video>` sites are now `preload="none"` with a poster.

**Measured after (local `next start`, desktop)**
- Critical path before any scroll: **~891KB**, no video. LCP ~1.25s.
- Homepage images: **49.3MB → 1.2MB** (97% smaller); largest is now 296KB.
- Image preloads in the HTML: **50 → 5**, ~204KB in total.
- Originals for every re-encoded asset are in `.image-originals/` (gitignored).

**Not done / needs Parker**
- D1 applied: the homepage now says **850M+**, up from 800M+. Revert in `lib/site.ts` if
  that figure is not the one to publish.
- The frame sequence is still ~12MB. Halving it to 179 frames would roughly halve that
  again, but it changes how the hero animation reads — a visual call, not an SEO one.
- `/team` uses the older headshots (`jack.jpg`, `kiley.jpg`, `sofia.jpg`, `lecky.jpg`)
  while the homepage carousel uses the `-v2` versions. Left alone; confirm which is current.
- Mobile was verified at 386px in an iframe, not on a real device.
- Everything in Section 7 (GBP, Search Console, directories, reviews) is still off-site work.
