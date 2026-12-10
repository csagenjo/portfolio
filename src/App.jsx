import { useLayoutEffect } from 'react';
import {
  Hero, ContentBlock, MediaCard, Headline, Paragraph, List, Link,
} from 'cs-design-system';
import { SiteNavigation, SiteFooter } from './components/SiteChrome.jsx';
import AutomaticInterfaceGeneration from './pages/AutomaticInterfaceGeneration.jsx';
import BbvaContactCenter from './pages/BbvaContactCenter.jsx';
import PowerOps from './pages/PowerOps.jsx';
import Algomi from './pages/Algomi.jsx';
import AdditionalProjects from './pages/AdditionalProjects.jsx';
import { useRoute, href, restoreScroll } from './router.js';
// Retrato con margen transparente a la izquierda: desplaza la figura a la derecha,
// donde el blob es más ancho, para que se vea más cuerpo (23/11).
import carolFormal from './assets/carol-formal-hero.webp';
// Tarjetas: la ilustración Card · … · 928×696 de cada caso (Drive, 25/11); nunca un logo.
import cardBbva from './assets/case-studies/bbva-contact-center/card-bbva-contact-center.webp';
import cardPowerOps from './assets/case-studies/powerops/card-powerops.webp';
import cardAlgomi from './assets/case-studies/algomi/card-algomi.webp';
import additionalProjects from './assets/additional-projects.webp';
import carolSurfskate from './assets/carol-surfskate.webp';
// Post-its: Drive 01 Home/Ilustraciones/Pill pop out · Post-its · 1326×1164 (30/11), plantilla Pill pop out.
import postits from './assets/pill-pop-out-post-its.webp';
import cardTokenStack from './assets/case-studies/automatic-interface-generation/card-token-stack.webp';

const CASE_STUDIES = [
  {
    title: 'BBVA Contact Center',
    subtitle: 'Multi-role support system',
    description: 'Unified fragmented tools into a single operational workspace, enabling agents and managers to handle customer operations with clarity and control.',
    href: href('bbva-contact-center'),
    linkLabel: 'Case study',
    image: { src: cardBbva },
  },
  {
    title: 'PowerOps',
    subtitle: 'Operational system for complex workflows',
    description: 'Structured fragmented operations into a unified system, giving teams visibility and control across workflows, roles, and decisions.',
    href: href('powerops'),
    linkLabel: 'Case study',
    image: { src: cardPowerOps },
  },
  {
    title: 'Algomi',
    subtitle: 'Institutional trading data system',
    description: 'Structured access to complex trading datasets and workflows, enabling institutional traders to act on information with speed and confidence.',
    href: href('algomi'),
    linkLabel: 'Case study',
    image: { src: cardAlgomi },
  },
  {
    title: 'Automatic interface generation',
    subtitle: 'The design system an agent builds with',
    description: 'Built the token architecture, components and agent-readable docs an AI agent needs to assemble real interfaces from plain-text requirements.',
    href: href('automatic-interface-generation'),
    linkLabel: 'Case study',
    image: { src: cardTokenStack },
  },
  {
    title: 'Additional projects',
    description: 'Selected work across different products, showcasing breadth across complex systems and digital services.',
    href: href('additional-projects'),
    linkLabel: 'View all projects',
    image: { src: additionalProjects },
  },
];

// Writing: artículos de Medium (lista ligera, opción B, 10/12). El texto de
// cada artículo es su primera frase en Medium; no se inventa resumen.
const ARTICLES = [
  {
    title: 'Before an AI can build a screen, it needs a company to work in',
    href: 'https://medium.com/@csagenjo/before-an-ai-can-build-a-screen-it-needs-a-company-to-work-in-652422278634',
    meta: '10 Dec 2026 · 8 min read',
    excerpt: 'One designer, a few AI agents and two scripts that check their work.',
  },
  {
    title: 'How I work with AI without it making things up',
    href: 'https://medium.com/@csagenjo/how-i-work-with-ai-without-it-making-things-up-feb109303f22',
    meta: '28 Oct 2026 · 4 min read',
    excerpt: 'The most useful lesson I’ve learned from building a design system with AI has nothing to do with code.',
  },
  {
    // Escrito en español: título y entradilla traducidos, y aviso del idioma.
    title: 'Employee generations and workplaces',
    href: 'https://medium.com/@csagenjo/generaciones-de-empleados-y-lugares-de-trabajo-d2dc2648392d',
    meta: '1 Apr 2019 · 3 min read · Written in Spanish',
    excerpt: 'Are Millennial employees different from other employees?',
    hrefLang: 'es',
  },
];

