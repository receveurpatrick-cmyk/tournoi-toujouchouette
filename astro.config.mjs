// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Set `site` (and `base` if served from a sub-path) once the hosting is known.
  // site: 'https://tournoi.ludotoujouchouette.ch',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
});
