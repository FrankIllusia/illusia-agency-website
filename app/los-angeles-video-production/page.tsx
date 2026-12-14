import type { Metadata } from 'next';
import PageHeader from '../components/PageHeader';
import {
  A,
  Cta,
  FaqList,
  KeyFacts,
  LaProof,
  LastUpdated,
  List,
  P,
  QuestionSection,
  Section,
} from '../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { LA_AREA_SERVED, pageGraph, type Faq } from '@/lib/schema';

const PATH = '/los-angeles-video-production';
export const metadata: Metadata = metadataFor(PATH);

/* The LA hub. Deliberately not framed as "an LA video production company":
   Illusia has no LA address and will not outrank agencies that do on the head
   term. What it has is a specific, provable thing LA agencies don't sell — a
   crew that flies in as a unit for a premiere or a multi-day activation and
   turns work around overnight on the road. The page targets that, and the
   travel intent itself lives on /national-video-production.

   Every figure here is a scope or turnaround fact. The project budgets in the
   pitch decks are client pricing and appear nowhere. */

const FAQS: Faq[] = [
  {
    q: 'Do you have an office in Los Angeles?',
    a: 'No. Illusia is based in Howell, New Jersey, and its crew travels to Los Angeles for premieres, activations and content days. We do not list an LA street address.',
  },
  {
    q: 'Why fly a crew in instead of hiring an LA crew?',
    a: 'Because the team arrives as a unit that has worked together before, with its own gear and its own editors. There is no day spent getting strangers aligned on a brief, and the edit does not hand off to a separate post house, which is how work gets cut and delivered overnight on the road.',
  },
  {
    q: 'Can you cover a single-night LA premiere?',
    a: 'Yes. The Predator: Badlands red carpet for 20th Century Studios was exactly that: an out-of-market carpet on a single-night window, two videographers in and out without slowing the line, cut into a 1:00 premiere recap for social.',
  },
  {
    q: 'How fast do you deliver when you are shooting in LA?',
    a: 'On the Hoppers Shark Sedan activation each of the three LA shoot days was cut and delivered inside 24 hours, so the campaign had new work every day it ran. On the Ready or Not 2 screening at OBB Studios, every frame was back with the studio within eight hours of wrap.',
  },
  {
    q: 'Who covers travel costs?',
    a: 'Travel is quoted separately from the production scope, so you can see what the shoot costs and what getting the crew there costs. Send us the dates and the city and we will break both out.',
  },
];

export default function LosAngelesPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia Agency is a social-first content and video production agency based in Howell, New Jersey and regularly on site in Los Angeles. The crew flies out for red carpet premieres, brand activations and content days, bringing its own editors so sizzles are cut and delivered inside 24 hours while the campaign is still running."
        graph={pageGraph({
          path: PATH,
          service: {
            name: 'Video production in Los Angeles',
            serviceType: ['Video production service', 'Event video production'],
            description:
              'Premiere, activation and social-first video production in Los Angeles, delivered by a travel crew based in Howell, New Jersey, with sizzles cut and delivered inside 24 hours on the road.',
            offers: [
              ['Red carpet and premiere coverage', '/services/event-video-production'],
              ['Brand activation video production', '/services/event-video-production'],
              ['National and travel video production', '/national-video-production'],
              ['White-label agency production', '/services/white-label-agency-production'],
            ],
          },
          faqs: FAQS,
          areaServed: LA_AREA_SERVED,
        })}
      />

      <Section>
        <KeyFacts
          worksWith="Studios, experiential and PR agencies, and brand teams activating in Los Angeles"
          extra={[
            [
              'In Los Angeles',
              'Red carpet premieres, brand activations, screenings and content days — crew travels in from New Jersey',
            ],
            [
              'On the road',
              'Sizzles cut and delivered inside 24 hours; raw back to the client within 8 hours of wrap on screening work',
            ],
          ]}
        />
      </Section>

      <Section heading="What does Illusia shoot in Los Angeles?">
        <P>
          Red carpet premieres, brand activations, built screening environments and content days.
          Most LA work is for studios, experiential agencies and brand teams who need a crew that
          lands, shoots and delivers inside the window the campaign is running, rather than a
          vendor who hands footage over and disappears.
        </P>
        <List
          items={[
            <>
              <A href="/services/event-video-production">Red carpet and premiere coverage</A> —
              arrivals, step-and-repeat, talent moments and the marquee, cut for social.
            </>,
            <>
              Multi-day brand activations, with a separate cut delivered each day.
            </>,
            <>
              Built screening environments and experiential installations, multi-camera.
            </>,
            <>
              <A href="/services/white-label-agency-production">White-label production</A> for
              agencies producing in LA under their own name.
            </>,
          ]}
        />
      </Section>

      <LaProof />

      <Section heading="What is social-first content?">
        <P>
          Social-first content is video and photo planned, shot and edited for Instagram, TikTok and
          YouTube Shorts from the start: vertical frames, a hook in the first seconds and fast
          pacing. On an LA carpet or activation that is the difference between a recap that posts
          that night and a film that arrives a week late. Read the full{' '}
          <A href="/social-first-content">guide to social-first content</A>.
        </P>
      </Section>

      {/* The two questions an LA buyer asks first, promoted to H2s. */}
      <QuestionSection faq={FAQS[1]} />
      <QuestionSection faq={FAQS[3]} />

      <Section heading="How an out-of-market LA shoot runs">
        <P>
          Travel is planned around the call sheet rather than the other way round: the crew lands
          with time to scout, tests in the actual room where the schedule allows, and brings its own
          gear rather than hiring locally on the day. On the Ready or Not 2 screening that meant a
          full dry run and low-light testing the day before the shoot.
        </P>
        <P>
          Editing travels too. An editor on the trip is what makes a 24-hour sizzle possible — the
          footage never leaves the team, so there is no handoff, no shipping drives home and no gap
          between the event and the first asset.
        </P>
        <P>
          The same model applies anywhere, not only LA. See{' '}
          <A href="/national-video-production">national video production</A> for how a travel crew
          is scoped and what it costs to move one.
        </P>
      </Section>

      <Section heading="Where we are based">
        <P>
          Illusia does not list a Los Angeles street address. The studio and the team are in{' '}
          <A href="/studio">Howell, New Jersey</A>, the crew is regularly on site in Los Angeles,
          and the address on every listing says so. Read about{' '}
          <A href="/new-jersey-video-production">video production in New Jersey</A> and{' '}
          <A href="/nyc-video-production">New York City</A>.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="Los Angeles video production FAQ" />

      <Cta>
        Activating in Los Angeles?{' '}
        <A href="/contact">Send the dates, the venue and the deliverables</A> and we will come back
        with the crew, the edit plan and travel broken out separately.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
