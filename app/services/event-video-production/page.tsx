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
            'The Odyssey official movie premiere.',
            'Ready or Not 2 premiere BTS for Searchlight Pictures, produced for Experiential Supply Co.',
            'Joby Aviation Project Nexus.',
            'The Mummy truck at Coachella and Las Vegas.',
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
