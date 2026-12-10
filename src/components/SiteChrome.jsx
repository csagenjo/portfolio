import { TopNavigation, Footer, Link } from 'cs-design-system';
import { href } from '../router.js';

const CV_URL = 'https://drive.google.com/file/d/1FkaY_ujU9fgliaxndjLAA89L8em06cVP/view?usp=sharing';

// Footer tal como está en el sistema: enlaces de texto (Link), sin iconos.
const SOCIAL = [
  { href: 'https://www.linkedin.com/in/csagenjo/', label: 'LinkedIn' },
  { href: 'https://www.instagram.com/csagenjo/', label: 'Instagram' },
  { href: 'mailto:csagenjo@gmail.com', label: 'Email' },
];

// Mismo menú en todas las páginas. Las anclas llevan la ruta de la home
// (/portfolio/#about): en la home solo cambia el hash; desde un case study
// el router vuelve a la home y baja al ancla.
export function SiteNavigation() {
  return (
    <TopNavigation
      ariaLabel="Site"
      logo={<Link href={href('', '#top')} rightIcon={false}>Carol Sánchez Agenjo</Link>}
      menuItems={[
        { id: 'portfolio', label: 'Portfolio', href: href('', '#portfolio') },
        { id: 'about', label: 'About', href: href('', '#about') },
        { id: 'contact', label: 'Contact', href: href('', '#contact') },
      ]}
    />
  );
}

// Back to top: sube al principio (donde está el menú) y deja el foco en el
// primer enlace de la cabecera, para que el teclado siga desde ahí.
function backToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  document.querySelector('header a, nav a')?.focus({ preventScroll: true });
}

export function SiteFooter() {
  return (
    <>
    <div className="back-to-top">
      <Link onClick={backToTop} leftIcon="arrow-up" rightIcon={false} size="md" variant="accent" emphasis="medium">Back to top</Link>
    </div>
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
