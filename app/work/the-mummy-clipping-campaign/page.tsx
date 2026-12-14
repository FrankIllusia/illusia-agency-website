import type { Metadata } from 'next';
import PageHeader from '../../components/PageHeader';
import { A, CaseFacts, Cta, LastUpdated, List, Note, P, Section, Table } from '../../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph } from '@/lib/schema';

const PATH = '/work/the-mummy-clipping-campaign';
export const metadata: Metadata = metadataFor(PATH);

/* No video file for this campaign exists on the site — the deck shows clip
   thumbnails that link out to Instagram — so there is no VideoObject here.
   The three reels below are the ones already linked from /our-deck.

   "X" appears once, as one of the platforms the clipping network published
   to. That is a distribution fact from campaign reporting, not a claim that
   Illusia has an X account. */

const CLIPS = [
  { url: 'https://www.instagram.com/reel/DXLOxAnEcOc', views: '1.72M views' },
  { url: 'https://www.instagram.com/reel/DXLE7AHuxy2', views: '1.02M views' },
  { url: 'https://www.instagram.com/reel/DXK4vOOupW9', views: '500K views' },
];

export default function MummyCasePage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="For Experiential Supply Co., Illusia shot the Mummy truck through Coachella and Las Vegas, cut the footage to the moments most likely to travel, and handed that library to a clipping network. 91 creators published 506 approved clips for 11.9M total views at a $0.51 effective CPM."
        graph={pageGraph({
          path: PATH,
          creativeWork: {
            name: 'The Mummy clipping campaign for Experiential Supply Co.',
            description:
              'Capture of the Mummy truck at Coachella and Las Vegas for Experiential Supply Co., distributed through a clipping network: 91 creators, 506 approved clips and 11.9M views on a $6,125 budget.',
            genre: 'Social distribution campaign',
            image: '/our-deck/img/clip-1.jpg',
          },
        })}
      />

      <Section>
        <CaseFacts
          rows={[
            ['Agency partner', 'Experiential Supply Co.'],
            ['Locations', 'Coachella and Las Vegas'],
            ['Services', 'Capture, selects, clipping-network distribution'],
            [
              'Results',
              '11.9M total views; $0.51 effective CPM against a $1.00 target; 506 approved clips; 91 active clippers; 195% of view target',
            ],
          ]}
        />
      </Section>

      <Section heading="What we did">
        <P>
          We shot the Mummy truck through Coachella and Las Vegas, cut the footage down to the
          moments most likely to travel, and handed that library to the network. Ninety-one
          creators published 506 approved clips across Instagram, TikTok, YouTube and X, landing a
          $0.51 effective CPM against a $1.00 target.
        </P>
        <Table
          caption="Campaign reporting"
          head={['Measure', 'Result']}
          rows={[
            ['Total views', '11.9M'],
            ['Effective CPM', '$0.51 against a $1.00 target'],
            ['Approved clips', '506'],
            ['Active clippers', '91'],
            ['View target', '195% achieved'],
          ]}
        />
      </Section>

      <Section heading="Distribution">
        <P>
          Through a direct partnership with a leading clipping network, we turn a finished library
          into thousands of native posts and buy reach against performance rather than promises.
        </P>
        <Note>
          Apr 15–16 · Instagram, TikTok, YouTube, X · budget fully deployed · 99,696 likes · 1,104
          comments · 0.84% engagement rate. Figures from campaign reporting; results vary by brief,
          budget and category.
        </Note>
      </Section>

      <Section heading="Clips from the campaign">
        <List
          items={CLIPS.map(c => (
            <a
              key={c.url}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Clip on Instagram — {c.views}
            </a>
          ))}
        />
      </Section>

      <Section heading="Related services">
        <P>
          The capture-and-distribute model runs through{' '}
          <A href="/services/social-media-content">monthly social content programs</A>, and the
          thinking behind it is set out in{' '}
          <A href="/social-first-content">what social-first content means</A>.
        </P>
        <P>
          More case studies:{' '}
          <A href="/work/ready-or-not-2-premiere-bts">the Ready or Not 2 premiere BTS</A> and{' '}
          <A href="/work/the-odyssey-premiere">The Odyssey official movie premiere</A>. All
          projects are on <A href="/work">the work page</A>.
        </P>
      </Section>

      <Cta>
        Have footage that should be travelling further?{' '}
        <A href="/contact">Tell us the campaign, the budget and the window</A> and we will scope
        capture and distribution together.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
