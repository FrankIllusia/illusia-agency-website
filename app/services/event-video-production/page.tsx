import type { Metadata } from 'next';
import PageHeader from '../../components/PageHeader';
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
} from '../../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph, type Faq } from '@/lib/schema';

const PATH = '/services/event-video-production';
export const metadata: Metadata = metadataFor(PATH);

/* One array feeds the visible Q&A and the FAQPage JSON-LD. The first two are
   also promoted to question-style <h2>s above — the shape answer engines quote
   most readily — so they appear once as a heading and once in the list. */
const FAQS: Faq[] = [
  {
    q: 'How fast can you deliver event content?',
    a: 'Priority deliverables land within 24 hours. With on-site editors, we can post vertical social cuts the same day, while the event is still running.',
  },
  {
    q: 'Do you cover events in New York City?',
    a: 'Yes. Illusia is based in Howell, New Jersey, and regularly films activations, premieres and launches in Manhattan, Brooklyn and across NYC, as well as nationwide.',
  },
  {
    q: 'What do you need from us to quote an event?',
    a: 'The date, times and location (call to wrap, including load-in), the run of show, the deliverables you need, when the first asset has to post, and how the content will be used.',
  },
  {
    q: "Can you work under our agency's name?",
    a: 'Yes. We often work as a white-label production partner for experiential agencies, under their creative direction and their branding.',
  },
  {
    q: 'Do you shoot photo and video at the same time?',
    a: 'Yes. The photo and video crews work in sync, so one day can produce a recap film, social cutdowns, a photo gallery, interviews and PR string-outs.',
  },
  {
    q: 'Do you film corporate events, sales kickoffs and town halls?',
    a: 'Yes. Illusia films corporate and internal events such as sales kickoffs, town halls, conferences and summits across New Jersey, New York City and nationwide. Deliverables include a recap film, same-day internal-comms cuts when editors are on site, and speaker edits and long-form deliverables.',
  },
];

