import type { Metadata } from 'next';
import PageHeader from '../components/PageHeader';
import {
  A,
  Cta,
  FaqList,
  KeyFacts,
  LastUpdated,
  List,
  P,
  QuestionSection,
  Section,
} from '../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph, type Faq } from '@/lib/schema';
import { ADDRESS_LINE, SITE } from '@/lib/site';

const PATH = '/new-jersey-video-production';
export const metadata: Metadata = metadataFor(PATH);

/* The three head terms the NJ page did not answer as questions: "video
   production company New Jersey", "Jersey Shore" and "event videography New
   Jersey". Each renders as its own H2 with the answer in the first sentence,
   and the same objects are appended to the visible FAQ and the FAQPage
   JSON-LD, so all three copies are one string. */
const HEAD_TERMS: Faq[] = [
  {
    q: 'Who is a video production company in New Jersey for brands?',
    a: 'Illusia Agency is a video production company in New Jersey for brands and agencies. Headquartered at 2212 US Highway 9 in Howell, its in-house team films events, brand films and short-form social content across Monmouth County, the Jersey Shore and statewide, with priority edits within 24 hours. Public New Jersey work includes the Garmany Goodfellas campaign spot, Dana Ford Lincoln and Manasquan Bank.',
  },
  {
    q: 'Do you film at the Jersey Shore (Red Bank, Asbury Park, Long Branch)?',
    a: 'Yes. From our Howell studio in Monmouth County, we film across the Jersey Shore, including Red Bank, Asbury Park and Long Branch, as well as Ocean County. Because the team is in Monmouth County, a shoot at the Shore or in Red Bank is a short drive rather than a travel day.',
  },
  {
    q: 'Do you offer event videography in New Jersey?',
    a: 'Yes. Illusia provides event videography in New Jersey for launches, premieres, conferences and brand activations, with multi-camera coverage, photo and video in sync, and on-site editors when the schedule calls for it. Priority deliverables land within 24 hours, and vertical social cuts can post the same day.',
  },
];

const FAQS: Faq[] = [
  {
    q: 'Do you film outside Monmouth County?',
    a: 'Yes. We are based in Howell and work across New Jersey, in New York City, and nationwide.',
  },
  {
    q: 'Can we shoot in your studio?',
    a: 'Yes. The Howell studio is about 3,100 sq ft and includes a podcast set and a conference room. It is available for rental and for in-studio client shoots. Ask us about dates and setup for your project.',
  },
  {
    q: 'Do you work with local New Jersey businesses?',
    a: 'Yes. Social-first programs, brand films and event coverage are available to NJ brands and agencies, from a half-day content shoot to a multi-camera event.',
  },
  {
    q: 'Are you still in Freehold?',
    a: 'No. The studio is in Howell, New Jersey.',
  },
];

/* Promoted as its own H2 — the passage an answer engine quotes for
   "where is Illusia's studio". */
const LOCATION_ANSWER: Faq = {
  q: "Where is Illusia's New Jersey video production studio?",
  a: 'At 2212 US Highway 9, Howell, NJ 07731, in Monmouth County. The studio includes a podcast set and a conference room. From Howell, the team films across New Jersey and regularly works on site in New York City, with nationwide travel when a project needs it.',
};

const mapQuery = encodeURIComponent(`${SITE.name}, ${ADDRESS_LINE}`);

