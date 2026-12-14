import type { Metadata } from 'next';
import PageHeader from '../components/PageHeader';
import { A, Cta, FaqList, LastUpdated, P, Section } from '../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph, type Faq } from '@/lib/schema';
import { ADDRESS_LINE, SITE } from '@/lib/site';

const PATH = '/studio';
export const metadata: Metadata = metadataFor(PATH);

/* No studio photos exist in the repo. Rather than dress the page with
   unrelated work stills, it ships without them; real photos can be dropped in
   whenever Parker has them. No rental rates either — none are confirmed. */

const mapQuery = encodeURIComponent(`${SITE.name}, ${ADDRESS_LINE}`);

const FAQS: Faq[] = [
  {
    q: 'Can we shoot in your studio?',
    a: 'Yes. The Howell studio is about 3,100 sq ft and includes a podcast set and a conference room. It is available for rental and for in-studio client shoots. Ask us about dates and setup for your project.',
  },
  {
    q: 'Does Illusia offer a studio rental?',
    a: 'Yes. The Howell, New Jersey studio is 3,100 sq ft and available to rent. Contact Illusia with your date and needs.',
  },
  {
    q: "Where is Illusia's studio?",
    a: 'At 2212 US Highway 9, Howell, NJ 07731, in Monmouth County.',
  },
];

export default function StudioPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia Agency's studio is at 2212 US Highway 9, Howell, NJ 07731, in Monmouth County. It is about 3,100 sq ft, with a podcast set and a conference room, and is used for in-studio client shoots such as product, interviews, podcasts and short-form content days. The studio is available for rental."
        graph={pageGraph({
          path: PATH,
          place: {
            name: 'Illusia Agency studio, Howell, NJ',
            description:
              'About 3,100 sq ft studio in Howell, New Jersey, with a podcast set and a conference room, used for in-studio client shoots and available for rental.',
          },
          faqs: FAQS,
        })}
      />

      <Section>
        <dl
          style={{
            margin: '0 0 40px',
            maxWidth: '760px',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '10px',
            padding: '8px 24px',
          }}
        >
          {(
            [
              ['Address', ADDRESS_LINE],
              ['Size', 'About 3,100 sq ft'],
              ['Includes', 'Podcast set, conference room'],
              ['Used for', 'Product, interviews, podcasts and short-form content days'],
              ['Rental', 'Available for rental. Contact Illusia with your date and needs'],
              ['Hours', 'Monday to Friday, 9am to 6pm ET'],
            ] as Array<[string, string]>
          ).map(([term, def], i) => (
            <div
              key={term}
              style={{
                display: 'grid',
                gridTemplateColumns: '150px 1fr',
                gap: '16px',
                padding: '14px 0',
                borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <dt
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.38)',
                  paddingTop: '3px',
                }}
              >
                {term}
              </dt>
              <dd style={{ margin: 0, fontSize: '15px', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7 }}>
                {def}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section heading="What can you shoot in the Howell studio?">
        <P>
          The studio is used for in-studio client shoots: product content, interviews, podcasts and
          short-form content days. For recurring content shot at the studio or on location, see{' '}
          <A href="/services/social-media-content">monthly social content programs</A>.
        </P>
      </Section>

      <Section heading="Can I rent the studio?">
        <P>
          Yes. The Howell, New Jersey studio is 3,100 sq ft and available to rent. Contact Illusia
          with your date and needs.
        </P>
        <P>
          <A href="/contact">Ask about studio dates</A>.
        </P>
      </Section>

      <Section heading="Where is the studio?">
        <P>
          At{' '}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            {ADDRESS_LINE}
          </a>
          , in Monmouth County.
        </P>
        <div
          style={{
            marginTop: '8px',
            marginBottom: '8px',
            maxWidth: '760px',
            borderRadius: '10px',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <iframe
            title="Map showing Illusia Agency at 2212 US Highway 9, Howell, NJ 07731"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            width="100%"
            height="320"
            style={{ border: 0, display: 'block' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <P>
          The studio is the base for{' '}
          <A href="/new-jersey-video-production">video production across New Jersey</A>, and crews
          travel from here to <A href="/nyc-video-production">New York City</A> and nationwide.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="Studio FAQ" />

      <Cta>
        Want to shoot here, or rent the space?{' '}
        <A href="/contact">Send us your date and what you need set up</A>. More answers are on the{' '}
        <A href="/faq">FAQ</A>.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
