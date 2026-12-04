// Post-it del tablero de Additional projects. Pieza del portfolio, no del
// sistema (04/12, Carol): Figma Library CV & Portfolio → 🧪 Graphic elements →
// 06 Additional projects → Componentes · editar aquí → Post-it (1560:9151).
// Se compone con átomos del sistema (Paragraph 14, Headline sm) y sus tokens
// (superficies medium, spacing, radios, sombra de Card) en post-it.css.
//
// Tag (sector) y Title arriba, Detail (rol · empresa · año) abajo: notas de la
// misma altura alinean la última línea. Texto en Default: Subtle se queda en
// ≈ 4,0:1 sobre las superficies medium.
//
// Con onOpen, el título es un <button> dentro del heading y su ::after cubre
// la nota: un clic en cualquier parte abre la galería y el lector de pantalla
// sigue saltando de nota en nota por heading. La nota no se mueve sola: el
// tablero la arrastra y ofrece ordenar con botones (nunca solo arrastrando).
import { Headline, Paragraph } from 'cs-design-system';
import './post-it.css';

const COLORS = ['primary', 'secondary', 'tertiary', 'info', 'success', 'warning'];

export function PostIt({
  color = 'primary',
  tag,
  title,
  detail,
  titleLevel = 3,
  onOpen,
  dragging = false,
  className,
  ...rest
}) {
  const c = COLORS.includes(color) ? color : 'primary';
  const classes = [
    'post-it', `post-it--${c}`,
    onOpen ? 'post-it--interactive' : '',
    dragging ? 'post-it--dragging' : '',
    className || '',
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...rest}>
      <div className="post-it__header">
        {tag && <Paragraph size="14">{tag}</Paragraph>}
        <Headline level={titleLevel} size="sm">
          {onOpen
            ? <button type="button" className="post-it__action" onClick={onOpen}>{title}</button>
            : title}
        </Headline>
      </div>
      {detail && <Paragraph size="14">{detail}</Paragraph>}
    </div>
  );
}
