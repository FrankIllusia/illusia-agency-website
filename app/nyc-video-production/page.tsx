import type { Metadata } from 'next';
import PageHeader from '../components/PageHeader';
import {
  A,
  Cta,
  FaqList,
  KeyFacts,
  LastUpdated,
  List,
  NycProof,
  P,
  QuestionSection,
  Section,
} from '../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { NYC_AREA_SERVED, pageGraph, type Faq } from '@/lib/schema';

const PATH = '/nyc-video-production';
export const metadata: Metadata = metadataFor(PATH);

/* The NYC hub. It used to be framed only around activation video; it now also
   has to answer "social-first content agency NYC" and "content creation agency
   NYC", which is why the services and definition H2s sit near the top. The
   monthly-pipeline buyer gets their own page at /content-creation-agency-nyc —
   this one stays the hub: who Illusia is in NYC, and the event work.

   Nothing on this page claims five boroughs. Public NYC proof is Manhattan and
   Brooklyn, so the page says "across New York City" and names only those two
   (Parker, 2026-12-09). */

const FAQS: Faq[] = [
  {
    q: 'Are you based in NYC?',
    a: 'We are based in Howell, New Jersey, and we work on site across New York City. We do not list a New York City street address.',
  },
  {
    q: 'Can you do same-day edits in Manhattan?',
    a: 'Yes. On-site editors can post vertical social the same day, with priority deliverables inside 24 hours.',
  },
  {
    q: 'Do you travel beyond NYC?',
    a: 'Yes. We work across New Jersey, in New York City, and nationwide.',
  },
  {
    q: 'Who have you worked with in New York?',
    a: 'Public examples include the Tyson 2.0 citywide NYC launch and the Carmelo Anthony STAYME7O Brooklyn tour, plus premiere and activation work for brands and agencies already named on our Work page.',
  },
  {
    q: 'Do you make social-first content, or only event video?',
    a: 'Both. Illusia produces event and activation video and monthly social content programs, including Reels, TikToks and YouTube Shorts, all planned for how each platform is watched. Many NYC clients start with one event and move to a monthly program once they see the same-day cuts.',
  },
  {
    q: 'Can you handle a monthly content program in New York City?',
    a: 'Yes. A monthly program covers strategy, shoot days, editing into Reels, TikToks and Shorts, optional posting and reporting. Shoots happen on location in New York City or at our Howell, NJ studio. The minimum term is usually three months.',
  },
  {
    q: 'Do you have an office in New York City?',
    a: 'No. Illusia is based in Howell, New Jersey, about an hour from Manhattan, and its crews are regularly on site in New York City. We do not list an NYC street address.',
  },
];

