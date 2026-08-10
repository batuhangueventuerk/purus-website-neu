// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.purus.de',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      // Rechtsseiten sind noindex und gehoeren nicht in die Sitemap.
      filter: (page) =>
        !page.includes('/impressum/') && !page.includes('/datenschutz/'),
    }),
  ],
});
