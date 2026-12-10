/* Langues ajoutées le 10 déc 2026 : un fichier par langue, src/i18n/tools/<langue>.json,
   avec une section par outil (comedogenic, fungal, mix, routine) et une section `ui` (chaînes des pages de contenu).
   Les clés absentes retombent sur l'anglais. */
const files = import.meta.glob('./tools/*.json', { eager: true }) as Record<string, any>;

export function withLocales<T extends Record<string, Record<string, string> | undefined>>(target: T, section: string, fillFromEnglish = true): T {
  for (const [p, m] of Object.entries(files)) {
    const lang = p.match(/([a-z]+)\.json$/)![1];
    const d = (m.default ?? m)[section];
    if (d) (target as any)[lang] = fillFromEnglish ? { ...(target as any).en, ...d } : d;
  }
  return target;
}
