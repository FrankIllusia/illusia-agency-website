import type { NextConfig } from "next";

/* Every deck on the site. Keep each entry on one line in this exact shape:
   the OS deck library (illusiaos.com/decks) reads this list from the raw file. */
export const DECK_REWRITES = [
  { source: "/our-deck", destination: "/our-deck/index.html" },
  { source: "/experiential-examples", destination: "/experiential-examples/index.html" },
  { source: "/bms-examples", destination: "/bms-examples/index.html" },
  { source: "/salesforce-deck", destination: "/salesforce-deck/index.html" },
  { source: "/sjv", destination: "/sjv/index.html" },
  { source: "/mediaradar-pricing-deck", destination: "/mediaradar-pricing-deck/index.html" },
  { source: "/oakhill-deck", destination: "/oakhill-deck/index.html" },
  { source: "/devon-deck", destination: "/devon-deck/index.html" },
  { source: "/oakhill-campaign-deck", destination: "/oakhill-campaign-deck/index.html" },
  { source: "/illusia-capabilities", destination: "/illusia-capabilities/index.html" },
  { source: "/anne-klein-ss27", destination: "/anne-klein-ss27/index.html" },
  { source: "/selected-work", destination: "/selected-work/index.html" },
  { source: "/gpj-deck", destination: "/gpj-deck/index.html" },
];

/* Decks that are meant to be found on Google. Every other deck is noindexed. */
export const PUBLIC_DECKS = ["/our-deck"];

const nextConfig: NextConfig = {
  // One URL form: /work, never /work/. Canonicals, sitemap and og:url agree.
  trailingSlash: false,
  allowedDevOrigins: ["*.ngrok-free.dev", "*.ngrok-free.app", "*.ngrok.io"],
  /* Permanent redirects for URLs that already exist out in the world.
     /contact-us is the link on the public Google place record; the rest are
     old-site paths that may still carry links, plus /talent, which search
     engines indexed before the page became /team. Every target is a real
     page — a redirect to a /#fragment resolves to the homepage as far as
     Google is concerned and passes nothing on. */
  async redirects() {
    return [
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/about-us",   destination: "/about",   permanent: true },
      { source: "/talent",     destination: "/team",    permanent: true },
      { source: "/portfolio",  destination: "/work",    permanent: true },
      { source: "/case-studies", destination: "/work",  permanent: true },
      { source: "/our-work",   destination: "/work",    permanent: true },
      { source: "/service",    destination: "/services", permanent: true },
      // The short STAYME7O slug, in case it is ever linked (brief 2b).
      {
        source: "/work/stayme7o",
        destination: "/work/carmelo-anthony-stayme7o-brooklyn",
        permanent: true,
      },
    ];
  },
  // The decks are self-contained static pages under public/. Next does not
  // serve a directory index, so each one is mapped to its file.
  async rewrites() {
    return DECK_REWRITES;
  },
  // Decks never show up on Google (Frank, 2026-12-03): every deck page AND the
  // files in its folder (films, stills) answer with X-Robots-Tag: noindex.
  // Automatic for any deck added to DECK_REWRITES. /our-deck is the public
  // agency deck (in the sitemap) and stays indexable.
  async headers() {
    return DECK_REWRITES.map(r => r.source)
      .filter(src => !PUBLIC_DECKS.includes(src))
      .flatMap(src => [src, `${src}/:path*`].map(source => ({
        source, headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      })));
  },
};

export default nextConfig;
