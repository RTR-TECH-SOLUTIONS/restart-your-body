// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Site-ul real va sta în rădăcina domeniului clientului (restartyourbody.ro).
// Copia de previzualizare de pe demo.mrwebsites.ro/restart-your-body/ e servită dintr-un subfolder,
// deci workflow-ul de GitHub Pages pune SITE_URL și SITE_BASE. Căile interne trec prin u() din src/lib/cale.ts.
const site = process.env.SITE_URL || 'https://restartyourbody.ro';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  devToolbar: { enabled: false },
  server: { port: 4417, host: '127.0.0.1' },
  vite: {
    plugins: [tailwindcss()],
  },
});
