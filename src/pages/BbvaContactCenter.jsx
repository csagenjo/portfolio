// Case study · BBVA Contact Center (layout 7).
// Texto, alts, captions y labels: Drive _Portfolio/02 BBVA Contact Center/
// Figuras case study/case-study.md (versión final 01/12), palabra por palabra.
// Composición: Figma Library CV & Portfolio, 🧪 Graphic elements → 02 BBVA Contact
// Center → Case study · página completa (Desktop 1452:3372 · Tablet 1453:3801 ·
// Mobile 1454:4199).
import { useEffect, useId } from 'react';
import {
  Hero, Paragraph, Headline, List, Card, Image, BadgeHighlight, DescriptionList, DescriptionListItem,
} from 'cs-design-system';
import { SiteNavigation, SiteFooter } from '../components/SiteChrome.jsx';
import {
  ArticleHeader, BackBar, ArticleContent, ArticleHighlights, ArticleSection, BodyText,
  ImageFigure, VideoFigure, FigurePair, CardGrid, IconCard,
} from '../components/Article.jsx';
import { href } from '../router.js';

import heroPill from '../assets/case-studies/bbva-contact-center/hero-pill-pop-out-bbva-contact-center.webp';
import usersGestores from '../assets/case-studies/bbva-contact-center/users-gestores-bbva-contigo.webp';
import usersAgents from '../assets/case-studies/bbva-contact-center/users-contact-center-agents.webp';
import sketchChallenge from '../assets/case-studies/bbva-contact-center/sketch-the-challenge.webp';
import sketchTarget from '../assets/case-studies/bbva-contact-center/sketch-the-target-workspace.webp';
import workshop from '../assets/case-studies/bbva-contact-center/design-thinking-workshop.webp';
import figOutgoingCall from '../assets/case-studies/bbva-contact-center/figure-outgoing-call-in-progress.webp';
import figDirectTransfer from '../assets/case-studies/bbva-contact-center/figure-direct-transfer-during-a-call.webp';
import videoTransfer from '../assets/case-studies/bbva-contact-center/video-consultative-transfer.mp4';
import posterTransfer from '../assets/case-studies/bbva-contact-center/video-consultative-transfer-poster.webp';
import videoIncoming from '../assets/case-studies/bbva-contact-center/video-incoming-call.mp4';
import posterIncoming from '../assets/case-studies/bbva-contact-center/video-incoming-call-poster.webp';
// Los dos prototipos no tienen sonido (sin pista de audio): no hay nada que
// subtitular. Video con playback="click" exige captionsSrc, así que llevan una
// pista vacía (solo la cabecera WEBVTT).
import noSpeechVtt from '../assets/case-studies/bbva-contact-center/video-no-speech.vtt?url';
import beforeCustomer from '../assets/case-studies/bbva-contact-center/before-customer-overall-position.webp';
import beforePending from '../assets/case-studies/bbva-contact-center/before-pending-tasks.webp';
import beforeManagement from '../assets/case-studies/bbva-contact-center/before-management-app.webp';
import beforeNacar from '../assets/case-studies/bbva-contact-center/before-nacar-desktop.webp';
import afterMag from '../assets/case-studies/bbva-contact-center/after-mag-portal.webp';

const TITLE = 'BBVA Contact Center';

const HIGHLIGHTS = [
  { title: '8+ tools in one', text: 'consolidated into a single agent workspace' },
  { title: 'Cloud CTI', text: 'cloud-based telephony that enabled remote operations' },
  { title: 'Two teams, one experience', text: 'unified across Contact Center & Contigo Team' },
  { title: 'End-to-end redesign', text: 'of calls, transfers and workflows' },
];

const JOURNEY = [
  { icon: 'monitor', text: 'From fragmented tools to', title: 'Unified desktop' },
  { icon: 'users', text: 'From siloed channels to', title: '360° customer view' },
  { icon: 'cloud', text: 'From on-prem constraints to', title: 'Cloud telephony' },
  { icon: 'wifi', text: 'From in-office workflows to', title: 'Remote-enabled ecosystem' },
];

const BEFORE = {
  badge: 'Before',
  variant: 'negative',
  icon: 'triangle-alert',
  title: 'Fragmented chaos',
  text: 'Disconnected tools, scattered information, high stress',
  screens: [
    [
      { src: beforeCustomer, alt: 'Old customer overview screen, dense with tables and tabs.' },
      { src: beforePending, alt: 'Old pending tasks list, a long table of processes.' },
    ],
    [
      { src: beforeManagement, alt: 'Old management app without an aggregated view of the customer.' },
      { src: beforeNacar, alt: 'Old Nacar intranet desktop with long drop-down menus.' },
    ],
  ],
  points: [
    'Multiple screens and applications',
    'Customer data repeated across tools',
    'On-premise telephony only',
    'Manual data reconciliation',
  ],
  impact: [
    ['Cognitive load', 'High'],
    ['Onboarding time', 'Slow'],
    ['Agent stress', 'Elevated'],
    ['Remote work', 'Impossible'],
  ],
};

