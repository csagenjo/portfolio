import {
  TopNavigation, Hero, ContentBlock, MediaCard, Headline, Paragraph, List, Footer, Link,
} from 'cs-design-system';
import carolFormal from './assets/carol-formal.webp';
import logoBbva from './assets/logo-bbva.png';
import logoIng from './assets/logo-ing.png';
import logoAlgomi from './assets/logo-algomi.png';
import additionalProjects from './assets/additional-projects.webp';
import carolSurfskate from './assets/carol-surfskate.webp';
import postits from './assets/graphic-postits.webp';
import journeyMap from './assets/graphic-journey-map.webp';

const CV_URL = 'https://drive.google.com/file/d/1FkaY_ujU9fgliaxndjLAA89L8em06cVP/view?usp=sharing';

// Los case studies siguen en la web de Figma Sites hasta que se monten en código.
const SITE = 'https://csagenjo.figma.site';

const CASE_STUDIES = [
  {
    title: 'BBVA Contact Center',
    subtitle: 'Multi-role support system',
    description: 'Unified fragmented tools into a single operational workspace, enabling agents and managers to handle customer operations with clarity and control.',
    href: `${SITE}/bbva-contact-center`,
    linkLabel: 'Case study',
    image: { src: logoBbva },
  },
  {
    title: 'PowerOps',
    subtitle: 'Operational system for complex workflows',
    description: 'Structured fragmented operations into a unified system, giving teams visibility and control across workflows, roles, and decisions.',
    href: `${SITE}/powerops`,
    linkLabel: 'Case study',
    image: { src: logoIng },
  },
  {
    title: 'Algomi',
    subtitle: 'Institutional trading data system',
    description: 'Structured access to complex trading datasets and workflows, enabling institutional traders to act on information with speed and confidence.',
    href: `${SITE}/algomi`,
    linkLabel: 'Case study',
    image: { src: logoAlgomi },
  },
  {
    title: 'Additional projects',
    description: 'Selected work across different products, showcasing breadth across complex systems and digital services.',
    href: `${SITE}/additional-projects`,
    linkLabel: 'View all projects',
    image: { src: additionalProjects },
  },
];

// Footer tal como está en el sistema: enlaces de texto (Link), sin iconos.
const SOCIAL = [
  { href: 'https://www.linkedin.com/in/csagenjo/', label: 'LinkedIn' },
  { href: 'https://www.instagram.com/csagenjo/', label: 'Instagram' },
  { href: 'mailto:csagenjo@gmail.com', label: 'Email' },
];

export default function App() {
  return (
    <>
      <TopNavigation
        ariaLabel="Site"
        logo={<Link href="#top" rightIcon={false}>Carol Sánchez Agenjo</Link>}
        menuItems={[
          { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
          { id: 'about', label: 'About', href: '#about' },
          { id: 'contact', label: 'Contact', href: '#contact' },
        ]}
      />
      <main id="top">
        <Hero
          eyebrow="Senior Product Designer"
          title="Hi, I’m Carol Sánchez"
          image={{ src: carolFormal, alt: 'Portrait of Carol Sánchez' }}
        >
          <Paragraph size="24">I simplify complex product systems so teams can operate with clarity, control, and confidence.</Paragraph>
          <Paragraph size="24">15+ years designing operational workflows and enterprise platforms across fintech, banking, B2B, and SaaS.</Paragraph>
        </Hero>

        {/* Las formas de marca solo en el Hero: el resto de bloques van sin backdrop,
            con piezas gráficas y alternando lado. */}
        <ContentBlock id="portfolio" title="Portfolio" showBackdrop={false} image={{ src: postits }}>
          <Paragraph size="24">These projects focus on simplifying complex systems — from financial operations to internal tools — where multiple roles, workflows, and decisions need to work together seamlessly.</Paragraph>
        </ContentBlock>

        <div className="case-studies">
          <Headline level={3}>Case studies</Headline>
          {CASE_STUDIES.map((c) => <MediaCard key={c.title} {...c} />)}
        </div>

        <ContentBlock id="how-i-work" title="How I work" mediaPosition="left" showBackdrop={false} image={{ src: journeyMap }}>
          <List size="lg" items={[
            'I enjoy working on products where workflows, constraints and multiple teams intersect.',
            'I act as the bridge between research, product strategy and interface design.',
            'Comfortable navigating ambiguity and helping teams turn ideas into structured product decisions.',
          ]} />
        </ContentBlock>

        <ContentBlock id="about" title="About me" shape="pill" popOut backdrop="tertiary" image={{ src: carolSurfskate }}>
          <Paragraph size="24">Senior Product Designer with a strong interest in complex systems and UX for data-heavy environments.</Paragraph>
          <Headline level={3} className="subsection-title">Outside of work</Headline>
          <List size="lg" items={['Wannabe surfer since 2017 - still practicing surf-skate turns since 2021.']} />
        </ContentBlock>
      </main>
      {/* Footer no acepta id: el ancla de Contact va en un contenedor */}
      <div id="contact">
      <Footer
        links={SOCIAL.map((s) => (
          <Link key={s.label} href={s.href} variant="accent" size="md" emphasis="medium" rightIcon={false}>{s.label}</Link>
        ))}
        action={{ label: 'Download CV', href: CV_URL }}
        note="Carol Sánchez 2026"
      />
      </div>
    </>
  );
}
