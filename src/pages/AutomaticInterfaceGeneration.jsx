// Case study · Automatic interface generation (layout 7).
// Texto, alts y captions: Drive _Portfolio/05 Automatic interface generation/
// Figuras case study/case-study.md, palabra por palabra.
// Composición: Figma Library CV & Portfolio, /automatic-interface-generation
// (Desktop 1279:3841 · Tablet 1288:3533 · Mobile 1288:4171).
import { useEffect } from 'react';
import { Hero, Paragraph, Link } from 'cs-design-system';
import { SiteNavigation, SiteFooter } from '../components/SiteChrome.jsx';
import {
  ArticleHeader, BackBar, ArticleContent, AtAGlance, ArticleSection, BodyText, ImageFigure, VideoFigure,
} from '../components/Article.jsx';
import { href } from '../router.js';

import heroTokenStack from '../assets/case-studies/automatic-interface-generation/hero-pill-pop-out-token-stack.webp';
import figEndGoal from '../assets/case-studies/automatic-interface-generation/figure-01-end-goal.webp';
import figTokenArchitecture from '../assets/case-studies/automatic-interface-generation/figure-02-token-architecture.webp';
import figThemesModes from '../assets/case-studies/automatic-interface-generation/figure-03-themes-and-modes.webp';
import figComponentInventory from '../assets/case-studies/automatic-interface-generation/figure-04-component-inventory.webp';
import videoAgentDocs from '../assets/case-studies/automatic-interface-generation/figure-05-agent-readable-docs.mp4';
import posterAgentDocs from '../assets/case-studies/automatic-interface-generation/figure-05-agent-readable-docs-poster.webp';
import figAccessibility from '../assets/case-studies/automatic-interface-generation/figure-06-accessibility.webp';
import figPipeline from '../assets/case-studies/automatic-interface-generation/figure-07-pipeline-pass-a.webp';
import figStatus from '../assets/case-studies/automatic-interface-generation/figure-08-status.webp';

const TITLE = 'Automatic interface generation';
const CODE_URL = 'https://github.com/csagenjo/cs-design-system';

const FACTS = [
  { label: 'Status', value: 'foundation complete; first pipeline test done; the generation agent is next.' },
  { label: 'Project', value: 'Personal project, solo build · 2026 – ongoing' },
  { label: 'Stack', value: 'Figma, Vite + React, Claude Code + Figma MCP' },
  { label: 'Tokens', value: 'Five-layer cascade — Base → Theme → Mode → Component → Device' },
  { label: 'Components', value: '98 in React (73 atoms, 25 organisms), across 56 documented Figma pages' },
  { label: 'Accessibility', value: 'WCAG 2.2 AA audit, 17 critical issues → 0' },
  { label: 'Code', value: <Link href={CODE_URL} size="md" rightIcon={false}>github.com/csagenjo/cs-design-system</Link> },
];

