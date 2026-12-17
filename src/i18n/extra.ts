/* Petites chaînes d'interface ajoutées le 17 déc 2026, dans les 17 langues. */
const ROWS: Record<string, [min: string, more: string]> = {
  en: ['{n} min read', 'Show more'], fr: ['{n} min de lecture', 'Voir plus'], de: ['{n} Min. Lesezeit', 'Mehr anzeigen'],
  es: ['{n} min de lectura', 'Ver más'], it: ['{n} min di lettura', 'Mostra altro'], pt: ['{n} min de leitura', 'Ver mais'],
  nl: ['{n} min leestijd', 'Meer tonen'], pl: ['{n} min czytania', 'Pokaż więcej'], sv: ['{n} min läsning', 'Visa mer'],
  da: ['{n} min. læsning', 'Vis mere'], nb: ['{n} min lesetid', 'Vis mer'], fi: ['{n} min lukuaika', 'Näytä lisää'],
  cs: ['{n} min čtení', 'Zobrazit více'], ro: ['{n} min de citit', 'Arată mai mult'], el: ['{n} λεπτά ανάγνωσης', 'Δες περισσότερα'],
  he: ['{n} דקות קריאה', 'הצג עוד'], ko: ['읽는 시간 {n}분', '더 보기'],
};
export const EXTRA: Record<string, Record<string, string>> = Object.fromEntries(
  Object.entries(ROWS).map(([l, [min, more]]) => [l, { 'c.min': min, 'c.more': more }]));
EXTRA.en['c.products'] = 'Products';
