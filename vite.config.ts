import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base so the site works both at https://mustafagokkurt.github.io/cv/
// and on any custom domain without rebuilding.
export default defineConfig({
  plugins: [react()],
  base: './',
});
