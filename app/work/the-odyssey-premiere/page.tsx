import type { Metadata } from 'next';
import PageHeader from '../../components/PageHeader';
import { A, CaseFacts, Cta, Film, LastUpdated, List, P, Section } from '../../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';

const PATH = '/work/the-odyssey-premiere';
export const metadata: Metadata = metadataFor(PATH);

/* No premiere city is stated anywhere public, so none is stated here. */

export default function OdysseyCasePage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia covered the official movie premiere of The Odyssey: arrival moments, talent interactions and the atmosphere of the room, captured once and versioned for press, paid and social. The recap film drew 323K+ views across social and 1,700+ new followers for the client."
        graph={pageGraph({
          path: PATH,
          creativeWork: {
            name: 'The Odyssey — Official Movie Premiere recap',
            description:
              'Red carpet, talent and VIP coverage, photo gallery, recap film and same-day social for the official movie premiere of The Odyssey.',
            genre: 'Event and premiere video',
          },
          video: {
            name: 'The Odyssey — Official Movie Premiere recap | Illusia Agency',
            description:
              'Recap film of the official movie premiere of The Odyssey: arrivals, talent interactions and the atmosphere of the room, captured by Illusia Agency and versioned for press, paid and social.',
            thumbnailUrl: '/images/work/odyssey-thumb.jpg',
            contentUrl: '/images/work/odyssey-web.mp4',
            duration: 'PT1M23S',
          },
        })}
      />

      <Section>
        <CaseFacts
          rows={[
            ['Partner', 'Experiential Supply Co.'],
            [
              'Services',
              'Red carpet, talent & VIP, photo gallery, recap film, same-day social',
            ],
            [
              'Results',
              '323K+ views across social; 1,700+ new followers for the client; 2 major accounts for the agency',
            ],
          ]}
        />
      </Section>

      <Section heading="What we did">
        <P>
          Arrival moments, talent interactions and the atmosphere of the room, captured once, then
          versioned for press, paid and social.
        </P>
      </Section>

      <Section heading="Results">
        <P>
          The recap film is what traveled: it grew the client&apos;s following and put the work in
          front of senior decision-makers at major brands, two of whom approached the agency
          directly and signed.
        </P>
        <List
          items={[
            '323K+ views across social.',
            '1,700+ new followers for the client.',
            '2 major accounts signed by the agency off the back of the film.',
          ]}
        />
      </Section>

      <Section heading="Watch the film">
        <Film
          src="/images/work/odyssey-web.mp4"
          poster="/images/work/odyssey-thumb.jpg"
          label="The Odyssey official movie premiere recap film"
        />
        <P>
          The premiere post is also{' '}
          <a
            href="https://www.instagram.com/p/DbCu3ZjiUBj/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            on Instagram
          </a>
          .
        </P>
      </Section>

      <Section heading="Related services">
        <P>
          Premieres and red carpets run on the process described under{' '}
          <A href="/services/event-video-production">event and brand activation video</A>. Illusia
          also works under an agency&apos;s own name as a{' '}
          <A href="/services/white-label-agency-production">white-label production partner</A>.
        </P>
        <P>
          More case studies:{' '}
          <A href="/work/ready-or-not-2-premiere-bts">
            the Ready or Not 2 premiere BTS for Searchlight Pictures
          </A>{' '}
          and <A href="/work/tyson-2-0-nyc-launch">Tyson 2.0&apos;s citywide NYC launch</A>. All
          projects are on <A href="/work">the work page</A>.
        </P>
      </Section>

      <Cta>
        Producing a premiere?{' '}
        <A href="/contact">Send the date, the venue and the run of show</A> and we will scope the
        crew and the edit plan.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
