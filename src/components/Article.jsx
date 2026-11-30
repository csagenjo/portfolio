// Layout 7 · Article / Case study (cs-design-system docs/layouts.md).
// El sistema aún no tiene estas piezas (gaps 7, 8 y 9): aquí se componen solo
// con componentes del sistema (Link, Headline, Text, Paragraph, Image, Video)
// y los estilos de página de article.css, todos con tokens.
import { useId } from 'react';
import { Link, Headline, Text, Paragraph, Image, Video } from 'cs-design-system';
import './article.css';

/** Back bar: Link Small con flecha a la izquierda, encima del Hero (gap 7). */
export function BackBar({ href, children }) {
  return (
    <nav className="article-back-bar" aria-label="Back">
      <Link href={href} leftIcon="arrow-left" rightIcon={false}>{children}</Link>
    </nav>
  );
}

/** Cabecera: Back bar + Hero. El Back bar va antes en el DOM y se pinta sobre el Hero. */
export function ArticleHeader({ children }) {
  return <div className="article-header">{children}</div>;
}

/** Contenido: secciones apiladas, layout/section entre ellas. */
export function ArticleContent({ children }) {
  return <main id="top" className="article-content">{children}</main>;
}

/** At a glance: Headline lg (h2) + <dl> de datos en 3 / 2 / 1 columnas (gap 8). */
export function AtAGlance({ title = 'At a glance', facts }) {
  const id = useId();
  return (
    <section className="article-section" aria-labelledby={id}>
      <Headline level={2} size="lg" id={id}>{title}</Headline>
      <dl className="article-facts">
        {facts.map(({ label, value }) => (
          <div key={label} className="article-fact">
            <dt><Text size="14" color="secondary">{label}</Text></dt>
            <dd><Paragraph size="16">{value}</Paragraph></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/**
 * Sección (gap 9). `layout`:
 *   'text'          Text only
 *   'split'         Split · Media right (texto primero en el DOM y en pantalla)
 *   'stacked'       Stacked · Media full width / Media pair (según el nº de figuras)
 * `text` = los párrafos; `media` = una figura o un array de dos (pair).
 */
export function ArticleSection({ title, layout = 'text', text, media }) {
  const id = useId();
  const figures = media == null ? [] : [].concat(media);
  const textBlock = <div className="article-text">{text}</div>;
  return (
    <section className="article-section" aria-labelledby={id}>
      <Headline level={2} size="xl" id={id}>{title}</Headline>
      {layout === 'split' ? (
        <div className="article-split">
          {textBlock}
          {figures}
        </div>
      ) : (
        <>
          {textBlock}
          {figures.length > 1 && <div className="article-pair">{figures}</div>}
          {figures.length === 1 && figures}
        </>
      )}
    </section>
  );
}

/** Párrafo de cuerpo (Paragraph 20); `lead` = el arranque en negrita de un punto. */
export function BodyText({ lead, children }) {
  return (
    <Paragraph size="20">
      {lead && <><strong>{lead}</strong>{' '}</>}
      {children}
    </Paragraph>
  );
}

/** Figura de imagen: 16:9, contain, expandable, caption título + descripción. */
export function ImageFigure({ src, alt, title, description }) {
  return (
    <Image size="16:9" fit="contain" expandable src={src} alt={alt} caption={{ title, description }} />
  );
}

/** Figura de vídeo: animación corta sin sonido en bucle (autoplay-loop), con Pause. */
export function VideoFigure({ src, poster, label, title, description }) {
  return (
    <Video
      playback="autoplay-loop"
      size="16:9"
      fit="contain"
      src={src}
      poster={poster}
      label={label}
      caption={<><strong>{title}</strong><br />{description}</>}
    />
  );
}
