// Layout 7 · Article / Case study (cs-design-system docs/layouts.md).
// El sistema aún no tiene estas piezas (gaps 7, 8 y 9): aquí se componen solo
// con componentes del sistema (Link, Headline, Text, Paragraph, Image, Video)
// y los estilos de página de article.css, todos con tokens.
import { Children, useId } from 'react';
import { Link, Headline, Text, Paragraph, Image, Video, Card, Icon, BadgeHighlight } from 'cs-design-system';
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
 *   'split-left'    Split · Media left: figura a la izquierda desde Tablet (columna
 *                   de la figura = la del texto − layout/gutter); en Mobile texto y
 *                   luego figura. Texto primero en el DOM (gap 10: el orden de
 *                   lectura sigue al de Mobile; Tablet/Desktop lo invierten con CSS)
 *   'stacked'       Stacked · Media full width / Media pair (según el nº de figuras)
 * `text` = los párrafos; `media` = una figura o un array de dos (pair).
 *   'split-tablet'  Split · Media right ya desde Tablet (dos columnas iguales ≥ 768)
 *   'split-figure-first'  Figura y texto en dos columnas iguales en Desktop; por
 *                   debajo apilados con la figura primero (mismo orden en el DOM)
 * `subtitle` = Paragraph 20 Subtle bajo el título (spacing/sm).
 * `level` = 2 (sección, Headline xl) o 3 (subsección dentro de una sección, Headline lg).
 * `children` = bloques que siguen a las figuras (un h3 con su pareja de vídeos, tarjetas…).
 */
export function ArticleSection({ title, subtitle, level = 2, layout = 'text', text, media, children }) {
  const id = useId();
  const figures = Children.toArray(media);
  const textBlock = text != null && <div className="article-text">{text}</div>;
  const heading = <Headline level={level} size={level === 2 ? 'xl' : 'lg'} id={id}>{title}</Headline>;
  if (layout === 'split-tablet' || layout === 'split-figure-first') {
    return (
      <section className="article-section" aria-labelledby={id}>
        {heading}
        <div className={`article-${layout}`}>
          {layout === 'split-figure-first' && figures}
          {textBlock}
          {layout === 'split-tablet' && figures}
        </div>
        {children}
      </section>
    );
  }
  return (
    <section className="article-section" aria-labelledby={id}>
      {subtitle ? (
        <div className="article-heading">
          {heading}
          <Paragraph size="20" color="subtle">{subtitle}</Paragraph>
        </div>
      ) : heading}
      {layout === 'split' || layout === 'split-left' ? (
        <div className={layout === 'split' ? 'article-split' : 'article-split-left'}>
          {textBlock}
          {layout === 'split' ? figures : <div className="article-split-left__media">{figures}</div>}
        </div>
      ) : (
        <>
          {textBlock}
          {figures.length > 1 && <FigurePair>{figures}</FigurePair>}
          {figures.length === 1 && figures}
        </>
      )}
      {children}
    </section>
  );
}

/** Dos figuras (imagen o vídeo): lado a lado en Desktop, apiladas por debajo. */
export function FigurePair({ children }) {
  return <div className="article-pair">{children}</div>;
}

/**
 * Highlights (Quick summary): Headline xl (h2) + datos clave en 4 / 2 / 2 columnas.
 * Cada uno: Headline lg Primary (h3, la parte en negrita) + Paragraph 16 Subtle.
 */
export function ArticleHighlights({ title, items, stackOnMobile = false }) {
  const id = useId();
  return (
    <section className="article-section" aria-labelledby={id}>
      <Headline level={2} size="xl" id={id}>{title}</Headline>
      <div className={stackOnMobile ? 'article-highlights article-highlights--stack' : 'article-highlights'}>
        {items.map(({ title: lead, text }) => (
          <div key={lead} className="article-highlight">
            <Headline level={3} size="lg" color="primary">{lead}</Headline>
            <Paragraph size="16" color="subtle">{text}</Paragraph>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Rejilla de Card Basic de igual alto: 4 (o `columns={5}`) en Desktop, 2 en Tablet, 1 en Mobile. */
export function CardGrid({ columns = 4, children }) {
  return <div className={columns === 5 ? 'article-card-grid article-card-grid--5' : 'article-card-grid'}>{children}</div>;
}

/**
 * Tarjeta de un hito (Transformation journey con fechas): Card Basic con Icon 32 +
 * badgeHighlight Neutral sin icono (la fecha) + Headline sm + Paragraph 16 Subtle.
 */
export function JourneyCard({ icon, date, title, text, level = 3 }) {
  return (
    <Card className="article-card">
      <div className="article-card__content">
        <Icon name={icon} size="md" />
        <BadgeHighlight variant="neutral" label={date} />
        <Headline level={level} size="sm">{title}</Headline>
        <Paragraph size="16" color="subtle">{text}</Paragraph>
      </div>
    </Card>
  );
}

/**
 * Figura de datos (gap: el sistema no tiene un bloque de "stats"): panel
 * bg/primary-subtle con el radio del marco de Video y, debajo, el caption como
 * el de Image (título en negrita + descripción, body sm subtle). Cada dato:
 * cifra con el tamaño Headline display en bg/primary, etiqueta en negrita
 * (Text 16 Bold) y una línea Paragraph 16 Subtle. Es texto, no una imagen:
 * una lista que el lector de pantalla lee en orden.
 */
export function StatsFigure({ stats, title, description }) {
  return (
    <figure className="article-stats">
      <div className="article-stats__panel">
        <ul className="article-stats__list" role="list">
          {stats.map(({ value, label, text }) => (
            <li key={value} className="article-stats__item">
              <span className="article-stats__value">{value}</span>
              <Text size="16" weight="bold">{label}</Text>
              <Paragraph size="16" color="subtle">{text}</Paragraph>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>
        <Paragraph size="16" color="subtle"><strong>{title}</strong><br />{description}</Paragraph>
      </figcaption>
    </figure>
  );
}

/** Card Basic con Icon 32 + Paragraph 16 Subtle + Headline sm (título de tarjeta). */
export function IconCard({ icon, text, title, level = 3 }) {
  return (
    <Card className="article-card">
      <div className="article-card__content">
        <Icon name={icon} size="md" />
        <Paragraph size="16" color="subtle">{text}</Paragraph>
        <Headline level={level} size="sm">{title}</Headline>
      </div>
    </Card>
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

/** Figura de imagen: contain, expandable, caption título + descripción; 16:9 salvo que se diga otra cosa. */
export function ImageFigure({ size = '16:9', src, alt, title, description }) {
  return (
    <Image size={size} fit="contain" expandable src={src} alt={alt} caption={{ title, description }} />
  );
}

/**
 * Figura de vídeo. Por defecto animación corta sin sonido en bucle (autoplay-loop),
 * con Pause; `playback="click"` para prototipos largos (Play, sin autoplay), que
 * en el sistema exige `captionsSrc`.
 */
export function VideoFigure({ playback = 'autoplay-loop', src, poster, captionsSrc, label, title, description }) {
  return (
    <Video
      playback={playback}
      captionsSrc={captionsSrc}
      size="16:9"
      fit="contain"
      src={src}
      poster={poster}
      label={label}
      caption={<><strong>{title}</strong><br />{description}</>}
    />
  );
}
