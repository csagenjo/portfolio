import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages sirve el repo en /portfolio/ hasta que haya dominio propio;
// con dominio, base vuelve a '/'.
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
});
