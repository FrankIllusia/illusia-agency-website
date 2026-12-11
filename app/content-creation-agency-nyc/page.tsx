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
  Section,
  Steps,
  Table,
} from '../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { NYC_AREA_SERVED, pageGraph, type Faq } from '@/lib/schema';
import { SITE } from '@/lib/site';

const PATH = '/content-creation-agency-nyc';
export const metadata: Metadata = metadataFor(PATH);

/* Deliberately not a second NYC doorway page. /nyc-video-production is the hub
   — events, activations, premieres, "who is Illusia in NYC". This page answers
   a different buyer question: "I need a steady supply of Reels, TikToks and
   photo for my NYC brand — who makes it, how does it work, what do I get?"
   Everything here is the monthly pipeline; the event work stays on the hub.

   No price. Parker's call, 2026-12-09: Illusia's floor sits at or above the
   top of the published NYC market range, so a "starting at" figure would
   filter out inbound before the scope conversation that justifies it. */

const FAQS: Faq[] = [
  {
    q: 'How much content do we get each month?',
    a: 'It depends on the scope. As a planning range, a half-day shoot typically yields about 7–12 short videos and 20–35 photos; a full day about 12–20 videos and 40–60 photos. Output is scoped per brand and agreed before the first shoot.',
  },
  {
    q: 'Can you post for us?',
    a: 'Yes. Illusia can handle posting and community management as part of a monthly program, or deliver finished assets for your team to post.',
  },
  {
    q: 'How long is the contract?',
    a: 'The minimum term is usually 3 months, so the content engine has time to settle. Ask for the current terms when you get a proposal.',
  },
  {
    q: 'Do you have an office in New York City?',
    a: 'No. Illusia is based in Howell, New Jersey, about an hour from Manhattan, and its crews are regularly on site in New York City. We do not list an NYC street address.',
  },
];

const WORKS_WITH =
  'Hospitality, restaurants, retail, fitness and consumer brands, plus brand and agency teams that need a steady pipeline';