function Writing() {
  return (
    <section className="writing" aria-labelledby="writing-title">
      <Headline level={3} id="writing-title">Writing</Headline>
      <ul className="writing-list">
        {ARTICLES.map((a) => (
          <li key={a.href} className="writing-item">
            <Link href={a.href} hrefLang={a.hrefLang} external variant="accent" size="lg" emphasis="medium" rightIcon={false}>{a.title}</Link>
            <Paragraph size="14" color="subtle">{a.meta}</Paragraph>
            <Paragraph>{a.excerpt}</Paragraph>
          </li>
        ))}
      </ul>
      <Link href="https://medium.com/@csagenjo" external variant="accent" size="md" emphasis="medium">More on Medium</Link>
    </section>
  );
}

function Home() {
  return (
    <>
      <SiteNavigation />
      <main id="top">
        <Hero
          eyebrow="Senior Product Designer"
          title="Hi, I’m Carol Sánchez"
          backdrop="primary"
          image={{ src: carolFormal, alt: 'Portrait of Carol Sánchez' }}
        >
          <Paragraph size="24">I simplify complex product systems so teams can operate with clarity, control, and confidence.</Paragraph>
          <Paragraph size="24">15+ years designing operational workflows and enterprise platforms across fintech, banking, B2B, and SaaS.</Paragraph>
        </Hero>

        {/* Portfolio: Pill pop out con los post-its, como en Figma (30/11, Carol).
            Un color de marca por bloque: Hero primary, Portfolio secondary, About me tertiary. */}
        <ContentBlock id="portfolio" title="Portfolio" mediaPosition="left" shape="pill" popOut backdrop="secondary" image={{ src: postits }}>
          <Paragraph size="24">These projects focus on simplifying complex systems — from financial operations to internal tools — where multiple roles, workflows, and decisions need to work together seamlessly.</Paragraph>
        </ContentBlock>

        <div className="case-studies">
          <Headline level={3}>Case studies</Headline>
          {CASE_STUDIES.map((c) => <MediaCard key={c.title} {...c} />)}
        </div>

        <Writing />

        <ContentBlock id="about" title="About me" shape="pill" popOut backdrop="tertiary" image={{ src: carolSurfskate }}>
          <Paragraph size="24">Senior Product Designer with a strong interest in complex systems and UX for data-heavy environments.</Paragraph>
          <List size="lg" items={[
            'I enjoy working on products where workflows, constraints and multiple teams intersect.',
            'I act as the bridge between research, product strategy and interface design.',
            'Comfortable navigating ambiguity and helping teams turn ideas into structured product decisions.',
          ]} />
          <Headline level={3} className="subsection-title">Outside of work</Headline>
          <List size="lg" items={['Wannabe surfer since 2017 - still practicing surf-skate turns since 2021.']} />
        </ContentBlock>
      </main>
      <SiteFooter />
    </>
  );
}

// Rutas (relativas a /portfolio/). Una ruta desconocida muestra la home.
const ROUTES = {
  '': Home,
  'automatic-interface-generation': AutomaticInterfaceGeneration,
  'bbva-contact-center': BbvaContactCenter,
  powerops: PowerOps,
  algomi: Algomi,
  'additional-projects': AdditionalProjects,
};

export default function App() {
  const route = useRoute();
  const Page = ROUTES[route] ?? Home;
  // Página nueva pintada: arriba, al ancla, o el scroll guardado con Back/Forward.
  useLayoutEffect(() => restoreScroll(route), [route]);
  return <Page />;
}