export default function NycPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia Agency is a social-first content and video production agency serving New York City and New Jersey. Based in Howell, New Jersey and regularly on site in New York City, its in-house team shoots activations, premieres and monthly social content, with priority deliverables within 24 hours and same-day vertical cuts when editors are on site."
        graph={pageGraph({
          path: PATH,
          service: {
            name: 'Social-first content and video production in New York City',
            serviceType: 'Social-first content and video production',
            description:
              'Illusia Agency is a social-first content and video production agency serving New York City and New Jersey. Based in Howell, New Jersey and regularly on site in New York City, its in-house team shoots activations, premieres and monthly social content, with priority deliverables within 24 hours.',
            offers: [
              ['Event and activation video production', '/services/event-video-production'],
              ['Monthly social media content', '/services/social-media-content'],
              ['Content creation for NYC brands', '/content-creation-agency-nyc'],
              ['White-label agency production', '/services/white-label-agency-production'],
            ],
          },
          faqs: FAQS,
          // areaServed only — deliberately no New York postal address, because
          // there is no New York office to claim.
          areaServed: NYC_AREA_SERVED,
        })}
      />

      <Section>
        <KeyFacts
          worksWith="Brand teams and experiential / creative agencies working in New York City"
          extra={[
            [
              'Services in NYC',
              'Event and activation video, monthly social content programs, brand films, UGC-style content, white-label production',
            ],
          ]}
        />
      </Section>

      <Section heading="What NYC services does Illusia offer?">
        <P>
          Illusia produces event and activation video, monthly social content programs, brand films
          and UGC-style content in New York City, and works with agencies as a white-label
          production partner. Most NYC clients are brand teams and experiential agencies that need
          fast social cuts from live events or a steady monthly content pipeline.
        </P>
        <List
          items={[
            <>
              <A href="/services/event-video-production">Event and activation video</A> — premieres,
              launches, pop-ups and immersive builds, with on-site editors.
            </>,
            <>
              <A href="/services/social-media-content">Monthly social content</A> and{' '}
              <A href="/content-creation-agency-nyc">content creation for NYC brands</A> — a steady
              pipeline rather than a single shoot.
            </>,
            <>
              <A href="/services/white-label-agency-production">White-label production</A> — crews
              and producers under your agency&apos;s name and creative direction.
            </>,
          ]}
        />
      </Section>

      <Section heading="What is social-first content?">
        <P>
          Social-first content is video and photo planned, shot and edited for Instagram, TikTok and
          YouTube Shorts from the start: vertical frames, a hook in the first seconds and fast
          pacing. Read the full{' '}
          <A href="/social-first-content">guide to social-first content</A>.
        </P>
      </Section>

      <NycProof />

      <Section heading="Activation and premiere coverage">
        <P>
          Red carpets, launches, pop-ups and immersive builds. Crews scale from one or two shooters
          to multi-camera main-stage coverage, with photo and video in sync, so a single day
          produces a recap film, vertical cutdowns, a photo gallery, interviews and PR string-outs.
        </P>
        <P>
          The full scope is on the{' '}
          <A href="/services/event-video-production">event and brand activation video page</A>.
        </P>
      </Section>

      <Section heading="NYC content days">
        <P>
          For brands that need a steady pipeline rather than a single event, Illusia runs{' '}
          <A href="/services/social-media-content">monthly social content programs</A> — shooting
          on location across the city, then editing into Reels, TikToks and Shorts.
        </P>
        <P>
          For a steady monthly pipeline, see our{' '}
          <A href="/content-creation-agency-nyc">content creation program for NYC brands</A>.
        </P>
      </Section>

      {/* Two of the FAQs promoted to question-style H2s — the logistics ones a
          New York producer asks first. */}
      <QuestionSection faq={FAQS[0]} />
      <QuestionSection faq={FAQS[1]} />

      <Section heading="Logistics">
        <P>
          Crews travel in from Howell, New Jersey and are regularly on site in New York City. Call
          times are planned around load-in and the run of show; permits, building access and
          venue rules are handled with the brand or the agency producing the event.
        </P>
        <P>
          Agencies producing in the city can also use Illusia as a{' '}
          <A href="/services/white-label-agency-production">white-label production partner</A>, with
          deliverables under their own branding.
        </P>
      </Section>

      <Section heading="Beyond New York">
        <P>
          The same travelling crew covers premieres and activations in{' '}
          <A href="/los-angeles-video-production">Los Angeles</A> and nationwide. If a campaign
          runs in more than one market, see{' '}
          <A href="/national-video-production">national video production</A> for how one crew is
          scoped across cities.
        </P>
      </Section>

      <Section heading="Where we are based">
        <P>
          Illusia does not list a New York City street address. The studio and the team are in{' '}
          <A href="/new-jersey-video-production">Howell, New Jersey</A>, about an hour from
          Manhattan, and crews work on site across New York City.
        </P>
      </Section>

      <Section heading="What working with an NJ-based crew in NYC actually means">
        <P>
          The practical question for a New York brand is whether an out-of-city crew shows up
          ready. Howell is roughly an hour from Manhattan, which puts the team inside the same
          call-time window as most New York crews, and gear travels with them rather than being
          hired locally on the day.
        </P>
        <P>
          It also means the edit does not have to leave the building. The same in-house team that
          shoots the activation cuts it, so there is no handoff to a separate post house and no
          gap between the event ending and the first asset being ready. For a launch where the
          first post matters more than the final film, that is usually the deciding factor.
        </P>
        <P>
          What we do not do is claim a New York office. The studio is in New Jersey, the crews are
          on site in New York City, and the address on every listing says so.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="NYC content and video production FAQ" />

      <Cta>
        Filming in New York?{' '}
        <A href="/contact">Send the date, the location and the run of show</A> and we will scope
        the crew and the edit plan. For an ongoing program, see{' '}
        <A href="/content-creation-agency-nyc">content creation for NYC brands</A>.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
