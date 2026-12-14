import type { Metadata } from 'next';
import PageHeader from '../../components/PageHeader';
import { A, CaseFacts, Cta, FilmStill, LastUpdated, P, Section } from '../../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';

const PATH = '/work/ready-or-not-2-premiere-bts';
export const metadata: Metadata = metadataFor(PATH);

/* No VideoObject and no embedded film: on this site the BTS exists only as
   four video-only segments plus a separate audio track, which the deck plays
   in sync. Rather than stitch files together or claim a single asset that
   does not exist, the page shows a still and sends people to the deck. */

export default function ReadyOrNot2CasePage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="For Experiential Supply Co., Illusia documented the full build of the Ready or Not 2 premiere for Searchlight Pictures: load-in, rig, rehearsal and show night. The behind-the-scenes film is now part of what that agency puts in front of new clients to win new business."
        graph={pageGraph({
          path: PATH,
          creativeWork: {
            name: 'Ready or Not 2 premiere behind-the-scenes film for Searchlight Pictures',
            description:
              'Behind-the-scenes film documenting the full build of the Ready or Not 2 premiere for Searchlight Pictures, produced for Experiential Supply Co.: load-in, rig, rehearsal and show night.',
            genre: 'Behind-the-scenes film',
            image: '/our-deck/img/ron-3.jpg',
          },
        })}
      />

      <Section>
        <CaseFacts
          rows={[
            ['Agency partner', 'Experiential Supply Co.'],
            ['For', 'Searchlight Pictures'],
            ['Services', 'Behind-the-scenes coverage of the build'],
            ['Deliverable', '4:45 BTS film'],
          ]}
        />
      </Section>

      <Section heading="Why we shoot the process">
        <P>
          A highlight reel shows the result. BTS shows the team, the hours and the craft behind it,
          which is what a client is actually buying.
        </P>
      </Section>

      <Section heading="What we did">
        <P>
          For Experiential Supply Co. we documented the full build of the Ready or Not 2 premiere
          for Searchlight Pictures: load-in, rig, rehearsal and show night. Experiential has since
          been awarded larger projects by the same studio, and this film, alongside the BTS work
          that followed, is what they now put in front of new clients to win new business.
        </P>
      </Section>

      <Section heading="Watch the film">
        <FilmStill
          poster="/our-deck/img/ron-3.jpg"
          alt="Poster frame of the Ready or Not 2 premiere behind-the-scenes film"
          caption={
            <>
              The 4:45 BTS film plays in the{' '}
              <A href="/our-deck">capabilities and credentials deck</A>.
            </>
          }
        />
      </Section>

      <Section heading="Related services">
        <P>
          This is what{' '}
          <A href="/services/white-label-agency-production">white-label production for agencies</A>{' '}
          looks like in practice: Illusia on site, the deliverables under the agency&apos;s name.
          The capture itself follows the{' '}
          <A href="/services/event-video-production">event and brand activation</A> process.
        </P>
        <P>
          More case studies:{' '}
          <A href="/work/the-odyssey-premiere">The Odyssey official movie premiere</A> and{' '}
          <A href="/work/joby-project-nexus">Joby Aviation Project Nexus</A>. All projects are on{' '}
          <A href="/work">the work page</A>.
        </P>
      </Section>

      <Cta>
        Need a production partner who stays invisible?{' '}
        <A href="/contact">Send us the date, location and deliverables</A> and we will come back
        with a partner quote.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
