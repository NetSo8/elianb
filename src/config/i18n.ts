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

export function getAlternatePaths(pathname: string): { fr: string; en: string } {
  const clean = stripLangPrefix(pathname).replace(/\/$/, '') || '/';
  return {
    fr: clean,
    en: clean === '/' ? '/en' : `/en${clean}`,
  };
}
