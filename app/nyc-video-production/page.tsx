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

const PATH = '/nyc-video-production';
export const metadata: Metadata = metadataFor(PATH);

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
];

export default function NycPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia Agency is based in Howell, New Jersey, and works on site across New York City: premieres, brand activations, launches and social-first content with same-day social cuts and priority deliverables within 24 hours. Public NYC work includes the Tyson 2.0 citywide launch, Joby Aviation project work, and the Carmelo Anthony STAYME7O Brooklyn tour."
        graph={pageGraph({
          path: PATH,
          service: {
            name: 'New York City video production',
            serviceType: 'Video production service',
            description:
              'Event, activation and social-first video production on site across New York City, delivered by an in-house crew based in Howell, New Jersey.',
          },
          faqs: FAQS,
          // areaServed only — deliberately no New York postal address, because
          // there is no New York office to claim.
          areaServed: [
            { '@type': 'City', name: 'New York City' },
            { '@type': 'State', name: 'New York' },
            { '@type': 'Country', name: 'United States' },
          ],
        })}
      />

      <Section>
        <KeyFacts worksWith="Brand teams and experiential / creative agencies working in the five boroughs" />
      </Section>

      {/* First two FAQs promoted to question-style H2s */}
      <QuestionSection faq={FAQS[0]} />
      <QuestionSection faq={FAQS[1]} />

      <Section heading="Public New York work">
        <List
          items={[
            'Tyson 2.0 citywide NYC launch — Illusia wrote the storyline, cast across New York and delivered a 1:50 film built around Mike Tyson’s in-store appearances.',
            'Carmelo Anthony STAYME7O Brooklyn tour.',
            'Premiere and activation coverage for studio and brand partners already named on the Work page.',
          ]}
        />
        <P>
          See <A href="/work">the full premiere and activation work</A>, or the{' '}
          <A href="/our-deck">capabilities and credentials deck</A>.
        </P>
      </Section>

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
      </Section>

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

      <Section heading="Where we are based">
        <P>
          Illusia does not list a New York City street address. The studio and the team are in{' '}
          <A href="/new-jersey-video-production">Howell, New Jersey</A>, about an hour from
          Manhattan, and crews work on site across the five boroughs.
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
          on site in the five boroughs, and the address on every listing says so.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="NYC video production FAQ" />

      <Cta>
        Filming in New York?{' '}
        <A href="/contact">Send the date, the location and the run of show</A> and we will scope
        the crew and the edit plan.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
