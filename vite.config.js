import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const SITE = 'https://csagenjo.github.io/portfolio/';

// Páginas de la app. Mantener igual que ROUTES en src/App.jsx.
const PAGES = [
  'automatic-interface-generation',
  'bbva-contact-center',
  'powerops',
  'algomi',
  'additional-projects',
];

// GitHub Pages no sabe de rutas de la app: cualquier URL desconocida sirve
// 404.html (copia de index.html) para que la app arranque, pero con estado
// 404, y Google no indexa páginas 404. Por eso cada página tiene además su
// propia copia en <página>/index.html, que GitHub Pages sirve con estado 200.
// Al final se genera sitemap.xml con la home y esas páginas.
const spaPages = () => {
  let outDir;
  return {
    name: 'spa-pages-and-sitemap',
    apply: 'build',
    configResolved(config) { outDir = resolve(config.root, config.build.outDir); },
    async closeBundle() {
      const index = resolve(outDir, 'index.html');
      await copyFile(index, resolve(outDir, '404.html'));
      for (const page of PAGES) {
        await mkdir(resolve(outDir, page), { recursive: true });
        await copyFile(index, resolve(outDir, page, 'index.html'));
      }
      const urls = ['', ...PAGES.map((p) => `${p}/`)]
        .map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n');
      await writeFile(resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
};

// GitHub Pages sirve el repo en /portfolio/ hasta que haya dominio propio;
// con dominio, base vuelve a '/'.
export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), spaPages()],
});
