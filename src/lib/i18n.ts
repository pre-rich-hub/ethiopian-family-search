/** Site languages. English has no prefix in the address (/about/); the others do (/fr/about/). */
export const languages = [
  { code: 'en', name: 'English', locale: 'en-GB' },
  { code: 'fr', name: 'Français', locale: 'fr-FR' },
  { code: 'de', name: 'Deutsch', locale: 'de-DE' },
  { code: 'it', name: 'Italiano', locale: 'it-IT' },
  { code: 'es', name: 'Español', locale: 'es-ES' },
] as const;

export type Lang = (typeof languages)[number]['code'];
export const isLang = (s: string): s is Lang => languages.some((l) => l.code === s);

/** Adds the language prefix to an internal address. */
export const loc = (lang: Lang, href: string) => (lang === 'en' ? href : `/${lang}${href}`);

/** Address without its language prefix, always with a closing slash. */
export const stripLang = (path: string) => {
  const p = path.replace(/^\/(en|fr|de|it|es)(?=\/|$)/, '') || '/';
  return p.endsWith('/') ? p : `${p}/`;
};

/** Fills {placeholders} in a message. */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k) => String(v[k] ?? m));

/** canonical and hreflang links for a page. */
export const alternates = (lang: Lang, href: string) => ({
  canonical: loc(lang, href),
  languages: { ...Object.fromEntries(languages.map((l) => [l.code, loc(l.code, href)])), 'x-default': href },
});
