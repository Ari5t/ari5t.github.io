import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync, readFileSync } from 'node:fs';

// public/CNAME is the custom domain GitHub Pages serves; without it the site stays on github.io
const cnameFile = new URL('./public/CNAME', import.meta.url);
const cname = existsSync(cnameFile) && readFileSync(cnameFile, 'utf8').trim();

export default defineConfig({
  site: cname ? `https://${cname}` : 'https://ari5t.github.io',
  i18n: { locales: ['en', 'uk'], defaultLocale: 'en' },
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', uk: 'uk' } } })],
  build: { inlineStylesheets: 'always' },
});
