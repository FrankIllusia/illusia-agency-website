import type { Metadata } from 'next';
import PageHeader from '../components/PageHeader';
import {
  A,
  Cta,
  FaqList,
  KeyFacts,
  LastUpdated,
  P,
  Section,
  Steps,
  Table,
} from '../components/PageSections';
import { metadataFor, PAGES } from '@/lib/seo';
import { pageGraph, type Faq } from '@/lib/schema';

const PATH = '/social-first-content';
export const metadata: Metadata = metadataFor(PATH);

/* The page this brief expects to be quoted for "what is social-first
   content". Every H2 is a question with its answer in the first 40–60 words,
   because that is the block an answer engine lifts. The only statistics on the
   page are the six in the figures table below, each with a named source. */

const FAQS: Faq[] = [
  {
    q: 'What does "social-first" mean?',
    a: 'It means content is designed for social platforms from the first planning step, not adapted from another format afterward.',
  },
  {
    q: 'Is social-first content the same as social media management?',
    a: 'No. Social-first content is how the content is made. Social media management is posting, engagement and reporting. Illusia does both, and a monthly program can include posting and community management or just deliver finished assets for your team to post.',
  },
  {
    q: 'Which platforms does Illusia produce for?',
    a: 'Instagram, TikTok and YouTube Shorts, plus stills and cutdowns sized for paid social and web. The mix is scoped per brand.',
  },
  {
    q: 'Do we approve posts before they go live?',
    a: 'Yes. Brands review and approve content on an agreed cadence before anything is posted.',
  },
  {
    q: 'Does Illusia work with agencies?',
    a: "Yes. Illusia often works as a white-label production partner for experiential and creative agencies, with deliverables under the agency's own branding.",
  },
];