const AFTER = {
  badge: 'After',
  variant: 'positive',
  icon: 'circle-check',
  title: 'Unified solution',
  text: 'Single workspace, integrated tools, streamlined workflow',
  screens: [
    [{ src: afterMag, alt: 'The new MAG portal with the telephony palette integrated on the right.' }],
  ],
  points: [
    'Single cloud-ready workspace',
    'Integrated telephony and context',
    'Streamlined workflows',
    'CTI and security compliant',
  ],
  impact: [
    ['Cognitive load', 'Reduced'],
    ['Onboarding time', 'Faster'],
    ['Agent stress', 'Reduced'],
    ['Remote work', 'Enabled'],
  ],
};

/**
 * Antes / Después: Card Basic con badgeHighlight (sin icono) → Headline md (h3) →
 * Paragraph 16 → capturas 4:3 contain sin caption → Unordered List → Headline xs
 * "Impact" (h4) → Description List con un badge por fila (Negative + triangle-alert,
 * Positive + circle-check). Sin divider entre la lista y Impact.
 */
function CompareCard({ badge, variant, icon, title, text, screens, points, impact }) {
  const id = useId();
  return (
    <Card as="article" aria-labelledby={id}>
      <div className="article-compare__content">
        <BadgeHighlight variant={variant} label={badge} />
        <Headline level={3} size="md" id={id}>{title}</Headline>
        <Paragraph size="16">{text}</Paragraph>
        {screens.map((row) => (
          <div key={row[0].src} className={row.length > 1 ? 'article-compare__row' : undefined}>
            {row.map((s) => (
              <Image key={s.src} size="4:3" fit="contain" expandable src={s.src} alt={s.alt} title={title} />
            ))}
          </div>
        ))}
        <List size="md" items={points} />
        <Headline level={4} size="xs">Impact</Headline>
        <DescriptionList>
          {impact.map(([label, value]) => (
            <DescriptionListItem key={label} label={label}>
              <BadgeHighlight variant={variant} icon={icon} label={value} />
            </DescriptionListItem>
          ))}
        </DescriptionList>
      </div>
    </Card>
  );
}

