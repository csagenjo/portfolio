// Additional projects — tablero de card sorting (09/12, Carol).
// Los 14 proyectos son post-its que se pueden arrastrar; los botones All /
// By sector / By year / By role los agrupan (la forma de ordenar sin arrastrar,
// WCAG 2.5.7). Un clic en un post-it abre su galería: Dialog fullScreen del
// sistema sobre Scrim, una imagen cada vez (Image 16:9 contain) y Pagination.
// Copy: src/data/additionalProjects.js (página publicada + diapositivas).
// Por debajo de 600 px no se arrastra (el dedo hace scroll): solo los botones.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Headline, Paragraph, Text, Chip, Dialog, Scrim, Image, Video, Pagination, LiveRegion,
} from 'cs-design-system';
import { SiteNavigation, SiteFooter } from '../components/SiteChrome.jsx';
import { BackBar } from '../components/Article.jsx';
import { PostIt } from '../components/PostIt.jsx';
import { PROJECTS, SECTOR_GROUPS, ROLE_GROUPS } from '../data/additionalProjects.js';
import { href } from '../router.js';
import './additional-projects.css';
// Los vídeos no tienen audio: pista vacía, como en los case studies.
import noSpeechVtt from '../assets/additional-projects/video-no-speech.vtt?url';

const TITLE = 'Additional projects';
const MODES = [
  { id: 'all', label: 'All' },
  { id: 'sector', label: 'By sector' },
  { id: 'year', label: 'By year' },
  { id: 'role', label: 'By role' },
];
const COLOR = Object.fromEntries(SECTOR_GROUPS.map((g) => [g.id, g.color]));
// Más recientes primero (09/12, Carol): en móvil un 2009 arriba no invita a seguir bajando.
const YEAR_GROUPS = [[2018, '2018'], [2017, '2017'], [2016, '2016'], [2014, '2014–2015'], [2010, '2010'], [2009, '2009']];

function groupsFor(mode) {
  if (mode === 'sector') return SECTOR_GROUPS.map((g) => ({ label: g.label, items: PROJECTS.filter((p) => p.group === g.id) }));
  if (mode === 'year') return YEAR_GROUPS.map(([y, label]) => ({ label, items: PROJECTS.filter((p) => p.yearSort === y) }));
  if (mode === 'role') return ROLE_GROUPS.map((r) => ({ label: r, items: PROJECTS.filter((p) => p.role === r) }));
  return [{ label: null, items: PROJECTS }];
}

const detail = (p) => [p.role, p.org, p.year].filter(Boolean).join(' · ');

