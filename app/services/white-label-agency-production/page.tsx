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

const PATH = '/services/white-label-agency-production';
export const metadata: Metadata = metadataFor(PATH);

const FAQS: Faq[] = [
  {
    q: "Will Illusia's name appear on the work?",
    a: 'No. White-label deliverables go out under your agency’s branding. We work under your creative direction.',
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Yes. Confidentiality is standard for agency-partnered work.',
  },
  {
    q: 'Do you travel?',
    a: 'Yes. The team is based in Howell, New Jersey, works regularly in New York City, and travels nationwide.',
  },
  {
    q: 'Can you edit same-day at an event we are producing?',
    a: 'Yes. On-site editors can cut vertical social the same day, with priority deliverables inside 24 hours.',
  },
  {
    q: 'How does pricing work for agencies?',
    a: 'Scope is quoted from the date, location, run of show, deliverables and turnaround — the same five inputs as a brand-direct event. We do not publish a rate card on this page; ask us for a partner quote.',
  },
];

export default function WhiteLabelPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia works as a white-label production partner for experiential, PR and creative agencies: crews, on-site editors and producers under your name and creative direction, in New Jersey, New York City and nationwide. Deliverables carry your branding, not ours. A public example is the Ready or Not 2 premiere BTS film for Searchlight Pictures, produced for Experiential Supply Co."
        graph={pageGraph({
          path: PATH,
          service: {
            name: 'White-label agency production',
            serviceType: 'White-label video production',
            description:
              "Crews, on-site editors and producers for experiential, PR and creative agencies, working under the agency's name and creative direction in NJ, NYC and nationwide.",
          },
          faqs: FAQS,
        })}
      />

      <Section>
        <KeyFacts worksWith="Experiential, PR and creative agencies — under your name and creative direction" />
      </Section>

      <Section heading="How we plug in">
        <List
          items={[
            'Crew augmentation — shooters, editors and producers added to your team for a date or a campaign.',
            'Remote producer collaboration, so your producer runs the job without being on site.',
            'On-site editors for same-day social while the event is still running.',
            'Priority deliverables inside 24 hours.',
            'Multi-city coordination from Howell, New Jersey, with nationwide travel.',
          ]}
        />
      </Section>

      <Section heading="Whose name goes on it">
        <P>
          Yours. No Illusia branding appears on white-label deliverables, and we work under your
          creative direction throughout. Confidentiality and NDAs are standard for agency-partnered
          work.
        </P>
      </Section>

      {/* FAQs 1 and 4 promoted to question-style H2s, per the content plan */}
      <QuestionSection faq={FAQS[0]} />
      <QuestionSection faq={FAQS[3]} />

      <Section heading="A public example">
        <P>
          The{' '}
          <A href="/work/ready-or-not-2-premiere-bts">
            Ready or Not 2 premiere BTS film for Searchlight Pictures
          </A>{' '}
          was produced for Experiential Supply Co. Illusia documented the full build — load-in,
          rig, rehearsal and show night — and the finished film became that agency&apos;s pitch
          reel.
        </P>
        <P>
          More in the <A href="/our-deck">capabilities and credentials deck</A>, or see{' '}
          <A href="/work">recent premieres and activations</A>.
        </P>
      </Section>

      <Section heading="Where we work">
        <P>
          Based in Howell, NJ, regularly on site in New York City, and travelling nationwide. Read
          about <A href="/new-jersey-video-production">video production in New Jersey</A> and{' '}
          <A href="/nyc-video-production">video production in NYC</A>, or how{' '}
          <A href="/services/event-video-production">event and activation coverage</A> runs on a
          brand-direct job.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="Agency partner FAQ" />

      <Cta>
        Need a production partner who stays invisible?{' '}
        <A href="/contact">Send us the date, location and deliverables</A> and we will come back
        with a partner quote.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
