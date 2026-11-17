import { TopNavigation, Hero, Footer, Paragraph, Link } from 'cs-design-system';
import carolFormal from './assets/carol-formal.webp';

const CV_URL = 'https://drive.google.com/file/d/1FkaY_ujU9fgliaxndjLAA89L8em06cVP/view?usp=sharing';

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
      </main>
      <Footer
        links={SOCIAL.map((s) => (
          <Link key={s.label} href={s.href} variant="accent" size="md" emphasis="medium" rightIcon={false}>{s.label}</Link>
        ))}
        action={{ label: 'Download CV', href: CV_URL }}
        note="Carol Sánchez 2026"
      />
    </>
  );
}
