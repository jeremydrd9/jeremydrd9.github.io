/* Image de chaque guide, par `key` (la même dans toutes les langues). Règle de création : seo/PLAYBOOK.md, « Image du guide ».
   Fichiers dans public/assets/guides/ : <file>.webp (1200 × 630), <file>-640.webp (carte), <file>.jpg (partage).
   ai : image générée, la mention CREDIT s'affiche sous l'image si SHOW_CREDIT est à true. Un guide absent d'ici s'affiche sans image. */
import { SITE, type Lang } from '../consts';

interface GuideImage { file: string; ai: boolean; alt: Partial<Record<Lang, string>> }

export const GUIDE_IMAGES: Record<string, GuideImage> = {
  'acne-chin-forehead': { file: 'acne-face-zones', ai: true, alt: {
    en: 'Woman with round pimple patches on her forehead, cheek and chin',
    fr: 'Femme avec des patchs anti-boutons ronds sur le front, la joue et le menton',
    de: 'Frau mit runden Pickel-Patches auf Stirn, Wange und Kinn',
    es: 'Mujer con parches redondos para granos en la frente, la mejilla y la barbilla',
    it: 'Donna con cerotti rotondi per brufoli su fronte, guancia e mento',
    pt: 'Mulher com adesivos redondos para espinhas na testa, na bochecha e no queixo',
    nl: 'Vrouw met ronde puistjespleisters op haar voorhoofd, wang en kin',
    pl: 'Kobieta z okrągłymi plasterkami na pryszcze na czole, policzku i brodzie',
    sv: 'Kvinna med runda finnplåster på pannan, kinden och hakan',
    da: 'Kvinde med runde bumseplastre på panden, kinden og hagen',
    nb: 'Kvinne med runde kviseplastre på pannen, kinnet og haken',
    fi: 'Nainen, jolla on pyöreitä finnilaastareita otsassa, poskessa ja leuassa',
    cs: 'Žena s kulatými náplastmi na pupínky na čele, tváři a bradě',
    ko: '이마, 볼, 턱에 동그란 여드름 패치를 붙인 여성',
  } },
  'fungal-acne-vs-acne': { file: 'fungal-acne-itchy-back', ai: true, alt: {
    en: 'Man seen from behind scratching his itchy upper back',
    fr: 'Homme de dos qui se gratte le haut du dos',
    de: 'Mann von hinten, der sich am oberen Rücken kratzt',
    it: 'Uomo di spalle che si gratta la parte alta della schiena',
    nl: 'Man van achteren gezien die aan zijn bovenrug krabt',
    pl: 'Mężczyzna widziany od tyłu drapie się po górnej części pleców',
    sv: 'Man sedd bakifrån som kliar sig på övre delen av ryggen',
    cs: 'Muž zezadu, který se škrábe na horní části zad',
    ro: 'Bărbat văzut din spate care se scarpină în partea de sus a spatelui',
    el: 'Άνδρας από πίσω που ξύνει το πάνω μέρος της πλάτης του',
  } },
  'purging-vs-breakout': { file: 'skin-purging-new-cream', ai: true, alt: {
    en: 'Woman with pimple patches on her cheek looking doubtfully at a tube of cream',
    fr: 'Femme avec des patchs anti-boutons sur la joue qui regarde un tube de crème avec méfiance',
    de: 'Frau mit Pickel-Patches auf der Wange, die skeptisch auf eine Cremetube schaut',
  } },
};

/* Mention sous une image générée, dans les 17 langues. Masquée à la demande de Jérémy (18 déc 2026) : repasser à true pour la remettre partout. */
export const SHOW_CREDIT = false;
export const CREDIT: Record<Lang, string> = {
  en: 'Illustration image generated with AI', fr: "Image d'illustration générée par IA", de: 'Symbolbild, mit KI erstellt',
  es: 'Imagen ilustrativa generada con IA', it: "Immagine illustrativa generata con l'IA", pt: 'Imagem ilustrativa gerada por IA',
  nl: 'Illustratieve afbeelding, gemaakt met AI', pl: 'Zdjęcie poglądowe wygenerowane przez AI', sv: 'Illustrationsbild skapad med AI',
  da: 'Illustrationsbillede lavet med AI', nb: 'Illustrasjonsbilde laget med KI', fi: 'Kuvituskuva, luotu tekoälyllä',
  cs: 'Ilustrační obrázek vytvořený pomocí AI', ro: 'Imagine ilustrativă generată cu AI', el: 'Ενδεικτική εικόνα που δημιουργήθηκε με AI',
  he: 'תמונת המחשה שנוצרה באמצעות AI', ko: 'AI로 생성한 참고 이미지',
};

export const guideImage = (key: string) => {
  const g = GUIDE_IMAGES[key];
  if (!g) return undefined;
  const base = `/assets/guides/${g.file}`;
  return { ...g, src: `${base}.webp`, small: `${base}-640.webp`, share: `${SITE}${base}.jpg` };
};
