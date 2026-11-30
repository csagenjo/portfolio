import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages no sabe de rutas de la app: cualquier URL desconocida
// (/portfolio/automatic-interface-generation al recargar) sirve 404.html.
// Una copia de index.html hace que la app arranque y pinte la página correcta.
const spaFallback = () => {
  let outDir;
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(config) { outDir = resolve(config.root, config.build.outDir); },
    async closeBundle() { await copyFile(resolve(outDir, 'index.html'), resolve(outDir, '404.html')); },
  };
};

// GitHub Pages sirve el repo en /portfolio/ hasta que haya dominio propio;
// con dominio, base vuelve a '/'.
export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), spaFallback()],
});