export default function ContentCreationNycPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro={`Illusia Agency is a content creation agency for New York City brands that need a steady supply of Reels, TikToks and photo. Its ${SITE.stats.team}-person in-house team, based in Howell, New Jersey and regularly on site in New York City, plans, shoots and edits the content, with posting and reporting available.`}
        graph={pageGraph({
          path: PATH,
          service: {
            name: 'Content creation for New York City brands',
            serviceType: 'Content creation',
            description:
              'Monthly content creation for brands in New York City: strategy, on-location shoots, Reels, TikToks and photo, edited by one in-house team, with optional posting, community management and reporting.',
          },
          faqs: FAQS,
          areaServed: [...NYC_AREA_SERVED, { '@type': 'State', name: 'New Jersey' }],
        })}
      />

      <Section>
        <KeyFacts worksWith={WORKS_WITH} extra={[['Minimum term', 'Usually 3 months']]} />
      </Section>

      <Section heading="What does a content creation agency do?">
        <P>
          A content creation agency plans, shoots and edits the photos and videos a brand publishes
          on social, web and paid channels. Illusia handles strategy, shoot days, editing into
          Reels, TikToks and Shorts, optional posting and community management, and reporting on
          what the content did, with one in-house team accountable for the whole chain.
        </P>
        <P>
          That last part is the difference worth checking when you compare agencies. A brief that
          passes from a strategist to a freelance shooter to an outside editor loses something at
          every handoff, and the brand is the one who finds out in the edit.
        </P>
      </Section>

      <Section heading="What is included in a monthly content program for an NYC brand?">
        <List
          items={[
            'Content pillars agreed up front, so every shoot day has a plan.',
            'Shoot days on location in New York City or at the Howell, NJ studio.',
            'Editing into Reels, TikToks and Shorts, plus stills.',
            'Optional posting and community management.',
            'Reporting on what the content did.',
          ]}
        />
        <P>
          As a planning range, a half-day shoot typically yields about 7–12 short videos and 20–35
          photos; a full day about 12–20 videos and 40–60 photos. The minimum term is usually three
          months, so the pipeline has time to settle before anyone judges it.
        </P>
      </Section>

      <Section heading="How does a content day in New York City work?">
        <P>
          Content pillars are agreed before a date is set. On the day, the crew shoots on location
          in the brand&apos;s own space, at a venue or at an event, with photo and video captured
          together rather than on separate days. Editing happens in-house, and priority deliverables
          land within 24 hours.
        </P>
        <Steps
          items={[
            'Pillars and shot plan agreed, with the hooks written per asset.',
            'Crew travels in and shoots on location, photo and video in sync.',
            'Selects and priority cuts edited in-house, inside 24 hours.',
            'Review and approval on the agreed cadence.',
            'Posting and reporting, where those are in scope.',
          ]}
        />
        <P>
          Permits, building access and venue rules are handled with the brand or the agency
          producing the event.
        </P>
      </Section>

      <Section heading="Where do you shoot in New York City?">
        <P>
          Illusia shoots on location across New York City, in the brand&apos;s own space, at venues
          and at events, and can also host shoots at its 3,100 sq ft Howell, NJ studio, about an
          hour from Manhattan. The studio is available to rent. Illusia does not list an NYC street
          address.
        </P>
        <P>
          More on how the city work runs is on the{' '}
          <A href="/nyc-video-production">New York City social-first content and video page</A>, and
          the studio itself is covered under{' '}
          <A href="/new-jersey-video-production">New Jersey video production</A>.
        </P>
      </Section>

      <Section heading="Is content creation the same as social media management?">
        <P>
          No. Social-first content is how the content is made. Social media management is posting,
          engagement and reporting. Illusia does both, and a monthly program can include posting and
          community management or just deliver finished assets for your team to post.
        </P>
        <P>
          If the distinction is new, the{' '}
          <A href="/social-first-content">guide to social-first content</A> sets out what changes
          when content is planned for the feed first.
        </P>
      </Section>

      <Section heading="Who is this for?">
        <P>
          Hospitality, restaurants, retail, fitness and consumer brands, plus brand and agency teams
          that need a steady pipeline rather than a one-off shoot. The common thread is a brand that
          has to publish every week and has run out of ways to do it with the people it already
          has.
        </P>
        <P>
          Agencies are a separate case: Illusia works as a{' '}
          <A href="/services/white-label-agency-production">white-label production partner</A>, with
          crews and editors under the agency&apos;s own name and creative direction.
        </P>
      </Section>

      <Section heading="How is Illusia different from a New York social media agency?">
        <List
          items={[
            'In-house shooters and editors, so a brief never hands off to a separate post house.',
            'Crews on site at live events, with same-day vertical cuts while the event is still running.',
            'Production-first — premieres, activations and brand films — rather than posting-first.',
          ]}
        />
        <P>
          If you only need community management and paid social with no new content, a social media
          management agency may be a better fit.
        </P>
      </Section>

      <Section heading="What does Illusia's NYC content work look like?">
        <P>
          Four public examples, all in New York City. None of these carry published view counts or
          budgets, so none are quoted here.
        </P>
      </Section>

      <NycProof heading="Public New York City work" />

      <Section heading="How does pricing work?">
        <P>
          Monthly programs are quoted from scope: the cadence, the number of shoot days, the
          deliverables per month, whether posting and community management are included, and the
          turnaround you need. Illusia does not publish a rate card, and the minimum term is
          usually three months.
        </P>
        <Table
          caption="What changes the number"
          head={['Input', 'Why it moves the price']}
          rows={[
            ['Shoot days per month', 'Crew, travel and edit volume all scale with it.'],
            ['Deliverables per shoot', 'More cutdowns and stills means more edit hours, not more shoot hours.'],
            ['Posting and community management', 'An ongoing weekly commitment rather than a per-shoot one.'],
            ['Turnaround', 'Same-day cuts need an editor on site, which changes the crew.'],
          ]}
        />
        <P>
          If you want a comparison framework before you talk to anyone, the{' '}
          <A href="/guides/how-to-choose-a-content-agency-nyc">
            guide to choosing a content agency in NYC
          </A>{' '}
          covers the pricing models and what to ask about each.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="NYC content creation FAQ" />

      <Cta>
        Want a steady content pipeline in New York?{' '}
        <A href="/contact">Tell us your platforms, cadence and approval process</A> and we will
        scope a monthly program. For one-off events, see{' '}
        <A href="/services/event-video-production">event and brand activation video</A>.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
