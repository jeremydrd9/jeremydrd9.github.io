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

/* Bloc des médecins en bas des guides et outils : titre, phrase, rôle, et une ligne par médecin (ppl.line.<slug>). */
const PPL: Record<string, [h: string, lead: string, role: string, zain: string]> = {
  en: ['Behind our guides', 'AcneTrack builds its guides and tools from published studies and official labels. Doctors contribute to our content.', 'Medical contributor', 'Medical doctor with a Diploma in Dermatology, focused on acne'],
  fr: ['Derrière nos guides', "AcneTrack construit ses guides et ses outils à partir d'études publiées et de notices officielles. Des médecins contribuent à nos contenus.", 'Contributeur médical', "Médecin diplômé en dermatologie, spécialisé dans l'acné"],
  de: ['Hinter unseren Ratgebern', 'AcneTrack erstellt seine Ratgeber und Tools auf Basis veröffentlichter Studien und offizieller Produktinformationen. Ärztinnen und Ärzte wirken an unseren Inhalten mit.', 'Medizinischer Mitwirkender', 'Arzt mit Diplom in Dermatologie, Schwerpunkt Akne'],
  es: ['Detrás de nuestras guías', 'AcneTrack elabora sus guías y herramientas a partir de estudios publicados y prospectos oficiales. Médicos colaboran en nuestros contenidos.', 'Colaborador médico', 'Médico con diploma en dermatología, centrado en el acné'],
  it: ['Dietro le nostre guide', 'AcneTrack crea guide e strumenti a partire da studi pubblicati e schede ufficiali. Alcuni medici contribuiscono ai nostri contenuti.', 'Collaboratore medico', "Medico con diploma in dermatologia, si occupa di acne"],
  pt: ['Por trás dos nossos guias', 'A AcneTrack cria os guias e as ferramentas a partir de estudos publicados e bulas oficiais. Médicos contribuem para o nosso conteúdo.', 'Colaborador médico', 'Médico com diploma em dermatologia, dedicado à acne'],
  nl: ['Achter onze gidsen', 'AcneTrack baseert zijn gidsen en tools op gepubliceerde studies en officiële bijsluiters. Artsen dragen bij aan onze inhoud.', 'Medisch medewerker', 'Arts met een diploma in dermatologie, gericht op acne'],
  pl: ['Kto stoi za naszymi poradnikami', 'AcneTrack tworzy poradniki i narzędzia na podstawie opublikowanych badań i oficjalnych ulotek. Lekarze współtworzą nasze treści.', 'Współpracownik medyczny', 'Lekarz z dyplomem z dermatologii, zajmuje się trądzikiem'],
  sv: ['Bakom våra guider', 'AcneTrack bygger sina guider och verktyg på publicerade studier och officiella produktblad. Läkare bidrar till vårt innehåll.', 'Medicinsk medarbetare', 'Läkare med diplom i dermatologi, inriktad på akne'],
  da: ['Bag vores guides', 'AcneTrack bygger sine guides og værktøjer på offentliggjorte studier og officielle indlægssedler. Læger bidrager til vores indhold.', 'Medicinsk bidragyder', 'Læge med diplom i dermatologi, med fokus på akne'],
  nb: ['Bak guidene våre', 'AcneTrack bygger guidene og verktøyene sine på publiserte studier og offisielle pakningsvedlegg. Leger bidrar til innholdet vårt.', 'Medisinsk bidragsyter', 'Lege med diplom i dermatologi, med fokus på akne'],
  fi: ['Oppaidemme takana', 'AcneTrack laatii oppaansa ja työkalunsa julkaistujen tutkimusten ja virallisten pakkausselosteiden pohjalta. Lääkärit osallistuvat sisältöjemme tekoon.', 'Lääketieteellinen asiantuntija', 'Lääkäri, ihotautien diplomi, erikoistunut akneen'],
  cs: ['Kdo stojí za našimi průvodci', 'AcneTrack tvoří průvodce a nástroje na základě publikovaných studií a oficiálních příbalových informací. Na obsahu se podílejí lékaři.', 'Lékařský spolupracovník', 'Lékař s diplomem z dermatologie, zaměřený na akné'],
  ro: ['În spatele ghidurilor noastre', 'AcneTrack își construiește ghidurile și instrumentele pe baza studiilor publicate și a prospectelor oficiale. Medici contribuie la conținutul nostru.', 'Colaborator medical', 'Medic cu diplomă în dermatologie, specializat în acnee'],
  el: ['Πίσω από τους οδηγούς μας', 'Το AcneTrack βασίζει τους οδηγούς και τα εργαλεία του σε δημοσιευμένες μελέτες και επίσημα φύλλα οδηγιών. Γιατροί συμβάλλουν στο περιεχόμενό μας.', 'Ιατρικός συνεργάτης', 'Γιατρός με δίπλωμα δερματολογίας, με εστίαση στην ακμή'],
  he: ['מאחורי המדריכים שלנו', 'AcneTrack בונה את המדריכים והכלים שלה על סמך מחקרים שפורסמו ועלונים רשמיים. רופאים תורמים לתוכן שלנו.', 'שותף רפואי', 'רופא בעל דיפלומה ברפואת עור, מתמחה באקנה'],
  ko: ['가이드를 만드는 사람들', 'AcneTrack은 발표된 연구와 공식 제품 설명서를 바탕으로 가이드와 도구를 만듭니다. 의사들이 콘텐츠 제작에 참여합니다.', '의료 기고자', '피부과 디플로마를 취득한 의사, 여드름 전문'],
};
for (const [l, [h, lead, role, zain]] of Object.entries(PPL)) Object.assign(EXTRA[l], { 'ppl.h': h, 'ppl.lead': lead, 'ppl.role': role, 'ppl.line.zain-maqbool': zain });
