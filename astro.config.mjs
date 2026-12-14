import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { SITE_URL, SITE_BASE } from './src/config/site.ts';

const excludedFromSitemap = [
  '/maintenance',
  '/services/creation-maintenance-site-web',
  '/services/developpement-csharp-dotnet',
  '/services/maintenance-audit-systeme',
  '/services/developpement-logiciel',
  '/services/automatisation-ia-pme',
  '/services/formation-ia-entreprise',
  '/services/integration-ia-harnais',
  '/services/ingenierie-systeme-microsoft',
];

export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE,
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !excludedFromSitemap.some((p) => page.endsWith(p) || page.endsWith(`${p}/`)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
