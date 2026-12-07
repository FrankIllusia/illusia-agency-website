import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import Nav from './components/Nav';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import { SmoothScroll } from './components/fx';
import { JsonLd, organizationGraph, siteNavigationGraph } from '@/lib/schema';
import { metadataFor } from '@/lib/seo';
import { SITE } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  // Without this, OG/Twitter image URLs resolve against localhost and every
  // shared link previews broken once deployed. It also makes each route's
  // relative canonical resolve to an absolute URL.
  metadataBase: new URL(SITE.url),
  // Title, description, canonical, OG and Twitter all come from lib/seo.ts so
  // the sitemap, breadcrumbs and <head> can never disagree.
  ...metadataFor('/'),
  // SEO-030. Both the Search Console and Bing Webmaster properties are
  // verified by these tags, so removing one un-verifies that property and
  // the sitemap stops being read. Neither is a secret — they are public in
  // the page source by design.
  verification: {
    google: 'vR0B5DMiDn03v6v5Lr6P_6fOTESFcRNSnORtgh08cZU',
    other: { 'msvalidate.01': '5AC3660CE6A1DFD9E6438C3A442BC273' },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {/* Renders nothing — drives window scroll through Lenis and keeps
            ScrollTrigger in sync. Must stay outside anything it animates. */}
        <SmoothScroll />
        <LoadingScreen />
        <Nav />
        <main>{children}</main>
        <Footer />
        <JsonLd data={organizationGraph()} />
        <JsonLd data={siteNavigationGraph()} />
        {/* SEO-030. Vercel Analytics + Speed Insights need no measurement ID,
            which is why they are the live measurement here: there is no GA4
            property (Parker, 2026-12-07) and a placeholder G- id in committed
            code would silently report to nothing. Speed Insights is the CWV
            feed the audit had no baseline for. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
