// Case study · Algomi (layout 7).
// Texto, alts, captions y labels: Drive _Portfolio/04 Algomi/case-study.md
// (versión final 04/12), palabra por palabra. Composición y copy final: Figma
// Library CV & Portfolio, 🧪 Graphic elements → 04 Algomi → Case study · página
// completa (Desktop 1525:6465 · Tablet 1543:8275 · Mobile 1543:9534). Donde Figma
// y el texto no coinciden, manda Figma: los títulos de los captions van sin el
// punto final que llevan en case-study.md.
// Proporción de las figuras (04/12, Carol): 3:2 en las parejas apaisadas
// (contextual inquiry, heurísticas, UX plan, paper prototypes) para que no
// salgan bandas grises arriba y abajo; 4:3 en el resto, como en Figma.
// Heurísticas, UX plan y paper prototypes miden ~1,44 y dejan un filo gris a los
// lados: van en cover (recorta 2-3 % por lado solo en la página) hasta que Carol
// las re-exporte a 3:2; entonces vuelven a contain.
import { useEffect } from 'react';
import { Hero, Paragraph, List } from 'cs-design-system';
import { SiteNavigation, SiteFooter } from '../components/SiteChrome.jsx';
import {
  ArticleHeader, BackBar, ArticleContent, ArticleSection, BodyText,
  ImageFigure, VideoFigure, FigurePair, CardFlow, ResponsiveImageFigure,
} from '../components/Article.jsx';
import { href } from '../router.js';

import heroPill from '../assets/case-studies/algomi/hero-pill-pop-out-algomi.webp';
import inquirySketch from '../assets/case-studies/algomi/contextual-inquiry-sketch.webp';
import tradingFloor from '../assets/case-studies/algomi/trading-floor.webp';
import heuristicInquiry from '../assets/case-studies/algomi/heuristic-evaluation-inquiry-landscape.webp';
import heuristicDealer from '../assets/case-studies/algomi/heuristic-evaluation-dealer-landscape.webp';
import uxPlanTactics from '../assets/case-studies/algomi/ux-plan-tactics.webp';
import uxPlanStrategy from '../assets/case-studies/algomi/ux-plan-strategy.webp';
import paperLauncher from '../assets/case-studies/algomi/paper-prototype-workspaces-launcher.webp';
import paperList from '../assets/case-studies/algomi/paper-prototype-workspaces-list.webp';
import concept1 from '../assets/case-studies/algomi/concept-1-menu-and-tabs.webp';
import concept2 from '../assets/case-studies/algomi/concept-2-sidebar-menu.webp';
import concept3Grid from '../assets/case-studies/algomi/concept-3-grid-view.webp';
import concept3Hex from '../assets/case-studies/algomi/concept-3-hex-view.webp';
import videoHybridNav from '../assets/case-studies/algomi/video-final-hybrid-navigation.mp4';
import posterHybridNav from '../assets/case-studies/algomi/video-final-hybrid-navigation-poster.webp';
// El vídeo no tiene sonido (1280×720, 39 s, sin pista de audio). La pista de
// subtítulos describe lo que pasa en pantalla, escena a escena: vista hexagonal,
// filtro de búsqueda, panel de notificaciones y Settings (04/12, Carol).
import hybridNavVtt from '../assets/case-studies/algomi/video-final-hybrid-navigation.vtt?url';
import abTestA from '../assets/case-studies/algomi/ab-test-a-pagination.webp';
import abTestB from '../assets/case-studies/algomi/ab-test-b-infinite-scroll.webp';
// Before / After: un archivo por dispositivo (Desktop 16:9, Tablet y Mobile 1:1).
import beforeAfter from '../assets/case-studies/algomi/before-after-cloud-migration.webp';
import beforeAfterTablet from '../assets/case-studies/algomi/before-after-cloud-migration-tablet.webp';

const TITLE = 'Algomi';

