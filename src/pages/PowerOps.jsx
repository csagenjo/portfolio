// Case study · PowerOps (layout 7).
// Texto, alts, captions y labels: Drive _Portfolio/03 PowerOps/case-study.md
// (versión 02/12), palabra por palabra. Composición y copy final: Figma Library
// CV & Portfolio, 🧪 Graphic elements → 03 PowerOps → Case study · página completa
// (Desktop 1475:4663 · Tablet 1496:5621 · Mobile 1496:6413). Donde Figma y el
// texto no coinciden, manda Figma (negritas, orden de figuras, testimonial).
import { useEffect } from 'react';
import { Hero, Paragraph, List } from 'cs-design-system';
import { SiteNavigation, SiteFooter } from '../components/SiteChrome.jsx';
import {
  ArticleHeader, BackBar, ArticleContent, ArticleHighlights, ArticleSection, BodyText,
  ImageFigure, VideoFigure, FigurePair, CardGrid, JourneyCard, StatsFigure,
} from '../components/Article.jsx';
import { href } from '../router.js';

import heroPill from '../assets/case-studies/powerops/hero-pill-pop-out-powerops.webp';
import screenProfile5 from '../assets/case-studies/powerops/screen-profile-5.webp';
import stakeholdersMap from '../assets/case-studies/powerops/stakeholders-map.webp';
import discussionGuides from '../assets/case-studies/powerops/interview-discussion-guides.webp';
import uiBoard from '../assets/case-studies/powerops/powerops-ui-board.webp';
import uxWayOfWorking from '../assets/case-studies/powerops/ux-way-of-working.webp';
import toolkitCover from '../assets/case-studies/powerops/powerops-toolkit-cover.webp';
import layoutTemplates from '../assets/case-studies/powerops/layout-templates.webp';
import rocioLopez from '../assets/case-studies/powerops/rocio-lopez-ing-cio.webp';
import videoNavProposals from '../assets/case-studies/powerops/video-navigation-proposals.mp4';
import posterNavProposals from '../assets/case-studies/powerops/video-navigation-proposals-poster.webp';
import videoMainNav from '../assets/case-studies/powerops/video-main-navigation.mp4';
import posterMainNav from '../assets/case-studies/powerops/video-main-navigation-poster.webp';
// Los dos vídeos no tienen sonido (sin pista de audio; los textos van quemados
// en la imagen): no hay nada que subtitular. Video con playback="click" exige
// captionsSrc, así que llevan una pista vacía (solo la cabecera WEBVTT).
import noSpeechVtt from '../assets/case-studies/powerops/video-no-speech.vtt?url';

const TITLE = 'PowerOps';

const SNAPSHOT = [
  { title: 'Users', text: 'Operational teams across 5 ING business units; product, engineering, and business stakeholders' },
  { title: 'Core objects', text: 'Workflows, tasks, operational processes, design system components (PowerOps Toolkit)' },
  { title: 'Key flows', text: 'Cross-team workflow execution, task management, product decision-making, design-to-engineering handoff' },
  { title: 'Constraints', text: 'Legacy system migration, fragmented team ownership, scalability across 5 business units, autonomous team operation' },
];

const JOURNEY = [
  { icon: 'rocket', date: 'Mar 2020', title: 'Pandemic Launch', text: 'Reverse Engineering & Research (all remote)' },
  { icon: 'triangle-alert', date: 'Nov 2020 – Mar 2021', title: 'Organisational Crisis & Recovery', text: 'Navigating critical organisational challenges and rebuilding foundation' },
  { icon: 'lightbulb', date: '2021 – 2022', title: 'Strategic Design Decisions & MVP', text: 'Defining product strategy and building minimum viable product' },
  { icon: 'trending-up', date: '2022 – 2023', title: 'Retail Banking MVP Success', text: 'Successfully deployed MVP with measurable impact' },
  { icon: 'building', date: '2023 – 2025', title: 'Scale to 5 Business Units', text: 'Expanding platform across multiple business divisions' },
];

// Punto de lista con el arranque en negrita, como en Figma.
const lead = (bold, rest) => <><strong>{bold}</strong>{rest}</>;