export default function AutomaticInterfaceGeneration() {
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
        {/* Como en Figma: Hero no tiene subtítulo; el título es la línea H1 entera
            de case-study.md y Content lleva solo la introducción (Paragraph 24). */}
        <Hero
          title={`${TITLE} — The design system an agent builds with`}
          shape="pill"
          popOut
          backdrop="secondary"
          image={{ src: heroTokenStack }}
        >
          <Paragraph size="24">An agent that assembles real interfaces from plain-text requirements, using the components of a design system instead of inventing them. I built the foundation it needs, from the token layer up, with Figma as the single source of truth and a working React app on the other side.</Paragraph>
        </Hero>
      </ArticleHeader>

      <ArticleContent>
        <AtAGlance facts={FACTS} />

        <ArticleSection
          title="Overview"
          text={<>
            <BodyText>CS Design System is a personal project to close the gap between designing components and shipping them. Figma is the single source of truth: every token change flows through the architecture into a working Vite + React app, with no hardcoded values.</BodyText>
            <BodyText>The end goal is automatic interface generation — someone describes a screen in plain text and an agent assembles it from the system's real components.</BodyText>
          </>}
        />

        <ArticleSection
          title="The challenge"
          layout="stacked"
          text={<BodyText>A component library alone doesn't make a generated interface correct. For an agent to build a screen without inventing values, the system needs a complete styling vocabulary, components that behave consistently across states, themes and modes, and an inventory it can read in plain text. Every decision in this project is tested against that requirement.</BodyText>}
          media={
            <ImageFigure
              src={figEndGoal}
              alt="Four steps from left to right: a brief, the documentation the agent reads, three components it picks (Tabs, Input, Button) and a form with three fields and a Save button."
              title="End goal — from requirements to interface."
              description="A brief, the docs the agent reads, the components it picks and the screen it assembles. So far, screens have been built from a Figma design; building them from the brief alone is the next step."
            />
          }
        />

        <ArticleSection
          title="My role & responsibilities"
          text={<>
            <BodyText lead="Solo build, end to end:">token architecture, component design in Figma, implementation in React and the design-to-code pipeline.</BodyText>
            <BodyText>I use Claude Code with the Figma MCP integration as a working partner: I set the rules, make the design decisions and review every change; Claude Code implements in Figma and code, runs the checks and opens the pull requests. I document the architecture as I go rather than after the fact.</BodyText>
          </>}
        />

        <ArticleSection
          title="Strategy & approach"
          layout="stacked"
          text={<>
            <BodyText lead="Token architecture:">a five-layer cascade, audited across all five collections, with no skipped layers and no hardcoded values. A script checks every Figma export before it reaches the code. It is the vocabulary the agent will use to reason about styling.</BodyText>
            <BodyText lead="A second theme as a stress test:">a Youth theme runs on the same components. Switching it, or switching to dark mode, changes only the token layer.</BodyText>
            <BodyText lead="Token by token, state by state:">each component is built one state at a time and aligned 1:1 with Figma. Nothing is documented until code and Figma match.</BodyText>
            <BodyText lead="Design–code sync:">Claude Code with the Figma MCP integration keeps Figma and the React app aligned, and catches drift in both directions.</BodyText>
            <BodyText lead="AI in the workflow:">documentation and accessibility notes are produced as part of the build, not added afterwards.</BodyText>
          </>}
          media={[
            <ImageFigure
              key="fig2"
              src={figTokenArchitecture}
              alt="Five stacked layers with their token counts: Base 188, Theme 580, Mode 119, Component 972 and Device 119. Only the Component layer connects to React."
              title="Token architecture."
              description="Five layers from Base to Device. React reads only the Component layer."
            />,
            <ImageFigure
              key="fig3"
              src={figThemesModes}
              alt="The same three controls — a checked Email checkbox, an Alerts switch turned on and a Create button — shown three times: Retail theme in light mode with teal accents, Retail in dark mode, and the Youth theme with pink accents."
              title="One set of components, three contexts."
              description="Theme and mode change through tokens only."
            />,
          ]}
        />

        <ArticleSection
          title="Key design decisions"
          layout="stacked"
          text={<>
            <BodyText lead="Figma is the single source of truth:">code follows Figma, never the other way round.</BodyText>
            <BodyText lead="No hardcoded values:">not even a one-off to hit a deadline.</BodyText>
            <BodyText lead="Clean-room build:">every component designed from scratch to keep the system free of borrowed IP.</BodyText>
            <BodyText lead="Documentation for three readers:">each component has one entry with guidance for designers, developers and AI agents — when to use it, when not to, and what to check before shipping.</BodyText>
            <BodyText lead="Scope freeze:">nothing new gets built unless the agent needs it for a concrete case. When a screen needs a piece that doesn't exist, the agent stops and asks instead of inventing it.</BodyText>
          </>}
          media={[
            <ImageFigure
              key="fig4"
              src={figComponentInventory}
              alt="A sample of the library's components — Continue and Cancel buttons, Filter and All chips, a Name text input, an Alerts switch, an Email checkbox, and Paid and New tags — next to the figure 98 components and the note Figma = code."
              title="Component inventory."
              description="98 components, the same in Figma and in code."
            />,
            <VideoFigure
              key="fig5"
              src={videoAgentDocs}
              poster={posterAgentDocs}
              label="An agent scans an index of components, crosses out two, picks one, and its entry opens with three sections: Design, Code and AI agents."
              title="An inventory an agent can read."
              description="A one-line index to choose, then the full entry only for the components picked."
            />,
          ]}
        />

        <ArticleSection
          title="Accessibility as part of the system"
          layout="split"
          text={<>
            <BodyText>I audited the whole library against WCAG 2.2 AA: a code review of every component, an automated scan of every variant in light and dark mode, and a contrast check of every colour token.</BodyText>
            <BodyText>The 253 findings came down to 11 root causes, so I fixed them by cause rather than component by component — contrast at the token layer, then shared foundations (focus trapping, roving focus, live regions) that every component reuses. Critical issues went from 17 to 0, and the automated scan from 385 failures to 0. The scan now runs on every component change. Real screen-reader testing is still to do.</BodyText>
          </>}
          media={
            <ImageFigure
              src={figAccessibility}
              alt={'Left, contrast fixed in the tokens: a faint "Aa" that fails next to a dark "Aa" that passes AA. Right, shared foundations: a Save button with a visible focus ring, tabs you move with the arrow keys, and a "Saved" message that is read aloud. Below: critical issues 17 to 0, automated scan failures 385 to 0.'}
              title="Accessibility audit."
              description="Fixed by root cause: contrast in the tokens, focus and announcements in shared foundations."
            />
          }
        />

        <ArticleSection
          title="Testing the pipeline on a real screen"
          layout="stacked"
          text={<BodyText>To see what the Figma connector actually understands, I had Claude Code build a full supplier form from the Figma file using only system components. Tokens, component descriptions and layer names came through well. Which component a layer was, heading levels, hidden tabs and every behaviour — validation, error messages, where focus goes — had to be guessed. The test also exposed differences between Figma and code, which I fixed in both. What had to be guessed now goes into a short screen brief, and the next pass adds Code Connect so components arrive by name.</BodyText>}
          media={
            <ImageFigure
              src={figPipeline}
              alt="The same New supplier form twice: the Figma design on the left and the React build Claude Code made from it on the right, both showing validation errors. Below, three notes. Read well: tokens as variables, component descriptions that point to their code file, layer names and required and disabled states. Had to guess: which component a flattened layer is, heading levels and hidden tabs, and all behaviour (validation, messages, focus). What changed: a screen brief now covers what Figma can't say, the differences it exposed were fixed in Figma and code, and pass B adds Code Connect."
              title="Pipeline pass A."
              description="Figma design and React build of the same screen, and what the connector read, guessed and changed."
            />
          }
        />

        <ArticleSection
          title="Status & next steps"
          layout="stacked"
          text={<BodyText>The token system, the component library and the agent-readable inventory are complete. The pipeline has been tested once on a real screen; the second pass, with Code Connect, is next. The seven page layouts the agent will compose with are documented, with eleven gaps identified; the case study layout is already drawn in Figma. After that comes the layout-generation agent itself, and a first real case from text to interface.</BodyText>}
          media={
            <ImageFigure
              src={figStatus}
              alt="Six numbered steps in two rows: Tokens, Library and Inventory marked done; Pipeline in progress; Layouts documented; and Text to UI as the goal."
              title="Where the project stands."
              description="Three steps done, the pipeline in progress, and text to interface as the goal."
            />
          }
        />
      </ArticleContent>

      <SiteFooter />
    </>
  );
}