// From heuristic to UX plan (Figma: Case study · bloques). Badge Negative =
// hallazgo, Neutral = táctica, Emphasis = estrategia. "No tactic" va en Neutral,
// no en Disabled como en Figma: el texto de Disabled no llega al contraste AA y
// aquí es información, no un control inactivo (decisión de Carol, 04/12).
const HEURISTIC_COLUMNS = ['Heuristic finding', 'Tactic · quick win', 'Strategy · long term'];
const HEURISTIC_ROWS = [
  [
    { variant: 'negative', badge: 'Visibility of system status', title: 'Sales coverage hidden in the dealer landscape', text: 'Users switched to the chat to check whether a salesperson was available.' },
    { variant: 'neutral', badge: 'T.02 · Tactic', title: 'Static data placeholder', text: 'Space in the inquiry landscape for static data, plus a review of system messages (T.03).' },
    { variant: 'emphasis', badge: 'S.06.05 · Strategy', title: 'New Hex component + static data', text: 'A new hexagon carrying static data, inquiry state and currency.' },
  ],
  [
    { variant: 'negative', badge: 'User control and freedom', title: 'Deleting all inquiries took one click', text: 'No double confirmation and no undo in case of mistake.' },
    { variant: 'neutral', badge: 'T.09 · Tactic', title: 'Double confirmation message', text: 'A confirmation step before deleting one or all inquiries.' },
    { variant: 'emphasis', badge: 'S.06.06 · Strategy', title: 'System messages', text: 'System feedback for every action: information, confirmation, warning and error messages.' },
  ],
  [
    { variant: 'negative', badge: 'Recognition rather than recall', title: 'Components had no title', text: 'Users had to remember which panel they were in and what it was for.' },
    { variant: 'neutral', badge: 'T.10 · Tactic', title: 'Area title', text: 'A title area in every component, with a button to close it.' },
    { variant: 'emphasis', badge: 'S.06.04 · Strategy', title: 'Grid and components', text: 'Interaction and navigation patterns for all components, built as a UI component library.' },
  ],
  [
    { variant: 'negative', badge: 'Flexibility and efficiency of use', title: 'Expert traders depended on the mouse', text: 'Frequent actions had no accelerators.' },
    { variant: 'neutral', badge: 'No tactic', title: 'Straight to strategy', text: 'Too structural for a quick win.' },
    { variant: 'emphasis', badge: 'S.07 · Strategy', title: 'Keyboard shortcuts', text: 'Shortcuts for frequent actions, reducing expert users’ dependency on the mouse.' },
  ],
];

// Punto de lista con el arranque en negrita, como en Figma.
const lead = (bold, rest) => <><strong>{bold}</strong>{rest}</>;

