import type { Metadata } from 'next';
import PageHeader from '../components/PageHeader';
import { A, Cta, FaqList, LastUpdated, P, Section } from '../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph, type Faq } from '@/lib/schema';

const PATH = '/faq';
export const metadata: Metadata = metadataFor(PATH);

/* Eleven answers, rendered once and emitted once as FAQPage — the visible text
   and the structured text are the same strings. */
const FAQS: Faq[] = [
  {
    q: 'What is Illusia Agency?',
    a: 'Illusia Agency is a social-first creative production company based in Howell, New Jersey. Its in-house team produces event and brand-activation video, short-form social content, brand films, UGC, AI-generated campaigns, live-streams and podcasts for brands, agencies and public figures.',
  },
  {
    q: 'Where is Illusia Agency located?',
    a: 'At 2212 US Highway 9, Howell, NJ 07731, in Monmouth County. The team works across New Jersey and New York City and travels nationwide.',
  },
  {
    q: 'Who founded Illusia Agency?',
    a: 'Parker Russo (Co-Founder & CEO) and Danny Drew (Co-Founder, Director of Videography). The company was formerly known as PJR Agency. It was founded in 2023.',
  },
  {
    q: 'How many people work at Illusia?',
    a: 'Illusia has a 17-person in-house team of directors, videographers, editors, producers and social managers.',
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
            Illusia Agency is the Howell, NJ social-first video production team described on{' '}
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
          <A href="/new-jersey-video-production">video production in New Jersey</A> and{' '}
          <A href="/nyc-video-production">video production in New York City</A>. Recent projects
          are on <A href="/work">the work page</A>.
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
