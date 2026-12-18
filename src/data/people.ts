/* Médecins et spécialistes affichés sur le site, façon Lovi : une carte en bas des guides et outils, le nom renvoie vers LinkedIn. Pas de page dédiée.
   PEOPLE : profils validés (diplôme et inscription vérifiés, accord écrit pour le nom, la photo et la bio).
   Les profils en attente sont dans people.draft.json, ignoré par git (dépôt public) et visible seulement avec `npm run dev`. */
export interface Text { t: string; todo?: boolean }
export interface Person {
  slug: string; name: string; credentials?: Text; role: string; line: Text; focus: string; initials: string; photo?: string; linkedin?: string;
  draft?: boolean;
}
export const PEOPLE: Person[] = [
  /* Profil et photo fournis par Zain (Google Doc du 17 déc 2026, Fiverr). Numéro d'inscription PMDC encore à recevoir. */
  {
    slug: 'zain-maqbool', name: 'Zain Maqbool', credentials: { t: 'MD' }, role: 'Medical Board', initials: 'ZM',
    photo: '/assets/people/zain-maqbool-studio.jpg', linkedin: 'https://www.linkedin.com/in/zain-maqbool-259a1a30b/',
    line: { t: 'Medical doctor, Diploma in Dermatology' }, focus: 'Acne, hormonal acne, acne scars, skin health',
  },
  /* BSc in Dermatology Technology (University of Lahore, 23 sept 2026) et cours Cosmetic Dermatology (CBAM, 20 avril 2025) : copies reçues le 18 déc 2026.
     Pas médecin : ne jamais écrire « dermatologue ». Sans lien LinkedIn (choix de Jérémy). */
  {
    slug: 'malaika-afzal', name: 'Malaika Afzal', credentials: { t: 'BSc' }, role: 'Medical Board', initials: 'MA',
    photo: '/assets/people/malaika-afzal-studio.jpg',
    line: { t: 'Skincare specialist' }, focus: 'Cosmetic dermatology, aesthetic treatments, cosmetic chemistry',
  },
];

const drafts: Person[] = import.meta.env.DEV
  ? Object.values(import.meta.glob('./people.draft.json', { eager: true, import: 'default' })).flatMap((x) => (x as Person[]).map((p) => ({ ...p, draft: true })))
  : [];
export const visiblePeople = () => [...PEOPLE, ...drafts.filter((d) => !PEOPLE.some((p) => p.slug === d.slug))];
export const personUrl = (p: Person) => p.linkedin;
export const fullName = (p: Person) => p.name + (p.credentials ? `, ${p.credentials.t}` : '');
/** Auteur d'un article. Un profil non validé bloque la construction. */
export function person(slug?: string): Person | undefined {
  if (!slug) return undefined;
  const p = visiblePeople().find((x) => x.slug === slug);
  if (!p) throw new Error(`Auteur inconnu ou non validé : ${slug}`);
  return p;
}
