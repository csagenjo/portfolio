// Router mínimo por ruta, sin dependencias: History API + useSyncExternalStore.
// GitHub Pages sirve 404.html (copia de index.html, ver vite.config.js) en
// cualquier ruta desconocida, así que /portfolio/<página> funciona al recargar.
import { useSyncExternalStore } from 'react';

export const BASE = import.meta.env.BASE_URL; // '/portfolio/'

const NAV_EVENT = 'app:navigate';

const subscribe = (cb) => {
  window.addEventListener('popstate', cb);
  window.addEventListener(NAV_EVENT, cb);
  return () => {
    window.removeEventListener('popstate', cb);
    window.removeEventListener(NAV_EVENT, cb);
  };
};

/** Ruta relativa a BASE, sin barras: '' (home) · 'automatic-interface-generation'. */
const getRoute = () => {
  const { pathname } = window.location;
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return rest.replace(/^\/+|\/+$/g, '').replace(/\/index\.html$|^index\.html$/, '');
};

export const useRoute = () => useSyncExternalStore(subscribe, getRoute);

/** URL interna a partir de una ruta: href('automatic-interface-generation'), href('', '#portfolio'). */
export const href = (route = '', hash = '') => `${BASE}${route}${hash}`;

// Scroll: el navegador no sabe cuándo React ha pintado la página nueva, así
// que lo lleva la app. Cada entrada del historial guarda su scrollY; al ir
// a otra página se sube arriba (o al ancla), con Back/Forward se recupera.
// scrollRestoration se queda en 'auto' para que Back entre anclas de la misma
// página siga funcionando como siempre.
let lastNav = 'push';
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => { lastNav = 'pop'; });
}

export function navigate(to) {
  window.history.replaceState({ ...window.history.state, y: window.scrollY }, '');
  window.history.pushState({ y: 0 }, '', to);
  lastNav = 'push';
  window.dispatchEvent(new Event(NAV_EVENT));
}

/**
 * Tras pintar una página nueva: Back/Forward → su scroll guardado; si no, el
 * ancla o arriba. En la primera carga no toca nada (lo hace el navegador) y
 * es idempotente por página (StrictMode ejecuta los efectos dos veces).
 */
let shownRoute;
export function restoreScroll(route) {
  if (shownRoute === undefined || shownRoute === route) { shownRoute = route; return; }
  shownRoute = route;
  const { hash } = window.location;
  if (lastNav === 'pop' && typeof window.history.state?.y === 'number') {
    window.scrollTo(0, window.history.state.y);
  } else if (hash && document.getElementById(decodeURIComponent(hash.slice(1)))) {
    document.getElementById(decodeURIComponent(hash.slice(1))).scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
  lastNav = 'push';
}

/**
 * Los componentes del sistema pintan <a href> normales: en lugar de tocarlos,
 * un solo listener intercepta los clicks a rutas internas (mismo origen, bajo
 * BASE, otra página) y navega sin recargar. Anclas de la misma página, enlaces
 * externos, target, descargas y clicks con modificador siguen como siempre.
 */
export function interceptLinks() {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin || !url.pathname.startsWith(BASE)) return;
    if (url.pathname === window.location.pathname) return; // solo cambia el hash: lo hace el navegador
    e.preventDefault();
    navigate(url.pathname + url.search + url.hash);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
