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

/** Étiquettes américaines de médicament (« Active Ingredient : Benzoyl Peroxide 4% Inactive Ingredients : Water... ») :
    les titres séparent les ingrédients au lieu de se coller à eux, et l'usage (« Purpose : Acne Treatment ») est retiré. */
function dropLabels(text: string): string {
  if (!/\b(in)?active\s+ingredients?\b/i.test(text)) return text;
  return text
    .replace(/\bpurpose\b\s*:?[^.,;\n]*/gi, ', ')
    .replace(/\(\s*(acne treatment|retinoid|sunscreen)\s*\)|\bto adjust ph\b/gi, ' ')
    .replace(/\b(in)?active\s+ingredients?\b(\s*\(s\))?(\s*&\s*concentrations?)?\s*:?/gi, ', ')
    .replace(/\bmay contain\b\s*:?/gi, ', ')
    .replace(/\s+and\s+/gi, ', ');
}
/** « Salicylic Acid (2%) », « 2% Salicylic Acid », « Benzoyl Peroxide – 10% » : le dosage ne fait pas partie du nom. */
const dropDose = (s: string) => s.replace(/\(\s*\d+([.,§]\d+)?\s*%[^)]*\)/g, ' ').replace(/[-–—]?\s*\d+([.,§]\d+)?\s*%(\s*w\/w)?/g, ' ');

/** Certaines marques séparent par des tirets (« AQUA - GLYCERIN - ... », Bioderma) ou des points (« WATER. GLYCERIN. ... », Avène).
    On ne s'en sert que si les séparateurs habituels ne découpent presque rien, pour ne pas casser les listes normales. */
function parts(text: string): string[] {
  const usual = text.split(/[,;\n•·|]+/);
  if (usual.filter((x) => x.trim()).length > 2) return usual;
  for (const sep of [/\s+[-–—]\s+/, /\.\s+/]) {
    const alt = usual.flatMap((x) => x.split(sep));
    if (alt.length >= usual.length + 3) return alt;
  }
  return usual;
}

/** Découpe la liste en ingrédients, sans doublon, dans l'ordre. */
export function splitInci(input: string): { raw: string; pos: number }[] {
  const text = dropLabels(input).replace(/^\s*(ingredients?|ingr[ée]dients?|inhaltsstoffe|inci|composition|zusammensetzung)\s*:/i, '')
    .replace(/(\d),(?=\d)/g, '$1§'); // « 1,2-Hexanediol » reste entier
  const seen = new Set<string>();
  const rows: { raw: string; pos: number }[] = [];
  for (const part of parts(text)) {
    const raw = dropDose(part).replace(/§/g, ',').replace(/\s+/g, ' ').trim().replace(/[\s*.]+$/g, '');
    const key = norm(raw);
    if (!key || key.length > 80 || seen.has(key)) continue;
    seen.add(key);
    rows.push({ raw, pos: rows.length + 1 });
  }
  return rows;
}
