/**
 * Configuration centralisée du domaine final du site.
 *
 * Pour basculer sur un nouveau domaine custom ou un déploiement GitHub Pages :
 * - Modifier SITE_URL ci-dessous (ou définir la variable d'environnement SITE_URL au build).
 * - sitemap-index.xml, robots.txt, <link rel="canonical">, og:url, og:image et JSON-LD
 *   se mettent automatiquement à jour.
 */
const rawSiteUrl =
  (typeof process !== 'undefined' && process.env?.SITE_URL) || 'https://elianb.dev';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export const SITE_BASE =
  (typeof process !== 'undefined' && process.env?.SITE_BASE) || '/';