export default function SocialFirstContentPage() {
  return (
    <>
      <PageHeader
        path={PATH}
        intro="Social-first content is video and photo planned, shot and edited for how people actually watch on Instagram, TikTok and YouTube Shorts: vertical frames, a hook in the first seconds, captions on and fast pacing. Illusia Agency, a social-first content and video production agency serving New York City and New Jersey, produces it for brands and agencies."
        graph={pageGraph({
          path: PATH,
          article: {
            headline: 'What Is Social-First Content?',
            datePublished: '2026-12-09',
            defines: {
              name: 'Social-first content',
              description:
                'Video and photo planned, shot and edited for how people watch on Instagram, TikTok and YouTube Shorts: vertical frames, a hook in the first seconds, captions on and fast pacing.',
            },
          },
          faqs: FAQS,
        })}
      />

      <Section>
        <KeyFacts
          omitWorksWith
          extra={[['Platforms', 'Instagram, TikTok, YouTube Shorts']]}
        />
      </Section>

      <Section heading="What is social-first content?">
        <P>
          Social-first content is created for the feed before anything else. Each video is shot
          vertical, opened with a hook, captioned for sound-off viewing and edited at the pace of
          Reels, TikToks and Shorts. It treats the platform as the starting point, not as a place to
          repost a film made for another screen.
        </P>
        <P>
          The distinction matters because the decisions it changes are made early. Framing, pacing,
          how a presenter is miked, where the logo lands and how long a shot holds are all set
          before the camera rolls, and none of them can be fixed later in the edit.
        </P>
      </Section>

      <Section heading="How is social-first content different from traditional video production?">
        <P>
          Traditional production usually starts with one long hero film and trims it for social
          afterward. Social-first production starts with the feed: shoot vertical, plan hooks, and
          capture many short assets in one day. Illusia can still make a hero film, but plans
          cutdowns, captions and formats before the camera rolls.
        </P>
        <Table
          caption="Traditional vs social-first"
          head={['', 'Traditional', 'Social-first']}
          rows={[
            ['Starting point', 'One hero film, cut down afterward', 'The feed, planned as many assets'],
            ['Aspect ratio', 'Horizontal, cropped to vertical later', 'Vertical captured natively'],
            [
              'Output per shoot day',
              'One main cut plus a few trims',
              'Many short assets plus stills',
            ],
            ['Editing pace', 'Built for an attentive viewer', 'Built for a scrolling viewer'],
          ]}
        />
      </Section>

      <Section heading="What formats does social-first content include?">
        <P>
          Social-first content includes short-form vertical video for Reels, TikToks and YouTube
          Shorts, event recap cutdowns, brand films with social derivatives, UGC-style creator
          content, photo carousels and stills. Formats are scoped per brand, and cutdowns are sized
          for paid social and web as well as organic feeds.
        </P>
        <P>
          In practice these arrive as part of a{' '}
          <A href="/services/social-media-content">monthly social content program</A> or alongside{' '}
          <A href="/services/event-video-production">event and brand activation coverage</A>. Brand
          films, UGC and AI-generated campaigns are listed with the rest of{' '}
          <A href="/services">what Illusia produces</A>.
        </P>
      </Section>

      <Section heading="How much social content comes out of one shoot day?">
        <P>
          It depends on the scope. As a planning range, a half-day shoot typically yields about 7–12
          short videos and 20–35 photos, and a full day about 12–20 videos and 40–60 photos. Illusia
          scopes output per brand before the shoot, so the number is agreed up front.
        </P>
        <P>
          Those are planning figures, not guarantees: a single-location shoot with a prepared
          presenter produces more than a multi-stop day with travel between locations.
        </P>
      </Section>

      <Section heading="How does Illusia produce social-first content?">
        <P>
          Illusia plans content pillars and hooks with the brand, shoots at its Howell, NJ studio or
          on location in New York City and New Jersey, edits in-house, and delivers priority cuts
          within 24 hours. Editors can be on site for same-day vertical posts. Posting, community
          management and reporting are optional add-ons.
        </P>
        <Steps
          items={[
            'Brief and content pillars, agreed before any shoot date is set.',
            'Shot plan and hooks, written per asset rather than per film.',
            'Shoot, with photo and video crews working in sync.',
            'Edit in-house, with same-day vertical cuts when editors are on site.',
            'Distribution and reporting, organic and paid, where that is in scope.',
          ]}
        />
      </Section>

      <Section heading="How fast can social-first content be delivered?">
        <P>
          Priority deliverables are delivered within 24 hours, and on-site editors can post same-day
          vertical cuts while an event is still running. For monthly programs the lead time is
          typically two to three weeks from kickoff to the first shoot, or faster when a date
          requires it.
        </P>
      </Section>

      <Section heading="Who is social-first content for?">
        <P>
          It suits brand teams and agencies that need a steady flow of platform-native content:
          hospitality, restaurants, retail, fitness and consumer brands, plus experiential and
          creative agencies that need event content turned around fast. Illusia works brand-direct
          or as a{' '}
          <A href="/services/white-label-agency-production">white-label production partner</A> under
          the agency&apos;s name.
        </P>
      </Section>

      <Section heading="What results has Illusia's social-first content produced?">
        <P>
          Illusia&apos;s work has reached 850M+ organic views across its client programs, and one
          public example, the Mummy clipping campaign for Experiential Supply Co., reached 11.9M
          views on a $6,125 distribution budget. Results vary by brand, platform and budget, and
          Illusia scopes goals before any shoot.
        </P>
        <Table
          caption="The figures on this page, and where each comes from"
          head={['Fact', 'Figure', 'Source']}
          rows={[
            ['Organic views across client work', '850M+', 'Illusia homepage stat'],
            ['Active brands', '50+', 'Illusia homepage stat'],
            ['Priority deliverable turnaround', 'Within 24 hours', 'Illusia service pages'],
            [
              'Mummy clipping campaign (Experiential Supply Co.)',
              '11.9M views on a $6,125 budget',
              'Illusia capabilities deck',
            ],
            ['In-house team', '17 people', 'Illusia team page'],
            ['Founded', '2023 (formerly PJR Agency)', 'Illusia about page'],
          ]}
        />
        <P>
          Those six are the only figures quoted here. Where an industry statistic would normally go,
          this page leaves a gap rather than cite one it cannot source.
        </P>
      </Section>

      <Section heading="Where does Illusia make social-first content in New York?">
        <P>
          Illusia is based in Howell, New Jersey and regularly on site in New York City, producing
          activations, premieres and monthly content on location. It does not list an NYC street
          address. See the New York City page for public NYC work and logistics.
        </P>
        <P>
          Read about{' '}
          <A href="/nyc-video-production">
            New York City social-first content and video production
          </A>{' '}
          or <A href="/new-jersey-video-production">video production in New Jersey</A>, and see{' '}
          <A href="/work">recent premieres and activations</A>.
        </P>
      </Section>

      <FaqList faqs={FAQS} heading="Social-first content FAQ" />

      <Cta>
        Want social-first content for your brand?{' '}
        <A href="/contact">Tell us your platforms, cadence and approval process</A> and we will
        scope a program.
      </Cta>

      <LastUpdated date={PAGES[PATH].updated!} />
    </>
  );
}
