import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Nav from './components/Nav';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import { SmoothScroll } from './components/fx';
import { JsonLd, organizationGraph } from '@/lib/schema';
import { SITE } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  // Without this, OG/Twitter image URLs resolve against localhost and every
  // shared link previews broken once deployed. It also makes the relative
  // `alternates.canonical` on each route resolve to an absolute URL.
  metadataBase: new URL(SITE.url),
  // Title and description lead with the service and the place. The old pair
  // ("Creative Production" / "We build empires") carried neither, so nothing
  // told Google or an answer engine what Illusia does or where.
  title: 'Illusia Agency | Social-First Video & Content Production, NJ & NYC',
  description:
    'Illusia is a social-first content production agency in Howell, NJ serving New Jersey, New York City and nationwide: event and activation video, short-form social content, brand films, UGC and podcasts.',
  // Next normalises this to the apex with no trailing slash, matching the
  // URL it actually serves. Any route added from here on must set its own
  // `alternates.canonical`, or it silently inherits the homepage's.
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Illusia Agency — Social-First Brand Content, NJ & NYC',
    description:
      'Event and activation video, short-form social content and brand films from an 18-person in-house team in Howell, NJ, with priority edits inside 24 hours.',
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Illusia Agency — social-first content production, NJ & NYC' }],
    locale: 'en_US',
    type: 'website',
  },
  // SEO-030. Both the Search Console and Bing Webmaster properties are
  // verified by these tags, so removing one un-verifies that property and
  // the sitemap stops being read. Neither is a secret — they are public in
  // the page source by design.
  verification: {
    google: 'vR0B5DMiDn03v6v5Lr6P_6fOTESFcRNSnORtgh08cZU',
    other: { 'msvalidate.01': '5AC3660CE6A1DFD9E6438C3A442BC273' },
  },
  twitter: {
    card: 'summary_large_image',
    site: '@illusiaagency',
    title: 'Illusia Agency — Social-First Brand Content, NJ & NYC',
    description:
      'Event and activation video, short-form social content and brand films from an 18-person in-house team in Howell, NJ, with priority edits inside 24 hours.',
    images: ['/og-image.jpg'],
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
      </body>
    </html>
  );
}
