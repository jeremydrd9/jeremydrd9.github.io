/* Lecture d'une liste INCI collée par l'utilisateur. Partagé par tous les outils d'ingrédients. */
export const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** « Cocos Nucifera (Coconut) Oil » donne aussi « cocos nucifera oil » et « coconut oil ». */
export function variants(token: string): string[] {
  const out = [norm(token), norm(token.replace(/\([^)]*\)/g, ' '))];
  for (const m of token.matchAll(/\(([^)]*)\)/g)) {
    out.push(norm(m[1] + ' ' + token.slice(m.index! + m[0].length).replace(/\([^)]*\)/g, ' ')), norm(m[1]));
  }
  return [...new Set(out.filter(Boolean))];
}

/** Découpe la liste en ingrédients, sans doublon, dans l'ordre. */
export function splitInci(input: string): { raw: string; pos: number }[] {
  const text = input.replace(/^\s*(ingredients?|ingr[ée]dients?|inhaltsstoffe|inci|composition|zusammensetzung)\s*:/i, '')
    .replace(/(\d),(?=\d)/g, '$1§'); // « 1,2-Hexanediol » reste entier
  const seen = new Set<string>();
  const rows: { raw: string; pos: number }[] = [];
  for (const part of text.split(/[,;\n•·|]+/)) {
    const raw = part.replace(/§/g, ',').replace(/[*.]+$/g, '').replace(/\s+/g, ' ').trim();
    const key = norm(raw);
    if (!key || key.length > 80 || seen.has(key)) continue;
    seen.add(key);
    rows.push({ raw, pos: rows.length + 1 });
  }
  return rows;
}
