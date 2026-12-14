import type { Metadata } from 'next';
import PageHeader from '../../components/PageHeader';
import { A, CaseFacts, Cta, Film, LastUpdated, P, Section } from '../../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';

const PATH = '/work/carmelo-anthony-stayme7o-brooklyn';
export const metadata: Metadata = metadataFor(PATH);

/* A deliberately short page. One sentence about this project is public, plus
   the cut itself. Rather than pad it out with invented tour stops, dates or
   deliverables, it says what is known and shows the film. Parker can add two
   or three sentences of scope whenever he wants; until then this is honest. */

export default function Stayme7oCasePage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia shot and edited tour coverage in Brooklyn for Carmelo Anthony's STAYME7O. It is one of the New York City projects Illusia shows publicly, and the cut is in the capabilities deck."
        graph={pageGraph({
          path: PATH,
          creativeWork: {
            name: 'Carmelo Anthony STAYME7O Brooklyn tour coverage',
            description:
              "Tour coverage in Brooklyn for Carmelo Anthony's STAYME7O, shot and edited by Illusia Agency.",
            locationCreated: { '@type': 'AdministrativeArea', name: 'Brooklyn, New York' },
          },
          video: {
            name: 'Carmelo Anthony STAYME7O — Brooklyn tour coverage | Illusia Agency',
            description:
              "Tour coverage in Brooklyn for Carmelo Anthony's STAYME7O, shot and edited by Illusia Agency.",
            thumbnailUrl: '/our-deck/img/ai-carmelo.jpg',
            contentUrl: '/images/ai/carmelo-web.mp4',
            duration: 'PT58S',
          },
        })}
      />

      <Section>
        <CaseFacts
          rows={[
            ['Client', 'Carmelo Anthony, STAYME7O'],
            ['Location', 'Brooklyn, New York'],
            ['Services', 'Filming and editing'],
          ]}
        />
      </Section>

      <Section heading="Watch the cut">
        <Film
          src="/images/ai/carmelo-web.mp4"
          poster="/our-deck/img/ai-carmelo.jpg"
          label="Carmelo Anthony STAYME7O Brooklyn tour coverage"
          vertical
        />
      </Section>

      <Section heading="Related services">
        <P>
          Brooklyn is part of the regular run of work covered on the{' '}
          <A href="/nyc-video-production">New York City page</A>. For brands that need this kind of
          content every month rather than for a single tour, see{' '}
          <A href="/content-creation-agency-nyc">content creation for NYC brands</A> and{' '}
          <A href="/services/social-media-content">monthly social content programs</A>.
        </P>
        <P>
          The full cut, alongside the rest of the case studies, is in the{' '}
          <A href="/our-deck">capabilities and credentials deck</A>.
        </P>
        <P>
          More case studies:{' '}
          <A href="/work/tyson-2-0-nyc-launch">Tyson 2.0&apos;s citywide NYC launch</A>. All
          projects are on <A href="/work">the work page</A>.
        </P>
      </Section>

      <Cta>
        Working on something in Brooklyn or the wider city?{' '}
        <A href="/contact">Tell us the dates and what you need delivered</A>.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
