import { TopNavigation, Hero, Footer, Paragraph, Link } from 'cs-design-system';
import carolFormal from './assets/carol-formal.png';
import iconLinkedin from './assets/icon-linkedin.png';
import iconInstagram from './assets/icon-instagram.png';
import iconEmail from './assets/icon-email.png';

const CV_URL = 'https://drive.google.com/file/d/1FkaY_ujU9fgliaxndjLAA89L8em06cVP/view?usp=sharing';

// Enlaces sociales con su logo de marca: el sistema no trae iconos de marcas,
// los pone el portfolio. Cada enlace lleva su nombre accesible.
const SOCIAL = [
  { href: 'https://www.linkedin.com/in/csagenjo/', label: 'LinkedIn', icon: iconLinkedin },
  { href: 'https://www.instagram.com/csagenjo/', label: 'Instagram', icon: iconInstagram },
  { href: 'mailto:csagenjo@gmail.com', label: 'Email', icon: iconEmail },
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
          <a key={s.label} className="social-link" href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            <img src={s.icon} alt={s.label} width="48" height="48" />
          </a>
        ))}
        action={{ label: 'Download CV', icon: 'download', href: CV_URL }}
        note="Carol Sánchez 2026"
      />
    </>
  );
}
