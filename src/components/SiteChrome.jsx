import { useEffect, useState } from 'react';
import { TopNavigation, Footer, Link, IconButton } from 'cs-design-system';
import { href } from '../router.js';

const CV_URL = 'https://drive.google.com/file/d/1FkaY_ujU9fgliaxndjLAA89L8em06cVP/view?usp=sharing';

// Footer tal como está en el sistema: enlaces de texto (Link), sin iconos.
const SOCIAL = [
  { href: 'https://www.linkedin.com/in/csagenjo/', label: 'LinkedIn' },
  { href: 'https://medium.com/@csagenjo', label: 'Medium' },
  { href: 'https://github.com/csagenjo', label: 'GitHub' },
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

// Botón flotante: aparece cuando ya se ha bajado más de una pantalla.
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return (
    <div className="back-to-top">
      <IconButton icon="arrow-up" ariaLabel="Back to top" title="Back to top" type="accent" variant="primary" size="large" onClick={backToTop} />
    </div>
  );
}

export function SiteFooter() {
  return (
    <>
    <BackToTop />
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