export default function NewJerseyPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro={`Illusia Agency is a video and social content production company headquartered at 2212 US Highway 9 in Howell, New Jersey. A ${SITE.stats.team}-person in-house team films events, brand films and short-form social content for brands and agencies across Monmouth County, the Jersey Shore and statewide, and travels to New York City and nationwide, with priority edits within 24 hours.`}
        graph={pageGraph({
          path: PATH,
          service: {
            name: 'New Jersey video production',
            serviceType: 'Video production service',
            description:
              'Video and social content production from a Howell, New Jersey studio: events, brand films and short-form social for brands across Monmouth County, the Jersey Shore and statewide.',
          },
          faqs: [LOCATION_ANSWER, ...FAQS, ...HEAD_TERMS],
          areaServed: [
            { '@type': 'State', name: 'New Jersey' },
            { '@type': 'AdministrativeArea', name: 'Monmouth County, NJ' },
            { '@type': 'City', name: 'Howell, NJ' },
          ],
        })}
      />

      <Section>
        <KeyFacts worksWith="New Jersey brands and agencies, from a half-day content shoot to a multi-camera event" />
      </Section>

      {/* The location answer as its own H2 */}
      <QuestionSection faq={LOCATION_ANSWER} />

      <Section heading="The Howell studio">
        <P>
          The studio at {ADDRESS_LINE} is about 3,100 sq ft, with a podcast set and a conference
          room. It is used for in-studio client shoots — product, interviews, podcasts and
          short-form content days — and is available for rental.
        </P>
        <P>
          More about <A href="/studio">the Howell studio</A>, including rental. For recurring
          content shot at the studio or on location, see{' '}
          <A href="/services/social-media-content">monthly social content programs</A>.
        </P>
        <div
          style={{
            marginTop: '8px',
            marginBottom: '8px',
            maxWidth: '760px',
            borderRadius: '10px',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <iframe
            title="Map showing Illusia Agency at 2212 US Highway 9, Howell, NJ 07731"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            width="100%"
            height="320"
            style={{ border: 0, display: 'block' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Section>

      <Section heading="Where in New Jersey we work">
        <List
          items={[
            'Monmouth County — Howell, Red Bank, Asbury Park, Freehold and Manasquan.',
            'Ocean County and the Jersey Shore.',
            'Central and North Jersey.',
            'Jersey City and Hoboken.',
            'Statewide, and on site in New York City.',
          ]}
        />
      </Section>

      {/* The three head-term questions, each as its own H2 (SEO-043). */}
      <QuestionSection faq={HEAD_TERMS[0]} />
      <QuestionSection faq={HEAD_TERMS[1]} />
      <Section heading={HEAD_TERMS[2].q}>
        <P>{HEAD_TERMS[2].a}</P>
        <P>
          The full scope is on the{' '}
          <A href="/services/event-video-production">event and brand activation video</A> page.
        </P>
      </Section>

      <Section heading="New Jersey work">
        <P>
          Public New Jersey work includes the Garmany Goodfellas campaign spot, Dana Ford Lincoln
          and Manasquan Bank. See <A href="/work">the full work</A> for premieres, activations and
          brand campaigns.
        </P>
      </Section>

      {/* First and fourth FAQs promoted, per the content plan */}
      <QuestionSection faq={FAQS[0]} />
      <QuestionSection faq={FAQS[3]} />

      <Section heading="What we produce in New Jersey">
        <P>
          <A href="/services/event-video-production">Event and brand activation video</A> for
          launches, premieres and conferences.{' '}
          <A href="/services/social-media-content">Monthly social content programs</A> for brands
          that need a steady pipeline. And{' '}
          <A href="/services/white-label-agency-production">white-label production</A> for agencies
          that need crews under their own name. The full list is on{' '}
          <A href="/services">our services page</A>.
        </P>
        <P>
          Working in the city as well? See{' '}
          <A href="/nyc-video-production">NYC video production</A>.
        </P>
      </Section>

      <Section heading="How a New Jersey shoot day runs">
        <P>
          Most New Jersey work starts from the Howell studio. For a content day, the crew loads in
          there or travels to the location — a restaurant, showroom, gym, office or site — and
          shoots to a plan agreed before the date, so the day produces a known set of assets rather
          than a card full of footage nobody has time to sort.
        </P>
        <P>
          For an event, the crew is on site from load-in. Timings come from the run of show, and
          when the schedule calls for it an editor works on site so the first vertical cuts can
          post while the event is still happening. Priority deliverables land within 24 hours,
          followed by consolidated revisions, the finals and the raw-media handoff.
        </P>
        <P>
          Because the team is in Monmouth County, a shoot at the Shore, in Red Bank or in Freehold
          is a short drive rather than a travel day — which is usually the difference between
          covering an event properly and covering the two hours either side of it.
        </P>
      </Section>

      <FaqList faqs={[...FAQS, ...HEAD_TERMS]} heading="New Jersey video production FAQ" />

      <Cta>
        Based in New Jersey and need a production team?{' '}
        <A href="/contact">Tell us the date, location and deliverables</A> — or ask about studio
        dates in Howell.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
