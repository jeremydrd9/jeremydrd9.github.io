/* Médecins affichés sur le site : bloc en bas des guides et outils, pages /authors/<slug>/, signature d'un article.
   PEOPLE : profils validés (diplôme et inscription vérifiés, accord écrit pour le nom, la photo et la bio).
   Les profils en attente sont dans people.draft.json, ignoré par git (dépôt public) et visible seulement avec `npm run dev`. */
export interface Text { t: string; todo?: boolean }
export interface Person {
  slug: string; name: string; credentials?: Text; role: string; line: Text; initials: string; photo?: string; linkedin?: string;
  intro: Text[]; facts: { k: string; v: Text }[]; focus: Text[]; draft?: boolean;
}
export const PEOPLE: Person[] = [];

const drafts: Person[] = import.meta.env.DEV
  ? Object.values(import.meta.glob('./people.draft.json', { eager: true, import: 'default' })).flatMap((x) => (x as Person[]).map((p) => ({ ...p, draft: true })))
  : [];
export const visiblePeople = () => [...PEOPLE, ...drafts.filter((d) => !PEOPLE.some((p) => p.slug === d.slug))];
export const personUrl = (p: Person) => `/authors/${p.slug}/`;
export const fullName = (p: Person) => p.name + (p.credentials ? `, ${p.credentials.t}` : '');
/** Auteur d'un article. Un profil non validé bloque la construction. */
export function person(slug?: string): Person | undefined {
  if (!slug) return undefined;
  const p = visiblePeople().find((x) => x.slug === slug);
  if (!p) throw new Error(`Auteur inconnu ou non validé : ${slug}`);
  return p;
}
