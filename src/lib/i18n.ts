import { ui } from '../i18n/ui';

export const locales = ['en', 'fr'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';
export const langNames: Record<Lang, string> = { en: 'English', fr: 'Français' };
export const ogLocale: Record<Lang, string> = { en: 'en_GB', fr: 'fr_FR' };

type Key = keyof (typeof ui)['en'];
type StrKey = { [K in Key]: (typeof ui)['en'][K] extends string ? K : never }[Key];

/** Translator for string keys. */
export const useT = (lang: Lang) => (key: StrKey): string => ui[lang][key] as string;
/** Raw access (lists). */
export const raw = <K extends Key>(lang: Lang, key: K) => ui[lang][key];

/** Localised URL for a site path such as '/music/'. */
export const href = (lang: Lang, path: string) => (lang === defaultLang ? path : `/${lang}${path}`);

/** One static path per language, for pages under src/pages/[...lang]/ */
export const langPaths = () =>
  locales.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang }, props: { lang } }));

export const paras = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
