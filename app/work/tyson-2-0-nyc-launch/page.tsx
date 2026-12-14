import type { Metadata } from 'next';
import PageHeader from '../../components/PageHeader';
import { A, CaseFacts, Cta, Film, LastUpdated, P, Section } from '../../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';

const PATH = '/work/tyson-2-0-nyc-launch';
export const metadata: Metadata = metadataFor(PATH);

/* Every fact here is from /our-deck. No Results section: the "200M+ views /
   102K+ followers" figures that circulate for this project have unconfirmed
   attribution, so they are deliberately not published (brief P3). */

export default function TysonCasePage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="When Tyson 2.0, Mike Tyson's cannabis company, launched availability across New York City, Illusia was asked for a commercial and given an open brief. Illusia wrote the storyline, cast and shot bikers across the city, added a Tyson Santa, and built a 1:50 film around Mike Tyson's in-store appearances announcing the launch."
        graph={pageGraph({
          path: PATH,
          creativeWork: {
            name: 'Tyson 2.0 citywide NYC launch commercial',
            description:
              "Commercial for Tyson 2.0's citywide New York City launch: storyline, casting and a 1:50 film built around Mike Tyson's in-store appearances.",
            about: 'Tyson 2.0',
            locationCreated: { '@type': 'City', name: 'New York City' },
            genre: 'Brand commercial',
          },
          video: {
            name: 'Tyson 2.0 — Citywide NYC Launch commercial | Illusia Agency',
            description:
              "The 1:50 commercial Illusia made for Tyson 2.0's citywide New York City launch, built around Mike Tyson's in-store appearances.",
            thumbnailUrl: '/images/ai/tyson-thumb.jpg',
            contentUrl: '/images/ai/tyson-web.mp4',
            duration: 'PT1M50S',
          },
        })}
      />

      <Section>
        <CaseFacts
          rows={[
            ['Client', 'Tyson 2.0'],
            ['Location', 'New York City'],
            [
              'Services',
              'Creative direction, story development, casting, B-roll, in-store capture',
            ],
            ['Deliverable', '1:50 commercial film'],
          ]}
        />
      </Section>

      <Section heading="The challenge">
        <P>
          Tyson 2.0 was officially launching availability across New York City. The ask was a
          commercial, and the creative was left open.
        </P>
      </Section>

      <Section heading="What we did">
        <P>
          We wrote one: a storyline to hang it on, bikers cast and shot across the city, a Tyson
          Santa, and B-roll that gave the piece room to breathe, all built around Mike&apos;s
          in-store appearances announcing the launch.
        </P>
      </Section>

      <Section heading="Watch the film">
        <Film
          src="/images/ai/tyson-web.mp4"
          poster="/images/ai/tyson-thumb.jpg"
          label="Tyson 2.0 citywide NYC launch commercial"
        />
      </Section>

      <Section heading="Related services">
        <P>
          This was an <A href="/services/event-video-production">event and activation</A> shoot
          built into a commercial. For how Illusia works in the city, see{' '}
          <A href="/nyc-video-production">social-first content and video production in New York City</A>
          , or browse <A href="/services">everything we produce</A>.
        </P>
        <P>
          More case studies:{' '}
          <A href="/work/carmelo-anthony-stayme7o-brooklyn">Carmelo Anthony STAYME7O in Brooklyn</A>{' '}
          and <A href="/work/the-odyssey-premiere">The Odyssey official movie premiere</A>. All
          projects are on <A href="/work">the work page</A>.
        </P>
      </Section>

      <Cta>
        Launching in New York?{' '}
        <A href="/contact">Send us the date, the location and the deliverables</A> and we will
        scope the crew and the edit plan.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
