import type { APIRoute } from 'astro';
import { SITE_URL } from '../config/site';

const routes = [
  // FR
  '/',
  '/offres',
  '/realisations',
  '/realisations/databridge',
  '/realisations/slotguard',
  '/blog',
  '/blog/connecter-supabase-wix',
  '/services/creation-site-internet-perpignan',
  '/services/developpeur-freelance-pyrenees-orientales',
  '/a-propos',
  '/contact',
  '/mentions-legales',
  '/cgv',
  // EN
  '/en',
  '/en/offres',
  '/en/realisations',
  '/en/realisations/databridge',
  '/en/realisations/slotguard',
  '/en/blog',
  '/en/blog/connect-supabase-to-wix',
  '/en/a-propos',
  '/en/contact',
  '/en/mentions-legales',
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const urls = routes
    .map(
      (path) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
