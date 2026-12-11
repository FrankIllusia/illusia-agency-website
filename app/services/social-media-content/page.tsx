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
import { NYC_AREA_SERVED, pageGraph, type Faq } from '@/lib/schema';
import { SITE } from '@/lib/site';

const PATH = '/services/social-media-content';
export const metadata: Metadata = metadataFor(PATH);

const FAQS: Faq[] = [
  {
    q: 'Which platforms do you produce for?',
    a: 'Instagram, TikTok and YouTube Shorts, plus stills and cutdowns sized for paid social and web. The mix is scoped per brand.',
  },
  {
    q: 'Do we approve posts before they go live?',
    a: 'Yes. Brands review and approve content on an agreed cadence before anything is posted.',
  },
  {
    q: 'How much content do we get?',
    a: 'It depends on the scope. As a planning range, a half-day typically yields about 7–12 short videos and 20–35 photos; a full day about 12–20 videos and 40–60 photos.',
  },
  {
    q: 'Can you post for us?',
    a: 'Yes. Illusia can handle posting and community management as part of a monthly program, or deliver finished assets for your team to post.',
  },
  {
    q: 'How long is the contract?',
    a: 'The minimum term is usually 3 months, so the content engine has time to settle. Ask for the current terms when you get a proposal.',
  },
];

export default function SocialMediaContentPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro={`Illusia plans, films and edits short-form social content for brands every month — Reels, TikToks, Shorts and photos — and can run posting and community management, shooting at our Howell, NJ studio or on location in New Jersey and New York City, with one ${SITE.stats.team}-person in-house team accountable for the work.`}
        graph={pageGraph({
          path: PATH,
          service: {
            name: 'Social media content production',
            // Two serviceTypes: "content creation" is the term NYC buyers and
            // AI answers actually use for this.
            serviceType: ['Social media content production', 'Content creation'],
            description:
              'Monthly short-form content programs for brands: content pillars, shoot days, editing, optional posting and community management, and reporting.',
            isRelatedTo: {
              name: 'Content creation for New York City brands',
              path: '/content-creation-agency-nyc',
            },
          },
          faqs: FAQS,
          areaServed: [...NYC_AREA_SERVED, { '@type': 'State', name: 'New Jersey' }],
        })}
      />

      <Section>
        <KeyFacts worksWith="Hospitality, restaurants, retail, fitness and consumer brands, plus brand and agency teams that need a steady pipeline" />
      </Section>

      <Section heading="What a monthly program includes">
        <List
          items={[
            'Content pillars agreed up front, so every shoot day has a plan.',
            'Shoot days at our Howell, NJ studio or on location.',
            'Editing into Reels, TikToks and Shorts, plus stills.',
            'Optional posting and community management.',
            'Reporting on what the content did.',
          ]}
        />
      </Section>

      <Section heading="Typical output">
        <P>
          Scoped per brand. As a planning range, a half-day shoot typically yields about 7–12 short
          videos and 20–35 photos. A full day yields about 12–20 videos and 40–60 photos.
        </P>
        <P>
          The minimum term is usually 3 months, so the content engine has time to settle before
          anyone judges it.
        </P>
      </Section>

      <Section heading="Who it is for">
        <P>
          Hospitality, restaurants, retail, fitness and consumer brands, plus brand and agency teams
          that need a steady pipeline rather than a one-off shoot.
        </P>
      </Section>

      {/* First two FAQs promoted to question-style H2s */}
      <QuestionSection faq={FAQS[0]} />
      <QuestionSection faq={FAQS[1]} />

      <Section heading="Distribution">
        <P>
          Finished content goes out organically and as paid cutdowns. Where a campaign calls for
          reach beyond the brand&apos;s own channels, Illusia has run clipping-network
          distribution: the public example is The Mummy campaign for Experiential Supply Co., which
          reached 11.9M views on a $6,125 budget.
        </P>
        <P>
          See <A href="/work">recent campaigns and activations</A>, or the{' '}
          <A href="/our-deck">capabilities deck</A> for how that campaign was built.
        </P>
      </Section>

      <Section heading="Where we shoot">
        <P>
          At the Howell studio or on location across{' '}
          <A href="/new-jersey-video-production">New Jersey</A> and{' '}
          <A href="/nyc-video-production">New York City</A>. New York brands on a monthly cadence
          can read how the program runs in the city on{' '}
          <A href="/content-creation-agency-nyc">content creation for NYC brands</A>. For one-off
          events rather than a monthly program, see{' '}
          <A href="/services/event-video-production">event and brand activation video</A>.
        </P>
        <P>
          New to the term? The{' '}
          <A href="/social-first-content">guide to what social-first content means</A> covers the
          formats, the process and how much comes out of a shoot day.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="Social content FAQ" />

      <Cta>
        Want a steady content pipeline?{' '}
        <A href="/contact">Tell us your platforms, cadence and approval process</A> and we will
        scope a monthly program.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
