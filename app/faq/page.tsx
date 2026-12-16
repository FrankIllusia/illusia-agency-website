import type { Metadata } from 'next';
import PageHeader from '../components/PageHeader';
import { A, Cta, FaqList, LastUpdated, P, Section } from '../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph, type Faq } from '@/lib/schema';
import { SITE } from '@/lib/site';

const PATH = '/faq';
export const metadata: Metadata = metadataFor(PATH);

/* Fifteen answers, rendered once and emitted once as FAQPage — the visible
   text and the structured text are the same strings. */
const FAQS: Faq[] = [
  {
    q: 'What is Illusia Agency?',
    /* ENTITY-2 verbatim. The visible answer and the FAQPage JSON-LD both
       render from this one string, so the entity sentence an AI quotes from
       the markup is the same one a reader sees. */
    a: SITE.boilerplate,
  },
  {
    q: 'Where is Illusia Agency located?',
    a: 'At 2212 US Highway 9, Howell, NJ 07731, in Monmouth County. The team works across New Jersey and New York City and travels nationwide.',
  },
  {
    q: 'Who founded Illusia Agency?',
    a: 'Parker Russo (Co-Founder & CEO) and Danny Drew (Co-Founder, Executive Creative Director). The company was formerly known as PJR Agency. It was founded in 2023.',
  },
  {
    q: 'How many people work at Illusia?',
    a: `Illusia has a ${SITE.stats.team}-person in-house team of directors, videographers, editors, producers and social managers.`,
  },
  {
    q: 'Which brands has Illusia worked with?',
    a: 'Direct and agency-supported work includes Disney, Netflix, Hulu, Lionsgate, Searchlight Pictures, 20th Century Studios, Joby Aviation, BLADE, Expedia, Salesforce, Prada, Ford, WWE, Topps and Tyson 2.0.',
  },
  {
    q: 'Is Illusia a production company or a social media agency?',
    a: 'Both. It plans, films, edits and distributes content, so strategy, production and posting sit with one accountable team.',
  },
  {
    q: 'How fast can you deliver event content?',
    a: 'Priority deliverables land within 24 hours. With on-site editors, we can post vertical social cuts the same day, while the event is still running. Typical lead time to book is 2–3 weeks.',
  },
  {
    q: 'Do you cover events in New York City?',
    a: 'Yes. Illusia is based in Howell, New Jersey, and regularly films activations, premieres and launches in Manhattan, Brooklyn and across NYC, as well as nationwide.',
  },
  {
    q: 'What is social-first content?',
    a: 'Social-first content is created for the feed before anything else. Each video is shot vertical, opened with a hook, captioned for sound-off viewing and edited at the pace of Reels, TikToks and Shorts. It treats the platform as the starting point, not as a place to repost a film made for another screen.',
  },
  {
    q: 'Do you make content for NYC brands that are not event-based?',
    a: 'Yes. Illusia runs monthly content programs for New York City brands: strategy, shoot days on location, editing into Reels, TikToks and Shorts, and optional posting and reporting. Event and activation coverage is one part of the work, not the only part.',
  },
  {
    q: 'Do you have an office in New York City?',
    a: 'No. Illusia is based in Howell, New Jersey, about an hour from Manhattan, and its crews are regularly on site in New York City. We do not list an NYC street address.',
  },
  {
    q: 'Do you travel to Los Angeles?',
    a: 'Yes. Illusia is regularly on site in Los Angeles for red carpet premieres, brand activations and screenings, travelling from Howell, New Jersey with its own crew, gear and editors. We do not list an LA street address.',
  },
  {
    q: 'Will you travel to our city for a shoot?',
    a: 'Yes. Illusia travels nationwide from Howell, New Jersey. Recent out-of-market work includes Los Angeles, a nine-day embed in Texas, and the Mummy truck campaign at Coachella and in Las Vegas. Travel is quoted separately from the production scope.',
  },
  {
    q: 'Does Illusia offer a studio rental?',
    a: 'Yes. The Howell, New Jersey studio is 3,100 sq ft and available to rent. Contact Illusia with your date and needs.',
  },
  {
    q: 'Where does Illusia shoot in-studio?',
    a: 'At the Howell, New Jersey studio: about 3,100 sq ft with a podcast set and a conference room, used for product content, interviews, podcasts and short-form content days.',
  },
  {
    q: "Can you work under our agency's name?",
    a: 'Yes. We often work as a white-label production partner for experiential agencies, under their creative direction and their branding.',
  },
  {
    q: 'What do you need from us to quote a project?',
    a: 'The date, times and location (call to wrap, including load-in), the run of show, the deliverables you need, when the first asset has to post, and how the content will be used.',
  },
  {
    q: 'Do you shoot photo and video at the same time?',
    a: 'Yes. The photo and video crews work in sync, so one day can produce a recap film, social cutdowns, a photo gallery, interviews and PR string-outs.',
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro={
          <>
            Illusia Agency is the social-first content and video production team described on{' '}
            <A href="/about">our about page</A>. These answers cover process, locations and
            services. For a quote, <A href="/contact">tell us about your project</A>.
          </>
        }
        graph={pageGraph({ path: PATH, faqs: FAQS })}
      />

      <FaqList faqs={FAQS} as="h2" />

      <Section heading="Read more">
        <P>
          Detail on what we produce:{' '}
          <A href="/services/event-video-production">event and brand activation video</A>,{' '}
          <A href="/services/social-media-content">monthly social content programs</A>, and{' '}
          <A href="/services/white-label-agency-production">white-label production for agencies</A>.
        </P>
        <P>
          By location:{' '}
          <A href="/los-angeles-video-production">video production in Los Angeles</A>,{' '}
          <A href="/national-video-production">travel and national production</A>,{' '}
          <A href="/new-jersey-video-production">video production in New Jersey</A>,{' '}
          <A href="/nyc-video-production">social-first content and video in New York City</A> and{' '}
          <A href="/content-creation-agency-nyc">content creation for NYC brands</A>. Recent
          projects are on <A href="/work">the work page</A>.
        </P>
        <P>
          The studio: <A href="/studio">the Howell content and podcast studio</A>, including
          rental.
        </P>
        <P>
          Background reading:{' '}
          <A href="/social-first-content">what social-first content is</A> and{' '}
          <A href="/guides/how-to-choose-a-content-agency-nyc">
            how to choose a content agency in NYC
          </A>
          .
        </P>
      </Section>

      <Cta>
        Still have a question?{' '}
        <A href="/contact">Send us the details of your project</A> and we will answer it directly.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
