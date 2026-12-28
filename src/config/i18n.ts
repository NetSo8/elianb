export type Lang = 'fr' | 'en';

export function getLangFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr';
}

export function stripLangPrefix(pathname: string): string {
  if (pathname === '/en' || pathname === '/en/') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3);
  return pathname || '/';
}

export function localizePath(path: string, lang: Lang): string {
  const clean = stripLangPrefix(path);
  if (lang === 'fr') return clean;
  return clean === '/' ? '/en' : `/en${clean}`;
}

const frOnlyPaths = new Set([
  '/services/creation-site-internet-perpignan',
  '/services/developpeur-freelance-pyrenees-orientales',
  '/cgv',
]);

const customAlternatePairs: Array<{ fr: string; en: string }> = [
  {
    fr: '/blog/connecter-supabase-wix',
    en: '/en/blog/connect-supabase-to-wix',
  },
];

export function getAlternatePaths(pathname: string): { fr: string; en: string } {
  const normalized = pathname.replace(/\/$/, '') || '/';
  const customMatch = customAlternatePairs.find(
    (pair) => pair.fr === normalized || pair.en === normalized
  );
  if (customMatch) return customMatch;

  const clean = stripLangPrefix(normalized).replace(/\/$/, '') || '/';
  return {
    fr: clean,
    en: clean === '/' || frOnlyPaths.has(clean) ? '/en' : `/en${clean}`,
  };
}