// Desorden con semilla: "All" siempre cae en el mismo desorden agradable.
function seeded(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Posiciones de cada post-it y de cada etiqueta de grupo, en px del tablero.
function layout(mode, W, nw, nh) {
  const gap = 12, groupGap = 32, labelH = 32;
  const narrow = W < 600;
  if (mode === 'all') {
    const rnd = seeded(7);
    const cols = Math.max(2, Math.floor(W / (nw * 1.15)));
    const rows = Math.ceil(PROJECTS.length / cols);
    const cw = cols > 1 ? (W - nw) / (cols - 1) : 0;
    const rh = nh + (narrow ? gap : 32);
    const pos = {};
    [...PROJECTS].sort(() => rnd() - 0.5).forEach((p, k) => {
      const c = k % cols, r = Math.floor(k / cols);
      const jitter = narrow ? 0 : 1;
      pos[p.id] = {
        x: Math.min(W - nw, Math.max(0, c * cw + (rnd() - 0.5) * cw * 0.4 * jitter)),
        y: Math.max(0, r * rh + (rnd() - 0.5) * 24 * jitter),
        r: narrow ? 0 : (rnd() - 0.5) * 10,
      };
    });
    return { pos, labels: [], height: rows * rh };
  }
  const pos = {}, labels = [];
  let x = 0, y = 0, rowH = 0;
  groupsFor(mode).filter((g) => g.items.length).forEach((g) => {
    const cols = narrow || g.items.length > 2 ? 2 : 1;
    const gw = cols * nw + (cols - 1) * gap;
    const gh = labelH + Math.ceil(g.items.length / cols) * (nh + gap);
    if (x > 0 && x + gw > W) { x = 0; y += rowH + groupGap; rowH = 0; }
    labels.push({ label: g.label, count: g.items.length, x, y });
    g.items.forEach((p, k) => {
      pos[p.id] = { x: x + (k % cols) * (nw + gap), y: y + labelH + Math.floor(k / cols) * (nh + gap), r: 0 };
    });
    x += gw + groupGap; rowH = Math.max(rowH, gh);
  });
  return { pos, labels, height: y + rowH };
}

export default function AdditionalProjects() {
  useEffect(() => {
    const previous = document.title;
    document.title = `${TITLE} · Carol Sánchez Agenjo`;
    return () => { document.title = previous; };
  }, []);

  const boardRef = useRef(null);
  const [mode, setMode] = useState('all');
  const [size, setSize] = useState({ W: 0, nw: 192, nh: 120 });
  const [moved, setMoved] = useState({});      // posiciones arrastradas a mano
  const [dragId, setDragId] = useState(null);
  const [openId, setOpenId] = useState(null);

  // Ancho del tablero y altura de la nota más alta (todas miden lo mismo).
  useLayoutEffect(() => {
    const el = boardRef.current;
    const measure = () => {
      // Ancho útil: sin el padding del tablero
      const pad = parseFloat(getComputedStyle(el).paddingInlineStart) || 0;
      const W = el.clientWidth - 2 * pad;
      const nw = W < 600 ? Math.floor((W - 12) / 2) : 208;
      el.style.setProperty('--post-it-w', `${nw}px`);
      el.style.setProperty('--post-it-h', 'auto');
      const nh = Math.max(120, ...[...el.querySelectorAll('.post-it')].map((n) => n.offsetHeight));
      el.style.setProperty('--post-it-h', `${nh}px`);
      setSize((s) => (s.W === W && s.nw === nw && s.nh === nh ? s : { W, nw, nh }));
    };
    measure();
    let lastW = el.clientWidth;
    const ro = new ResizeObserver(() => { if (el.clientWidth !== lastW) { lastW = el.clientWidth; measure(); } });
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  const { pos, labels, height } = useMemo(
    () => (size.W ? layout(mode, size.W, size.nw, size.nh) : { pos: {}, labels: [], height: 600 }),
    [mode, size],
  );

  const sortBy = (m) => { setMode(m); setMoved({}); };
  const groups = groupsFor(mode).filter((g) => g.items.length);
  const order = groups.flatMap((g) => g.items);

  // Arrastrar: unos px de movimiento = arrastre (al soltar no abre la galería).
  const drag = useRef(null);
  const canDrag = size.W >= 600;
  const onPointerDown = (id) => (e) => {
    if (!canDrag || e.button !== 0) return;
    const p = moved[id] || pos[id];
    // La captura del puntero se pide al empezar a mover: si se pidiera aquí, el
    // click iría a la nota y no al botón del título (no abriría la galería).
    drag.current = { id, el: e.currentTarget, pointerId: e.pointerId, sx: e.clientX, sy: e.clientY, ox: p.x, oy: p.y, moving: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    if (!d.moving && Math.hypot(dx, dy) < 5) return;
    if (!d.moving) { d.moving = true; d.el.setPointerCapture(d.pointerId); setDragId(d.id); }
    const x = Math.min(size.W - size.nw, Math.max(0, d.ox + dx));
    const y = Math.min(height - size.nh / 2, Math.max(0, d.oy + dy));
    setMoved((m) => ({ ...m, [d.id]: { x, y, r: 0 } }));
  };
  const onPointerUp = () => {
    const d = drag.current;
    if (d?.moving) {
      setDragId(null);
      // Que el click que sigue al soltar no abra la galería
      const stop = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      window.addEventListener('click', stop, { capture: true, once: true });
      setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 0);
    }
    drag.current = null;
  };

  const project = PROJECTS.find((p) => p.id === openId);

  return (
    <>
      <SiteNavigation />
      <main id="top" className="ap-page">
        <div className="ap-back">
          <BackBar href={href('', '#portfolio')} pageType="Additional projects">Back to portfolio</BackBar>
        </div>
        <header className="ap-header">
          <Headline level={1} size="2xl">{TITLE}</Headline>
          <Paragraph size="20">Earlier projects from 2009 to 2018, grouped by sector: banking, fintech, logistics, public sector and more.</Paragraph>
        </header>

        <section className="ap-board-section" aria-label="Projects">
          <div className="ap-controls" role="group" aria-labelledby="ap-sort-label">
            <Text id="ap-sort-label" size="16">Drag the notes, or sort them:</Text>
            <div className="ap-chips">
              {MODES.map((m) => (
                <Chip key={m.id} label={m.label} selected={mode === m.id} onSelectedChange={() => sortBy(m.id)} />
              ))}
            </div>
            <LiveRegion className="ap-count">
              <Paragraph size="14" color="subtle">
                {mode === 'all' ? `${PROJECTS.length} projects` : `${PROJECTS.length} projects · ${groups.length} groups`}
              </Paragraph>
            </LiveRegion>
          </div>

          <div
            ref={boardRef}
            className={`ap-board${canDrag ? ' ap-board--drag' : ''}`}
            style={{ height: `calc(${height}px + 2 * var(--ds-spacing-2xl))` }}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            {labels.map((l) => (
              <p key={`${mode}-${l.label}`} className="ap-group-label" style={{ transform: `translate(${l.x}px, ${l.y}px)` }}>
                <Text size="16">{l.label}</Text> <span className="ap-group-count">{l.count}</span>
              </p>
            ))}
            {order.map((p) => {
              const at = moved[p.id] || pos[p.id] || { x: 0, y: 0, r: 0 };
              return (
                <PostIt
                  key={p.id}
                  className="ap-note"
                  color={COLOR[p.group]}
                  tag={p.tag}
                  title={p.name}
                  detail={detail(p)}
                  onOpen={() => setOpenId(p.id)}
                  dragging={dragId === p.id}
                  onPointerDown={onPointerDown(p.id)}
                  style={{
                    transform: `translate(${at.x}px, ${at.y}px) rotate(${at.r}deg)`,
                    zIndex: dragId === p.id ? 2 : undefined,
                    transition: dragId === p.id ? 'none' : undefined,
                  }}
                />
              );
            })}
          </div>
        </section>
      </main>
      <SiteFooter />

      {project && <Gallery project={project} onClose={() => setOpenId(null)} />}
    </>
  );
}

function Gallery({ project, onClose }) {
  // Una vista por imagen: las piezas de un mismo tablero repiten título y texto
  // (10/12, Carol: ninguna imagen sin su texto explicativo).
  const slides = project.slides.flatMap((sl) => (
    sl.video ? [sl]
      : (sl.images || []).map((image, k) => ({ title: sl.title, text: sl.text, ...(sl.parts?.[k] || {}), image }))
  ));
  const [page, setPage] = useState(1);
  const s = slides[page - 1];
  const go = (n) => setPage(Math.min(slides.length, Math.max(1, n)));
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(page + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(page - 1); }
  };

  return (
    <div className="ap-gallery-layer">
      <Scrim onClick={onClose} />
      <div className="ap-gallery-frame" onKeyDown={onKeyDown}>
        <Dialog
          header="default"
          width="fullScreen"
          title={project.name}
          showArrow={false}
          showButtons={false}
          onClose={onClose}
          closeLabel="Close gallery"
        >
          <div className="ap-gallery">
            <div className="ap-gallery-intro">
              <Paragraph size="16" color="subtle">{detail(project)}</Paragraph>
              <Paragraph size="16">{project.summary}</Paragraph>
            </div>
            {s?.video && (
              <Video
                key={s.video}
                className="ap-gallery-image"
                playback="click"
                size="16:9"
                fit="contain"
                src={s.video}
                poster={s.poster}
                captionsSrc={noSpeechVtt}
                label={s.title}
                caption={s.text ? <><strong>{s.title}</strong><br />{s.text}</> : <strong>{s.title}</strong>}
              />
            )}
            {s?.image && (
              <Image
                key={s.image}
                className="ap-gallery-image"
                size="16:9"
                fit="contain"
                src={s.image}
                alt=""
                caption={s.text ? { title: s.title, description: s.text } : { title: s.title }}
              />
            )}
            {slides.length > 1 && (
              <div className="ap-gallery-nav">
                <Pagination currentPage={page} totalPages={slides.length} onPageChange={go} ariaLabel={`${project.name} images`} />
              </div>
            )}
          </div>
        </Dialog>
      </div>
    </div>
  );
}
