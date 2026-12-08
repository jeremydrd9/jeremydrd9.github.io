export const SITE = 'https://acne-track.com';
export const LANGS = ['en', 'fr', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES: Record<Lang, string> = { en: 'English', fr: 'Français', de: 'Deutsch' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', fr: 'fr_FR', de: 'de_DE' };
export const OG_IMAGE = SITE + '/assets/og-image.jpg?v=2';

/** Chemin d'une page dans une langue : l'anglais est à la racine, les autres sous /fr/ et /de/. */
export function localPath(lang: Lang, path: string): string {
  return lang === 'en' ? path : `/${lang}${path}`;
}
