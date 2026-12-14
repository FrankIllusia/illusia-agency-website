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
  Steps,
  Table,
} from '../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph, type Faq } from '@/lib/schema';

const PATH = '/national-video-production';
export const metadata: Metadata = metadataFor(PATH);

/* The travel page. This is the one category where being based in New Jersey
   is the product rather than a handicap: a brand running a multi-city tour
   does not want a different freelance crew in every market. It targets
   "fly out a video crew", "travel video production team" and "national video
   production company" — terms no single-city agency can honestly own.

   Everything here is drawn from real jobs (LA, Texas, Coachella, Las Vegas,
   NYC). No budgets: the figures in the pitch decks are client pricing. */

const FAQS: Faq[] = [
  {
    q: 'Do you travel for shoots?',
    a: 'Yes. Illusia is based in Howell, New Jersey and travels nationwide. Recent out-of-market work includes red carpet premieres and a multi-day activation in Los Angeles, a nine-day embed with Joby Aviation in Texas, and the Mummy truck campaign at Coachella and in Las Vegas.',
  },
  {
    q: 'Is it cheaper to hire a local crew in each city?',
    a: 'On the day rate, sometimes. Across a campaign, usually not. A different crew in every market means re-briefing every time, inconsistent footage that has to be graded into line, and a separate editor who has not seen the other cities. One travelling team removes all three.',
  },
  {
    q: 'How is travel quoted?',
    a: 'Separately from the production scope, so you can see what the shoot costs and what moving the crew costs. Send the dates and the cities and we will break both out before you commit to anything.',
  },
  {
    q: 'How fast can you deliver while travelling?',
    a: 'An editor travels with the crew, so the footage never leaves the team. On a three-day Los Angeles activation each day was cut and delivered inside 24 hours, and on a built screening in LA every frame was back with the studio within eight hours of wrap.',
  },
  {
    q: 'Can you cover a multi-city tour?',
    a: 'Yes. The same crew, gear and edit standard travel between markets, so a tour looks like one campaign rather than a set of unrelated shoots. Tell us the routing and the deliverables per stop and we will scope the whole run.',
  },
];

export default function NationalVideoProductionPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia Agency flies a full video crew to your city instead of leaving you to hire a different freelance team in every market. Based in Howell, New Jersey, the team travels with its own gear and its own editors, which is how a shoot day in Los Angeles or Texas still delivers a finished cut inside 24 hours."
        graph={pageGraph({
          path: PATH,
          service: {
            name: 'National and travel video production',
            serviceType: ['Video production service', 'Travel video production'],
            description:
              'A full video crew that travels from New Jersey to any US city for premieres, activations, tours and content days, with editors on the trip so cuts are delivered inside 24 hours on the road.',
            offers: [
              ['Red carpet and premiere coverage', '/services/event-video-production'],
              ['Event and brand activation video', '/services/event-video-production'],
              ['Video production in Los Angeles', '/los-angeles-video-production'],
              ['White-label agency production', '/services/white-label-agency-production'],
            ],
          },
          faqs: FAQS,
          areaServed: [
            { '@type': 'Country', name: 'United States' },
            { '@type': 'City', name: 'Los Angeles' },
            { '@type': 'City', name: 'New York City' },
            { '@type': 'State', name: 'New Jersey' },
          ],
        })}
      />

      <Section>
        <KeyFacts
          worksWith="Brands and agencies running premieres, activations and tours outside their home market"
          extra={[
            ['Travels', 'Nationwide from Howell, New Jersey — crew, gear and editors together'],
            ['Travel costs', 'Quoted separately from production scope, never buried in it'],
          ]}
        />
      </Section>

      <Section heading="What does a travelling video crew actually include?">
        <P>
          A crew that arrives as a unit: videographers who have worked together before, their own
          camera and lighting package rather than a local hire, and an editor on the trip. That last
          one is what people underestimate — it is the difference between a cut that posts the same
          night and footage that ships home on a drive and comes back a week later.
        </P>
        <List
          items={[
            'Videographers and, where the job needs it, an on-site DIT and backup workflow.',
            'Gear that travels with the team, so nothing depends on a local rental house.',
            'An editor on the trip, cutting between shoot days.',
            'Photo captured alongside video, rather than as a second booking.',
            'Organized raw media handed over at the end, not months later.',
          ]}
        />
      </Section>

      <Section heading="Where Illusia has travelled">
        <Table
          caption="Recent out-of-market work"
          head={['Market', 'Project', 'What it needed']}
          rows={[
            [
              'Los Angeles',
              <A key="la" href="/los-angeles-video-production">Premieres, activations and a built screening</A>,
              'Single-night carpets, three-day activations and a 14-camera screening rig',
            ],
            [
              'Texas',
              <A key="tx" href="/work/joby-project-nexus">Joby Aviation, Project Nexus</A>,
              'A nine-day embed with nightly selects, recaps and media-ready string-outs',
            ],
            [
              'Coachella & Las Vegas',
              <A key="mm" href="/work/the-mummy-clipping-campaign">The Mummy truck campaign</A>,
              'Capture on the move, cut into a library built for distribution',
            ],
            [
              'New York City',
              <A key="ny" href="/nyc-video-production">Premieres, launches and monthly content</A>,
              'Same-day vertical cuts while the event is still running',
            ],
          ]}
        />
      </Section>

      {/* The objection and the cost question, promoted to H2s. */}
      <QuestionSection faq={FAQS[1]} />
      <QuestionSection faq={FAQS[2]} />

      <Section heading="How a travel shoot is scoped">
        <Steps
          items={[
            'You send the dates, the cities and the deliverables you need per stop.',
            'We scope the crew and the edit plan, and quote travel as its own line.',
            'The crew lands with time to scout and test, rather than straight off a plane onto a call time.',
            'We shoot, with an editor on the trip cutting between days.',
            'Priority deliverables land inside 24 hours; organized raw media follows.',
          ]}
        />
        <P>
          For a single market, the city pages have the detail:{' '}
          <A href="/los-angeles-video-production">Los Angeles</A>,{' '}
          <A href="/nyc-video-production">New York City</A> and{' '}
          <A href="/new-jersey-video-production">New Jersey</A>.
        </P>
      </Section>

      <Section heading="For agencies producing out of market">
        <P>
          Agencies use Illusia as a{' '}
          <A href="/services/white-label-agency-production">white-label production partner</A> when
          a client activates somewhere the agency has no crew. The deliverables carry the
          agency&apos;s branding, and the travelling team works under its creative direction.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="Travel and national production FAQ" />

      <Cta>
        Shooting outside your home market?{' '}
        <A href="/contact">Send the cities, the dates and what you need delivered per stop</A> and
        we will scope the crew with travel broken out separately.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