export default function EventVideoProductionPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia films events, brand activations, premieres and launches across New Jersey, New York City and nationwide. On-site editors deliver vertical social cuts the same day, and the finished recap film lands within 24 hours. The in-house team has covered work including The Odyssey official movie premiere and Joby Aviation Project Nexus."
        graph={pageGraph({
          path: PATH,
          service: {
            name: 'Event and brand activation video production',
            serviceType: 'Event video production',
            description:
              'Multi-camera event and brand activation coverage with on-site editors: recap films, same-day vertical social cuts, photo galleries, interviews and PR string-outs.',
          },
          faqs: FAQS,
        })}
      />

      <Section>
        <KeyFacts />
      </Section>

      <Section heading="What we produce">
        <List
          items={[
            'A hero recap film — the anchor cut.',
            'Rapid social reels and vertical cutdowns.',
            'A full photo gallery and selects.',
            'Interviews and soundbites captured on site.',
            'Behind-the-scenes content of the build and the team.',
            'Broadcast-ready PR string-outs.',
            'Paid and web assets sized per channel.',
            'An archive kept for future campaign cuts.',
          ]}
        />
      </Section>

      <Section heading="Built for live environments">
        <P>
          Red carpets and movie premieres, pop-ups and immersive activations, product launches,
          festivals, tours, conferences and summits, sponsor and hospitality environments.
        </P>
        <P>
          Crews scale from one or two shooters at an activation to multi-camera main-stage
          coverage, with photo and video working in sync.
        </P>
      </Section>

      {/* Corporate and internal events (SEO-044). No client names or metrics:
          none of this work is public yet. */}
      <Section heading="Corporate events, sales kickoffs and town halls">
        <P>
          Yes. Illusia films corporate and internal events such as sales kickoffs, town halls,
          conferences and summits across New Jersey, New York City and nationwide. Crews scale from
          one or two shooters to multi-camera main-stage coverage, and the deliverables can be cut
          for internal comms as well as social, press or paid.
        </P>
        <List
          items={[
            'Recap film of the day or the full program.',
            'Same-day internal-comms cuts when editors are on site.',
            'Speaker edits and long-form deliverables.',
            'Crowd, atmosphere and sponsor integrations.',
            'Raw media organization and handoff.',
          ]}
        />
        <P>
          Tell us how the content will be used (organic, paid, press or internal) when you brief
          us, and we scope the edit plan around it.
        </P>
      </Section>

      <Section heading="How it works">
        <List
          items={[
            'Send us five things: the date, times and location (call to wrap, load-in included); the run of show; the deliverables you need; when the first asset has to post; and how the content will be used — organic, paid, press or internal.',
            'We scope the crew, the shot list and the edit plan.',
            'We capture, with editors on site when the schedule calls for it.',
            'Priority deliverables land inside 24 hours, followed by consolidated revisions, finals and the raw-media handoff.',
          ]}
        />
        <P>Typical lead time is 2–3 weeks, or faster when the date requires it.</P>
      </Section>

      {/* First two FAQs promoted to question-style H2s */}
      <QuestionSection faq={FAQS[0]} />
      <QuestionSection faq={FAQS[1]} />

      <Section heading="Brand-direct or white-label">
        <P>
          We work directly with brand teams, or as an experiential agency&apos;s production partner
          under its name. If you need crews and producers that stay invisible, read how{' '}
          <A href="/services/white-label-agency-production">white-label production for agencies</A>{' '}
          works.
        </P>
      </Section>

      <Section heading="Selected work">
        <List
          items={[
            <>
              <A href="/work/the-odyssey-premiere">The Odyssey official movie premiere</A>.
            </>,
            <>
              <A href="/work/ready-or-not-2-premiere-bts">Ready or Not 2 premiere BTS</A> for
              Searchlight Pictures, produced for Experiential Supply Co.
            </>,
            <>
              <A href="/work/joby-project-nexus">Joby Aviation Project Nexus</A>.
            </>,
            <>
              <A href="/work/the-mummy-clipping-campaign">The Mummy truck</A> at Coachella and Las
              Vegas.
            </>,
          ]}
        />
        <P>
          See the <A href="/work">full premiere and activation work</A>, or the{' '}
          <A href="/our-deck">capabilities and credentials deck</A> for the case studies in detail.
        </P>
      </Section>

      <Section heading="Where we work">
        <P>
          Based in Howell, NJ; regularly on site in Manhattan, Brooklyn and across New Jersey; we
          travel nationwide. Read more about{' '}
          <A href="/new-jersey-video-production">video production in New Jersey</A> or{' '}
          <A href="/nyc-video-production">event video production in NYC</A>.
        </P>

        <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#fff', margin: '28px 0 10px', lineHeight: 1.4 }}>
          Premieres and activations in Los Angeles
        </h3>
        <P>
          Illusia travels to Los Angeles for red carpet premieres, multi-day brand activations and
          built screening environments, with an editor on the trip so sizzles are cut and delivered
          inside 24 hours. See{' '}
          <A href="/los-angeles-video-production">video production in Los Angeles</A>, or how a
          travelling crew is scoped on{' '}
          <A href="/national-video-production">national video production</A>.
        </P>

        <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#fff', margin: '28px 0 10px', lineHeight: 1.4 }}>
          Event video in New Jersey
        </h3>
        <P>
          Illusia is based at 2212 US Highway 9 in Howell, New Jersey, and films events across
          Monmouth County, the Jersey Shore and statewide. Crews cover launches, premieres,
          conferences and brand activations with multi-camera capture, on-site editors and priority
          deliverables within 24 hours. See{' '}
          <A href="/new-jersey-video-production">video production in New Jersey</A>.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="Event video production FAQ" />

      <Cta>
        Planning an event, premiere or activation?{' '}
        <A href="/contact">Tell us the date, location and deliverables</A> and we will scope the
        crew and the edit plan. You can also browse{' '}
        <A href="/services/social-media-content">monthly social content programs</A>.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