export default function BbvaContactCenter() {
  useEffect(() => {
    const previous = document.title;
    document.title = `${TITLE} · Carol Sánchez Agenjo`;
    return () => { document.title = previous; };
  }, []);

  return (
    <>
      <SiteNavigation />
      <ArticleHeader>
        <BackBar href={href('', '#portfolio')}>Back to portfolio</BackBar>
        {/* Como en Figma: sin eyebrow; título = la línea H1 de case-study.md y
            Content = el subtítulo (Paragraph 24). Shape Media Pill pop out, Primary. */}
        <Hero
          title={`${TITLE} — Agent workspace`}
          shape="pill"
          popOut
          backdrop="primary"
          image={{ src: heroPill }}
        >
          <Paragraph size="24">Designed a unified agent workspace for BBVA’s contact center, consolidating fragmented telephony, CRM and operational tools into a cloud-ready system.</Paragraph>
        </Hero>
      </ArticleHeader>

      <ArticleContent>
        <ArticleHighlights title="Quick summary" items={HIGHLIGHTS} />

        <ArticleSection
          title="Overview"
          text={<>
            <BodyText>BBVA customer support operated across fragmented tools used by external agents and internal “Gestores Contigo”.</BodyText>
            <BodyText>This fragmentation led to inconsistent experiences, high cognitive load and inefficient workflows across teams.</BodyText>
          </>}
        />

        <ArticleSection
          title="My Role & Responsibilities"
          text={<>
            <BodyText>As Senior Product Designer, I led the UX definition of BBVA’s Telephony Interaction Console.</BodyText>
            <BodyText lead="Interaction model:">shaped the interaction model for a unified agent workspace used across Contact Center and BBVA Contigo teams.</BodyText>
            <BodyText lead="Field research:">shadowed agents in 3 contact centers and analysed their workflows.</BodyText>
            <BodyText lead="Cross-team alignment:">worked closely with product, engineering and CTI architects.</BodyText>
            <BodyText lead="From requirements to solution:">aligned user needs, technical constraints and business requirements into a scalable, cloud-ready solution.</BodyText>
          </>}
        />

        <ArticleSection
          title="The challenge"
          layout="stacked"
          text={<BodyText>Design a unified workspace that enables seamless collaboration between external contact center agents and internal BBVA teams while ensuring secure, scalable and efficient customer service operations.</BodyText>}
          media={[
            <ImageFigure
              key="gestores"
              src={usersGestores}
              alt="A BBVA Contigo manager points at a desktop screen, next to a slide that describes the team: telephone support managers assigned to the mass-market segment."
              title="Gestores BBVA Contigo."
              description="Phone-based managers assigned to the mass-market segment."
            />,
            <ImageFigure
              key="agents"
              src={usersAgents}
              alt="An open-plan contact center with rows of desks, next to a slide that describes the team of phone advisers for Gestores BBVA Contigo and Línea BBVA."
              title="Contact center agents."
              description="Phone advisers supporting Gestores BBVA Contigo and Línea BBVA."
            />,
          ]}
        >
          <FigurePair>
            <ImageFigure
              size="3:2"
              src={sketchChallenge}
              alt={'Hand-drawn sketch: today\'s digital workplace goes from a home page to levels and details; below, "And this is our challenge": MAG and Salesforce as separate tools, and an agent handling many queries at once.'}
              title="Sketch · The challenge."
              description="Today’s workspace, with MAG and Salesforce as separate tools."
            />
            <ImageFigure
              size="3:2"
              src={sketchTarget}
              alt="Hand-drawn sketch of one screen: tabs for MAG, queries and Salesforce on top, the customer record in the centre, a phone dock on the right, a toast notification and the agent with headphones in front."
              title="Sketch · The target workspace."
              description="One screen around the agent, with the telephony palette always at hand."
            />
          </FigurePair>
        </ArticleSection>

        <ArticleSection title="Transformation journey" subtitle="Modernising BBVA’s contact center infrastructure">
          <CardGrid>
            {JOURNEY.map((j) => <IconCard key={j.title} {...j} />)}
          </CardGrid>
        </ArticleSection>

        <ArticleSection
          title="Strategy & Approach"
          layout="split-left"
          text={<>
            <BodyText lead="Co-creation first:">the project started with design thinking sessions with business areas, agents and technical teams.</BodyText>
            <BodyText lead="Two scenarios:">we worked on a tactical scenario and a more futuristic one.</BodyText>
            <BodyText lead="Field research:">3 contact centers and 20+ agents, shadowing real customer calls and analysing workflows.</BodyText>
            <BodyText lead="Unified workspace model:">a single modular desktop integrating CRM, telephony and operational tools.</BodyText>
            <BodyText lead="Real-time communication layer:">embedded CTI with an always-on dock for notifications, calls and task visibility.</BodyText>
          </>}
          media={
            <ImageFigure
              size="3:2"
              src={workshop}
              alt="Stakeholders co-creating in a workshop, standing in front of a wall covered with sticky notes."
              title="Design thinking workshop."
              description="Co-creation session with business areas, agents and technical teams."
            />
          }
        />

        <ArticleSection
          title="Key Design Decisions"
          layout="stacked"
          text={<List size="lg" items={[
            'Designed role-based workflows for contact center agents and office managers',
            'Embedded CTI into in-flow interactions to reduce context switching',
            'Prioritised a cloud-first architecture for remote-ready operations',
            'Designed a persistent dock as system-wide interaction layer',
            'Defined interaction patterns for call handling, transfer and escalation flows',
          ]} />}
          media={[
            <ImageFigure
              key="outgoing"
              size="4:3"
              src={figOutgoingCall}
              alt="The MAG desktop with the telephony palette open on the right, showing an outgoing call in progress with the customer's name, tax ID and group."
              title="Outgoing call in progress."
              description="The CTI palette sits over the manager’s desktop, with the customer’s details at hand."
            />,
            <ImageFigure
              key="transfer"
              size="4:3"
              src={figDirectTransfer}
              alt="The MAG desktop with the telephony palette open on the right, showing a direct transfer: a search box for a colleague and a list of results."
              title="Direct transfer during a call."
              description="The agent searches for a colleague and transfers the call without leaving the palette."
            />,
          ]}
        >
          <Headline level={3} size="lg">Interactive video prototypes</Headline>
          <FigurePair>
            <VideoFigure
              playback="click"
              src={videoTransfer}
              poster={posterTransfer}
              captionsSrc={noSpeechVtt}
              label="Low-fidelity prototype of a consultative transfer during an ongoing customer call."
              title="Consultative transfer within customer ongoing call."
              description="Video of a LoFi prototype"
            />
            <VideoFigure
              playback="click"
              src={videoIncoming}
              poster={posterIncoming}
              captionsSrc={noSpeechVtt}
              label="High-fidelity prototype of an incoming call identified with the customer's data for Gestores Contigo."
              title="Identified incoming call for ‘Gestores contigo’."
              description="Video of a HiFi prototype"
            />
          </FigurePair>
        </ArticleSection>

        <ArticleSection
          title="Solution & Impact"
          text={<>
            <BodyText>Delivered a unified agent workspace that reduced operational fragmentation and enabled scalable, remote-ready customer support operations across BBVA Contact Center and Contigo teams.</BodyText>
            <List size="lg" items={[
              'Consolidation of 8+ tools',
              'Remote-enabled telephony system',
              'Standardised workflows across roles',
            ]} />
          </>}
        >
          <div className="article-compare">
            <CompareCard {...BEFORE} />
            <CompareCard {...AFTER} />
          </div>
        </ArticleSection>

        <ArticleSection
          title="Learnings"
          text={<List size="lg" items={[
            'Designing for enterprise systems requires early alignment on interaction patterns, not just UI',
            'CTI systems must be treated as core interaction layers, not external integrations',
            'Role-based design is essential in multi-actor environments',
            'Field research is critical in high-complexity operational systems',
          ]} />}
        />
      </ArticleContent>

      <SiteFooter />
    </>
  );
}