const SURVEY_STATS = [
  { value: '27', label: 'participants', text: 'Remote survey' },
  { value: '73%', label: '5+ menu levels', text: 'used today in the legacy system' },
  { value: '80%', label: 'proposal B', text: 'covered their day-to-day levels' },
];

export default function PowerOps() {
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
        {/* Como en Figma: sin eyebrow ni actions; Shape Media Pill pop out, Primary. */}
        <Hero
          title={`${TITLE} — Operational system for complex workflows`}
          shape="pill"
          popOut
          backdrop="primary"
          image={{ src: heroPill }}
        >
          <Paragraph size="24">Turning fragmented banking operations into a unified, scalable system used across 5 business units.</Paragraph>
        </Hero>
      </ArticleHeader>

      <ArticleContent>
        <ArticleHighlights title="System snapshot" items={SNAPSHOT} stackOnMobile />

        <ArticleSection
          title="Overview"
          text={<>
            <BodyText>PowerOps is ING&apos;s internal operations platform. I transformed a fragmented MVP used by just 2 business units, into a coherent system adopted across 5 business units.</BodyText>
            <BodyText>The work spanned end-to-end redesign during a complex technical migration, across teams with fragmented ownership, misaligned workflows, and limited shared knowledge.</BodyText>
            <BodyText lead="The starting point:">a system so dependent on tacit knowledge that it was creating daily errors, blocking the migration, and making remote work nearly impossible.</BodyText>
          </>}
        />

        <ArticleSection
          title="Transformation journey: from crisis to scale"
          subtitle="A phased roadmap showing how the product evolved from isolated tools to a unified, scalable operations platform."
        >
          <CardGrid columns={5}>
            {JOURNEY.map((j) => <JourneyCard key={j.title} {...j} />)}
          </CardGrid>
        </ArticleSection>

        <ArticleSection
          title="My Role & Responsibilities"
          text={<>
            <BodyText>I was the only dedicated designer on the project. My responsibilities included:</BodyText>
            <List size="lg" items={[
              lead('Conducting 20+ stakeholder interviews', ' across multiple roles and seniority levels.'),
              lead('Leading remote card sorting', ' with 20 participants to define and validate the IA.'),
              lead('Reverse-engineering legacy tools', ' to extract reusable interaction patterns.'),
              lead('Mapping the end-to-end service', ' (processes, rules, dependencies).'),
              lead('Designing flows, screens, and prototypes,', ' and running ongoing remote validations.'),
              lead('Extending ING\'s Orange Juice Design System', ' (20 organisms, 6 layout templates) to enable autonomous implementation.'),
              lead('Aligning product, business, and engineering teams', ' around shared decisions.'),
              lead('Translating technical constraints', ' into actionable product requirements.'),
            ]} />
          </>}
        />

        <ArticleSection
          title="The challenge"
          layout="split-tablet"
          text={<>
            <BodyText>The legacy system was inconsistent, unintuitive, and relied heavily on tacit knowledge. This resulted in:</BodyText>
            <List size="lg" items={[
              'Over-reliance on tacit knowledge',
              'Frequent manual errors',
              'Slow task execution',
              'Resistance to change',
              'Ambiguity regarding the technical migration',
            ]} />
            <BodyText>Teams also had different understandings of workflows, leading to misaligned expectations.</BodyText>
          </>}
          media={
            <ImageFigure
              src={screenProfile5}
              alt="Profile 5 screenshot"
              title="Screen from Profile 5"
              description="ING Spain's operations teams relied on 1980s MSDOS interfaces for daily work. These legacy systems became unusable from home, turning digital transformation into a business continuity emergency."
            />
          }
        />

        <ArticleSection
          title="Strategy & Approach"
          text={<BodyText>Instead of starting with UI, I focused on building shared clarity and evidence:</BodyText>}
        >
          <ArticleSection
            level={3}
            title="1- Strategic discovery"
            text={<List size="lg" items={[
              'Identified user needs, workflows, risks, and operational constraints.',
              'Mapped business rules and technical dependencies.',
              'Analysed existing tools to understand patterns and inconsistencies.',
              'Validated the information architecture remotely.',
            ]} />}
          >
            <FigurePair>
              <ImageFigure
                size="4:3"
                src={discussionGuides}
                alt="Interview discussion guides"
                title="Interview discussion guides"
                description="Standardised scripts for 20+ stakeholder interviews: separate frameworks for operations users vs. project stakeholders, ensuring consistent insight collection across distributed teams."
              />
              <ImageFigure
                size="3:2"
                src={stakeholdersMap}
                alt="Stakeholders map"
                title="Stakeholders map"
                description="Mapped 15+ tribes and ~20 squads to identify key decision-makers, communication frequency needs, and required information types—critical for coordinating design decisions remotely across distributed teams."
              />
            </FigurePair>
            <FigurePair>
              <VideoFigure
                playback="click"
                src={videoNavProposals}
                poster={posterNavProposals}
                captionsSrc={noSpeechVtt}
                // ❓ Label propuesto (case-study.md no trae Alt para este vídeo): a confirmar por Carol.
                label="Clickable prototypes of the As is menu and navigation proposals A, B and C."
                title="Navigation proposals"
                description="Clickable prototypes of the As is menu and proposals A, B and C, used in the navigation survey."
              />
              <StatsFigure
                stats={SURVEY_STATS}
                title="Navigation survey feedback"
                description="Remote navigation survey: 73% of participants currently used more than 5 menu levels in the legacy system, and 80% said proposal B covered the levels they use day to day."
              />
            </FigurePair>
          </ArticleSection>

          <ArticleSection
            level={3}
            title="2- Shared vision"
            layout="split-tablet"
            text={<List size="lg" items={[
              'Built a system map connecting data, processes, and operational tasks.',
              'Prioritised initiatives with business using effort vs. impact.',
              'Established a shared model for decision-making across teams.',
            ]} />}
            media={
              <ImageFigure
                size="3:2"
                src={uiBoard}
                alt="Post-it board mapping the PowerOps UI: navigation, home and search, component proposals, visual rules and operations domains."
                title="PowerOps UI board"
                description="Navigation, home and search, component proposals and visual rules on one board, next to the operations domains the platform had to cover: payments and loans."
              />
            }
          />

          <ArticleSection
            level={3}
            title="3- Continuous design & validation"
            layout="split-tablet"
            text={<List size="lg" items={[
              'Created an early clickable prototype to unify expectations.',
              'Held remote feedback loops every two weeks with operational users.',
              'Produced clear, visual documentation to align PO and engineering.',
            ]} />}
            media={
              <ImageFigure
                src={uxWayOfWorking}
                // ❓ Alt propuesto (case-study.md no trae Alt para esta figura): a confirmar por Carol.
                alt="Timeline of the UX way of working in six steps: kick-off, requirements analysis, first proposal, Q&A session with Operations users, iterated proposal and user validation."
                title="UX way of working for new features"
                description="A linear process with two design iterations, validated with Operations users."
              />
            }
          />

          <ArticleSection
            level={3}
            title="4- Establishing scalable patterns across bank-wide domains"
            layout="split"
            text={<>
              <BodyText>Over five years, I designed internal tools across almost every business area within the bank. This required shifting from designing isolated products to defining shared patterns, rules, and interaction models that could scale across domains, teams, and regulatory contexts.</BodyText>
              <BodyText>Rather than focusing on individual products, I worked on identifying shared patterns, rules, and structures that could scale across the organisation while remaining adaptable to local needs.</BodyText>
              <BodyText>A clear example of this scale is the PowerOps main navigation, which aggregates dozens of products, features, and operational flows across the bank. I collaborated on almost every area represented in this navigation, contributing to both feature design and the underlying patterns that connect them.</BodyText>
            </>}
            media={
              <VideoFigure
                playback="click"
                src={videoMainNav}
                poster={posterMainNav}
                captionsSrc={noSpeechVtt}
                label="PowerOPs Main Navigation"
                title="PowerOps Main Navigation"
                description="Video of a prototype"
              />
            }
          />
        </ArticleSection>

        <ArticleSection
          title="Key design decisions"
          layout="split"
          text={<>
            <List size="lg" items={[
              'Simplified complex tasks into clear, guided workflows.',
              'Created a consistent visual language aligned with ING design principles.',
              'Standardised flows to reduce discrepancies between operational teams.',
              'Integrated real-time system feedback to lower reliance on manuals.',
              'Introduced visual rules and validations to prevent common operational errors.',
            ]} />
            <BodyText>Extended ING&apos;s design system into a scalable toolkit (20 organisms, 6 layout templates) to enable autonomous implementation and future scalability.</BodyText>
          </>}
          media={
            <ImageFigure
              src={toolkitCover}
              alt="Toolkit figma cover"
              title="PowerOps Toolkit built for autonomy"
              description="20 organisms and 6 layouts built on ING Orange Juice DS. Decision trees and inline documentation enabled ~20 squads to implement features autonomously, eliminating the designer bottleneck"
            />
          }
        />

        <ArticleSection
          title="Solution"
          layout="stacked"
          text={<>
            <BodyText>The final solution was a cleaner, predictable system optimised for operational efficiency:</BodyText>
            <List size="lg" items={[
              'Redesigned end-to-end workflows grounded in validated architecture.',
              'A task-focused interface using consistent, reusable components.',
              'Reduced cognitive load through hierarchy, patterns, and streamlined navigation.',
              'A Design System enabling future implementations without design bottlenecks.',
              'Living documentation supporting the ongoing migration.',
            ]} />
          </>}
          media={
            <ImageFigure
              src={layoutTemplates}
              alt="6 reusable layouts templates"
              title="6 reusable layout templates"
              description="Covered 100% of business features across operations workflows. Standardised screen structures reduced development time and ensured consistency—squads could select the appropriate template and configure rather than design from scratch."
            />
          }
        />

        <ArticleSection
          title="Impact"
          text={<>
            <BodyText>Even before full deployment, the impact was evident:</BodyText>
            <List size="lg" items={[
              lead('Faster onboarding:', ' clearer workflows and IA reduced dependence on senior knowledge.'),
              'Reduced alignment overhead between product, design, and engineering thanks to shared documentation and decision criteria.',
              'Fewer blockers and smoother decision-making across teams.',
              'Stable progress after months of stalled work, supported by clearer requirements and a unified direction.',
              'Teams could continue designing autonomously using the design system and reusable assets.',
              'This project demonstrates how structured, system-level design can turn complexity into clarity.',
            ]} />
          </>}
        />

        <ArticleSection
          title="Learnings"
          text={<>
            <BodyText><strong>In complex systems, conversation is design.</strong></BodyText>
            <List size="lg" items={[
              'Shared mental models matter more than UI in the early stages.',
              'Lightweight, visual documentation accelerates delivery.',
              'Pattern extraction is essential for scalable internal tools.',
              'Leading without a design team requires communication, prioritisation, and structure.',
            ]} />
          </>}
        />

        {/* La fuente no nombra PowerOps: el texto da contexto estratégico, no es un aval directo. */}
        <ArticleSection
          title="Testimonials from Rocío López, ING CIO"
          layout="split-figure-first"
          text={<>
            <BodyText>ING CIO Rocío López outlined the bank&apos;s cloud infrastructure migration and technological transformation strategy. PowerOps was built to support this vision: ING&apos;s transformation plan targets 60% efficiency gains, and PowerOps provides the scalable operational foundation it needs, including for future AI integration.</BodyText>
            <Paragraph size="16" color="subtle">Hernández, N. (2025, 14 de octubre). ING elige Madrid para impulsar su &apos;core&apos; bancario. El Español Invertia</Paragraph>
          </>}
          media={
            <ImageFigure
              size="3:2"
              src={rocioLopez}
              alt="Testimonials from Rocio Lopez, ING CIO"
              title="Rocío López, ING CIO"
              description="El Español Invertia, 14 October 2025"
            />
          }
        />
      </ArticleContent>

      <SiteFooter />
    </>
  );
}
