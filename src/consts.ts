export const SITE = 'https://acne-track.com';
/* Langues du site = langues de l'app (17 depuis le 10 déc 2026). Accueil, à propos, technologie et outils existent
   dans toutes ; un guide existe dans une langue dès que son fichier existe. CONTENT_LANGS : pages générées
   (ingrédients, paires) et page Carrières seulement. */
export const LANGS = ['en', 'fr', 'de', 'es', 'it', 'pt', 'nl', 'pl', 'sv', 'da', 'nb', 'fi', 'cs', 'ro', 'el', 'he', 'ko'] as const;
export type Lang = (typeof LANGS)[number];
export const CONTENT_LANGS = ['en', 'fr', 'de'] as const;
export const LANG_NAMES: Record<Lang, string> = {
  en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español', it: 'Italiano', pt: 'Português', nl: 'Nederlands',
  pl: 'Polski', sv: 'Svenska', da: 'Dansk', nb: 'Norsk', fi: 'Suomi', cs: 'Čeština', ro: 'Română', el: 'Ελληνικά',
  he: 'עברית', ko: '한국어',
};
export const OG_LOCALE: Record<Lang, string> = {
  en: 'en_US', fr: 'fr_FR', de: 'de_DE', es: 'es_ES', it: 'it_IT', pt: 'pt_BR', nl: 'nl_NL', pl: 'pl_PL', sv: 'sv_SE',
  da: 'da_DK', nb: 'nb_NO', fi: 'fi_FI', cs: 'cs_CZ', ro: 'ro_RO', el: 'el_GR', he: 'he_IL', ko: 'ko_KR',
};
export const RTL: readonly Lang[] = ['he'];
/** Drapeau d'une langue (public/assets/flags/<langue>.svg, flag-icons, licence MIT), le même que dans l'app. */
export const flagImg = (l: Lang, size = 18) =>
  `<img class="flag" src="/assets/flags/${l}.svg" alt="" width="${size}" height="${Math.round(size * 0.75)}" loading="lazy">`;
export const OG_IMAGE = SITE + '/assets/og-image.jpg?v=2';

/** Chemin d'une page dans une langue : l'anglais est à la racine, les autres sous /<langue>/. */
export function localPath(lang: Lang, path: string): string {
  return lang === 'en' ? path : `/${lang}${path}`;
}
