import type { Metadata } from 'next';
import PageHeader from '../../components/PageHeader';
import { A, CaseFacts, Cta, FilmStill, LastUpdated, P, Section, Steps } from '../../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';

const PATH = '/work/joby-project-nexus';
export const metadata: Metadata = metadataFor(PATH);

/* The Joby film exists on this site as two separate 41-second parts, so there
   is no single file to embed and no VideoObject. No result numbers are public
   for this project, so the closing section describes the value rather than
   quoting figures. */

export default function JobyCasePage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Illusia embedded with Joby Aviation for a nine-day aviation milestone at Project Nexus in Texas, capturing officials and partners alongside the aircraft and demonstrations, and turning each day's coverage into photo selects, recap videos and media-ready string-outs while the news cycle was still live."
        graph={pageGraph({
          path: PATH,
          creativeWork: {
            name: 'Joby Aviation Project Nexus, Texas: event and PR content',
            description:
              'Nine-day embed with Joby Aviation at Project Nexus in Texas, with nightly photo selects, recap videos and media-ready string-outs for owned, partner, government and press channels.',
            about: 'Joby Aviation',
            locationCreated: { '@type': 'State', name: 'Texas' },
            genre: 'Event and PR content',
            image: '/our-deck/img/joby-nexus-podium.jpg',
          },
        })}
      />

      <Section>
        <CaseFacts
          rows={[
            ['Client', 'Joby Aviation'],
            ['Location', 'Texas'],
            [
              'Services',
              'Nine-day embed, photo, recap video, media-ready string-outs',
            ],
            [
              'Channels',
              'Owned social, partner & executive channels, government & stakeholder channels, PR & press, industry media',
            ],
          ]}
        />
      </Section>

      <Section heading="The moment">
        <P>
          Joby&apos;s Texas eIPP / Project Nexus activation brought flight operations, government
          officials, aviation leaders, strategic partners and media around a major step toward
          commercial electric aviation in the U.S.
        </P>
      </Section>

      <Section heading="What we changed">
        <P>
          We embedded with the team for the whole trip, so the story was never one announcement and
          a handful of event photos. We captured the voices behind the milestone, officials and
          partners explaining why the program mattered, alongside the aircraft, demonstrations,
          people and operational context the story needed to read visually.
        </P>
      </Section>

      <Section heading="How the story travelled">
        <P>
          Every night we turned that day&apos;s coverage into usable assets: photo selects, recap
          videos and media-ready string-outs that could move immediately across Joby&apos;s
          channels, partner accounts, stakeholder comms, PR teams and press, while the news cycle
          was still live.
        </P>
        <Steps
          items={['Capture', 'Rapid delivery', 'Stakeholder amplification', 'Earned media']}
        />
      </Section>

      <Section heading="The takeaway">
        <P>
          The value was not better footage. It was giving Joby and the people around the program the
          right assets, fast enough to keep amplifying the story as it unfolded.
        </P>
        <FilmStill
          poster="/our-deck/img/joby-nexus-podium.jpg"
          alt="Senator Ted Cruz speaking at the Project Nexus announcement"
          caption={
            <>
              The Project Nexus film plays in the{' '}
              <A href="/our-deck">capabilities and credentials deck</A>.
            </>
          }
        />
      </Section>

      <Section heading="Related services">
        <P>
          Multi-day embeds run on the same footing as{' '}
          <A href="/services/event-video-production">event and brand activation video</A>, and
          agencies producing this kind of programme can use Illusia as a{' '}
          <A href="/services/white-label-agency-production">white-label production partner</A>.
        </P>
        <P>
          More case studies:{' '}
          <A href="/work/ready-or-not-2-premiere-bts">the Ready or Not 2 premiere BTS</A> and{' '}
          <A href="/work/the-mummy-clipping-campaign">The Mummy clipping campaign</A>. All projects
          are on <A href="/work">the work page</A>.
        </P>
      </Section>

      <Cta>
        Have a milestone that needs covering properly?{' '}
        <A href="/contact">Tell us the dates, the location and who needs the assets</A> and we will
        scope the embed.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
