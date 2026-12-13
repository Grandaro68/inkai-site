import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site, published on GitHub Pages at the custom domain in public/CNAME.
export default defineConfig({
  site: 'https://inkaidj.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  i18n: {
    locales: ['en', 'fr'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
    }),
  ],
});