export default function Algomi() {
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
          title={`${TITLE} — Institutional trading interface`}
          shape="pill"
          popOut
          backdrop="primary"
          image={{ src: heroPill }}
        >
          <Paragraph size="24">Designing navigation and data structures for a trading interface used to explore complex institutional bond markets.</Paragraph>
        </Hero>
      </ArticleHeader>

      <ArticleContent>
        <ArticleSection
          title="Overview"
          text={<>
            <BodyText>Algomi was undergoing a full strategic transformation: moving from legacy Flex-based tools to a scalable cloud ecosystem and redefining how corporate bond traders accessed liquidity intelligence.</BodyText>
            <BodyText>The company invested in cloud migration to solve integration challenges with their on-premise system. My role was to support the UX during this technical transition while maintaining familiar workflows for existing users.</BodyText>
            <BodyText>I contributed to heuristic analysis and usability testing, created wireframes and prototypes, and collaborated with teams to ensure the platform remained intuitive during and after the cloud migration.</BodyText>
          </>}
        />

        <ArticleSection
          title="My Role & Responsibilities"
          text={<>
            <BodyText>As a UX Designer, I collaborated closely with business analysts and Agile development teams. My work included:</BodyText>
            <List size="lg" items={[
              'Conducting heuristic evaluations across existing fixed income trading workflows to identify usability issues before migration.',
              'Creating wireframes and prototypes for the redesigned platform, balancing familiar interactions with new cloud-enabled capabilities.',
              'Facilitating user testing sessions to validate design decisions throughout the migration process.',
              'Defining the UX Strategy plan to guide the migration from on-premise to cloud while minimising disruption.',
              'Collaborating closely with development teams to understand technical constraints and opportunities the cloud migration provided.',
              'Creating low and mid-fidelity prototypes to validate new interaction models before committing to development.',
              'Documenting patterns and specifications for the development team to implement consistently.',
              'Supporting the evolution of a scalable UX in the form of reusable patterns and design system foundations.',
              'Collaborating in Agile ceremonies, aligning UX decisions with technical constraints and future scalability.',
            ]} />
          </>}
        />

        <ArticleSection
          title="The challenge"
          text={<>
            <BodyText>Algomi’s challenge wasn’t just usability: it was integration.</BodyText>
            <BodyText><strong>Why Algomi invested in cloud migration:</strong></BodyText>
            <List size="lg" items={[
              'Integrating new data providers was slow and resource-intensive.',
              'Limited server capacity prevented real-time updates and advanced features.',
              'High infrastructure costs and maintenance overhead.',
              'Traders needed faster access to multi-source bond data.',
            ]} />
            <BodyText><strong>The UX challenge during migration:</strong></BodyText>
            <List size="lg" items={[
              'Users with established workflows and muscle memory on the legacy system.',
              'Risk of disruption during the transition to cloud infrastructure.',
              'Need to maintain familiarity while taking advantage of cloud capabilities (real-time sync, better performance, scalability).',
              'Ensuring data integrity and security during the move.',
            ]} />
          </>}
        >
          <FigurePair fromTablet>
            <ImageFigure
              size="3:2"
              src={inquirySketch}
              alt="Hand-drawn sketch of a trader’s desk: several screens with charts and tables, a phone, a calendar and a news feed around the trader."
              title="User Research: Contextual Inquiry Sketches"
              description="Early research sketches documenting trader workflows and pain points during contextual inquiry sessions."
            />
            <ImageFigure
              size="3:2"
              src={tradingFloor}
              alt="A trading floor with brokers working in front of rows of monitors full of market charts."
              title="Brokers in their context"
              description="These observations informed which workflows to preserve during cloud migration."
            />
          </FigurePair>
        </ArticleSection>

        <ArticleSection title="Strategy & Approach">
          <ArticleSection
            level={3}
            title="Research & Heuristic analysis"
            text={<>
              <BodyText>I began with heuristic evaluations and user research to understand current workflows and pain points. This helped identify which parts of the experience should remain stable during migration and where cloud capabilities could improve the user experience.</BodyText>
              <List size="lg" items={[
                'Consistency issues across navigation, grids, filters, and workflows.',
                'Data comprehension barriers.',
                'Points where traders lost time or had to manually reconcile information.',
                'Accessibility and interaction issues present in legacy Flex components.',
              ]} />
            </>}
          >
            <FigurePair fromTablet>
              <ImageFigure
                size="3:2"
                fit="cover"
                src={heuristicInquiry}
                alt="Heuristic evaluation slide, &quot;Visibility of system status&quot;: details of the inquiry landscape hexagons, with notes on colour coding, visual states and icons, and the UX solution."
                title="Heuristic Evaluation: Usability Issues Identified"
                description="Sample findings from heuristic analysis of the legacy on-premise platform."
              />
              <ImageFigure
                size="3:2"
                fit="cover"
                src={heuristicDealer}
                alt="Heuristic evaluation slide, &quot;Visibility of system status&quot;: two captures of the dealer landscape with notes on discoverability, sales coverage and system messages, and the UX solution."
                title="Visibility of system status · Dealer landscape"
                description="These evaluations across multiple screens identified critical usability gaps and informed the tactical and strategic UX plan for cloud migration."
              />
            </FigurePair>
          </ArticleSection>

          <ArticleSection
            level={3}
            title="UX Strategy plan"
            text={<>
              <BodyText>Based on research insights and technical requirements for the cloud migration, I helped define the UX strategy.</BodyText>
              <BodyText>The goal was to preserve familiar workflows while progressively introducing cloud-enabled improvements.</BodyText>
              <BodyText>Working closely with product and engineering, we prioritised features that would leverage cloud advantages (real-time data, better performance, easier integrations) without overwhelming users with change.</BodyText>
            </>}
          >
            {/* From heuristic to UX plan: componentes, no una imagen. Títulos de tarjeta h4. */}
            <CardFlow columns={HEURISTIC_COLUMNS} rows={HEURISTIC_ROWS} level={4} />
            <FigurePair fromTablet>
              <ImageFigure
                size="3:2"
                fit="cover"
                src={uxPlanTactics}
                alt="&quot;UX Plan – Tactics&quot; table with IDs T.01 to T.06: activity, section, detail, deliverables and people involved."
                title="UX Strategy: Tactical Roadmap"
                description="Quick tactical wins defined from the heuristic findings."
              />
              <ImageFigure
                size="3:2"
                fit="cover"
                src={uxPlanStrategy}
                alt="&quot;UX Plan – Strategy&quot; table with IDs S.01 to S.06.01: user research, ideation workshop, bond detail, journeys, UX design solution and high-level architecture."
                title="UX Strategy: Strategic Roadmap"
                description="Long-term strategic improvements for the cloud migration."
              />
            </FigurePair>
          </ArticleSection>

          <ArticleSection
            level={3}
            title="Ideation & Co-creation"
            text={<>
              <BodyText>Working with traders, product teams and engineers, we co-created new flows and screens to explore solutions that balanced migration requirements with user needs.</BodyText>
              <List size="lg" items={[
                'Sketched concepts and facilitated discussions around key workflows.',
                'Integrated feedback from cross-functional teams (engineering, product, compliance).',
                'Explored navigation patterns that could scale with the cloud platform’s expanded data capacity.',
                'Created 3 lo-fi prototypes to validate concepts before high-fidelity design.',
              ]} />
            </>}
          >
            <FigurePair fromTablet>
              <ImageFigure
                size="3:2"
                fit="cover"
                src={paperLauncher}
                alt="Pencil sketch of a workspaces launcher: a list of saved workspaces with checkboxes, next to two table layouts."
                title="Paper prototypes · Workspaces launcher"
                description="Sketched concepts used to discuss key workflows with the team."
              />
              <ImageFigure
                size="3:2"
                fit="cover"
                src={paperList}
                alt="Pencil sketch of a workspaces list with rows, checkboxes and two buttons at the bottom."
                title="Paper prototypes · Workspaces list"
                description="Lo-fi sketches explored before the clickable prototypes."
              />
            </FigurePair>
            <FigurePair fromTablet>
              <ImageFigure
                size="4:3"
                src={concept1}
                alt="Wireframe of the inquiry landscape with a top menu and tabs above a long table of inquiries."
                title="Concept 1"
                description="Menu combined with tabs for filtering."
              />
              <ImageFigure
                size="4:3"
                src={concept2}
                alt="Wireframe with a left sidebar of icons and a table of live inquiries filling the rest of the screen."
                title="Concept 2"
                description="Sidebar menu with full work area available for data."
              />
            </FigurePair>
            <FigurePair fromTablet>
              <ImageFigure
                size="4:3"
                src={concept3Grid}
                alt="Wireframe with a top search bar and a labelled left menu, showing live inquiries as a table."
                title="Concept 3 · Grid view"
                description="Top and side bar menu combination on Grid view."
              />
              <ImageFigure
                size="4:3"
                src={concept3Hex}
                alt="The same layout showing live and missed inquiries as rows of hexagons."
                title="Concept 3 · Hex view"
                description="Top and side bar menu combination on Hex view."
              />
            </FigurePair>
            <VideoFigure
              playback="click"
              src={videoHybridNav}
              poster={posterHybridNav}
              captionsSrc={hybridNavVtt}
              label="Video prototype of Algomi’s final hybrid navigation: hexagon view, notifications panel and settings."
              title="Algomi’s final hybrid navigation"
              description="Video prototype."
            />
          </ArticleSection>

          <ArticleSection
            level={3}
            title="Prototyping & Validation"
            text={<>
              <BodyText>I produced low-fidelity prototypes for:</BodyText>
              <List size="lg" items={[
                'The new information architecture.',
                'Updated table interaction patterns.',
                'Visual hierarchy for high-density data.',
                'Navigation and filtering flows.',
                'Early HTML5 components based on the future GUI library.',
              ]} />
              <BodyText>These quick iterations helped the teams de-risk development and achieve faster alignment.</BodyText>
            </>}
          >
            <FigurePair fromTablet>
              <ImageFigure
                size="4:3"
                src={abTestA}
                alt="Liquidity Finder wireframe with search filters and a results table split into pages, with First, Page and Last controls."
                title="A/B Test · A: Pagination"
                description="Pagination was preferred for specific searches."
              />
              <ImageFigure
                size="4:3"
                src={abTestB}
                alt="Liquidity Finder wireframe with 500 results in one continuous scrolling table and a bar of actions for the selected rows."
                title="A/B Test · B: Infinite Scroll"
                description="Infinite scroll performed better for exploratory tasks on large bond datasets."
              />
            </FigurePair>
          </ArticleSection>
        </ArticleSection>

        <ArticleSection
          title="Solution"
          text={<>
            <BodyText>The redesigned platform leveraged cloud infrastructure to deliver a more unified, performant, and scalable experience:</BodyText>
            <List size="lg" items={[
              'A cross-product IA that consolidated multiple tools (Honeycomb, Ham, Synchronicity, Cube, Six) under one mental model.',
              'Unified dashboard aggregating multi-source bond data with improved performance enabled by cloud architecture.',
              'Faster, more accurate search and filtering by leveraging cloud processing power.',
              'Real-time data updates supported by cloud infrastructure (replacing slower manual sync processes).',
              'Streamlined integration workflows: cloud backend significantly reduced the time required to connect new data sources.',
              'Scalable architecture built on cloud services to support future data growth and new product capabilities.',
            ]} />
          </>}
        />

        <ArticleSection
          title="Impact"
          text={<>
            <BodyText>Although the transformation was phased over time, the immediate impact included:</BodyText>
            <List size="lg" items={[
              'Reduced UX debt across Agile teams by providing clear standards and reusable patterns.',
              'Improved consistency: different product teams aligned under the same interaction principles.',
              'Faster time-to-development thanks to shared IA and component foundations.',
              'Higher user clarity when interpreting market data and liquidity signals.',
              'Improved discoverability of dealer axes → reduced lookup time.',
              'Unified IA reduced onboarding time for new salespeople.',
              'A scalable UX architecture that supported Algomi’s transition into a SaaS-ready, cohesive product ecosystem.',
            ]} />
          </>}
        >
          <ResponsiveImageFigure
            desktop={{ src: beforeAfter, size: '16:9' }}
            stacked={{ src: beforeAfterTablet, size: '1:1' }}
            alt="Before and after the cloud migration. Before, on premise: six limited data sources, manual integration, weeks of effort to onboard new sources, limited capacity, high operational cost. After, cloud platform: unlimited data sources, automated API connections, data sources integrated in days, streamlined workflows, reduced operational cost."
            title="Before / After: Cloud migration"
          />
        </ArticleSection>

        <ArticleSection
          title="Learnings"
          text={<>
            <BodyText>Working within fast-paced financial environments highlighted key takeaways:</BodyText>
            <List size="lg" items={[
              lead('On cloud migration UX:', ' Balancing technical transformation with user familiarity is challenging. Users care about improvements they can feel (speed, reliability) more than technical details. Maintaining known workflows while gradually introducing new capabilities helped reduce resistance to change.'),
              lead('On cross-functional collaboration:', ' Working closely with cloud architects and engineers helped me understand technical constraints and turn them into design opportunities. Learning to speak their language improved collaboration.'),
              lead('What I’d do differently:', ' In enterprise products with complex compliance requirements, I’d involve legal and security stakeholders earlier in the design process. Some design decisions had to be revisited due to regulatory considerations.'),
              lead('Skills developed:', ' Understanding cloud architecture basics, designing for platform migrations, working within enterprise constraints, fixed income domain knowledge.'),
            ]} />
            <BodyText lead="Note:">Due to company restructuring (20% layoffs), I was not involved in the final implementation phases. This case study reflects work completed during my time on the project.</BodyText>
          </>}
        />
      </ArticleContent>

      <SiteFooter />
    </>
  );
}
