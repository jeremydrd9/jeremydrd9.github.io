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
  en: ['Behind our guides', 'AcneTrack builds its guides and tools from published studies and official labels. Doctors contribute to our content.', 'Medical Board', 'Diploma in Dermatology, acne and skin care'],
  fr: ['Derrière nos guides', "AcneTrack construit ses guides et ses outils à partir d'études publiées et de notices officielles. Des médecins contribuent à nos contenus.", 'Comité médical', 'Diplômé en dermatologie, acné et soins de la peau'],
  de: ['Hinter unseren Ratgebern', 'AcneTrack erstellt seine Ratgeber und Tools auf Basis veröffentlichter Studien und offizieller Produktinformationen. Ärztinnen und Ärzte wirken an unseren Inhalten mit.', 'Medizinischer Beirat', 'Diplom in Dermatologie, Akne und Hautpflege'],
  es: ['Detrás de nuestras guías', 'AcneTrack elabora sus guías y herramientas a partir de estudios publicados y prospectos oficiales. Médicos colaboran en nuestros contenidos.', 'Comité médico', 'Diploma en dermatología, acné y cuidado de la piel'],
  it: ['Dietro le nostre guide', 'AcneTrack crea guide e strumenti a partire da studi pubblicati e schede ufficiali. Alcuni medici contribuiscono ai nostri contenuti.', 'Comitato medico', 'Diploma in dermatologia, acne e cura della pelle'],
  pt: ['Por trás dos nossos guias', 'A AcneTrack cria os guias e as ferramentas a partir de estudos publicados e bulas oficiais. Médicos contribuem para o nosso conteúdo.', 'Conselho médico', 'Diploma em dermatologia, acne e cuidados com a pele'],
  nl: ['Achter onze gidsen', 'AcneTrack baseert zijn gidsen en tools op gepubliceerde studies en officiële bijsluiters. Artsen dragen bij aan onze inhoud.', 'Medische raad', 'Diploma dermatologie, acne en huidverzorging'],
  pl: ['Kto stoi za naszymi poradnikami', 'AcneTrack tworzy poradniki i narzędzia na podstawie opublikowanych badań i oficjalnych ulotek. Lekarze współtworzą nasze treści.', 'Rada medyczna', 'Dyplom z dermatologii, trądzik i pielęgnacja skóry'],
  sv: ['Bakom våra guider', 'AcneTrack bygger sina guider och verktyg på publicerade studier och officiella produktblad. Läkare bidrar till vårt innehåll.', 'Medicinskt råd', 'Diplom i dermatologi, akne och hudvård'],
  da: ['Bag vores guides', 'AcneTrack bygger sine guides og værktøjer på offentliggjorte studier og officielle indlægssedler. Læger bidrager til vores indhold.', 'Medicinsk råd', 'Diplom i dermatologi, akne og hudpleje'],
  nb: ['Bak guidene våre', 'AcneTrack bygger guidene og verktøyene sine på publiserte studier og offisielle pakningsvedlegg. Leger bidrar til innholdet vårt.', 'Medisinsk råd', 'Diplom i dermatologi, akne og hudpleie'],
  fi: ['Oppaidemme takana', 'AcneTrack laatii oppaansa ja työkalunsa julkaistujen tutkimusten ja virallisten pakkausselosteiden pohjalta. Lääkärit osallistuvat sisältöjemme tekoon.', 'Lääketieteellinen neuvosto', 'Ihotautien diplomi, akne ja ihonhoito'],
  cs: ['Kdo stojí za našimi průvodci', 'AcneTrack tvoří průvodce a nástroje na základě publikovaných studií a oficiálních příbalových informací. Na obsahu se podílejí lékaři.', 'Lékařská rada', 'Diplom z dermatologie, akné a péče o pleť'],
  ro: ['În spatele ghidurilor noastre', 'AcneTrack își construiește ghidurile și instrumentele pe baza studiilor publicate și a prospectelor oficiale. Medici contribuie la conținutul nostru.', 'Consiliu medical', 'Diplomă în dermatologie, acnee și îngrijirea pielii'],
  el: ['Πίσω από τους οδηγούς μας', 'Το AcneTrack βασίζει τους οδηγούς και τα εργαλεία του σε δημοσιευμένες μελέτες και επίσημα φύλλα οδηγιών. Γιατροί συμβάλλουν στο περιεχόμενό μας.', 'Ιατρικό συμβούλιο', 'Δίπλωμα δερματολογίας, ακμή και φροντίδα δέρματος'],
  he: ['מאחורי המדריכים שלנו', 'AcneTrack בונה את המדריכים והכלים שלה על סמך מחקרים שפורסמו ועלונים רשמיים. רופאים תורמים לתוכן שלנו.', 'הוועדה הרפואית', 'דיפלומה ברפואת עור, אקנה וטיפוח העור'],
  ko: ['가이드를 만드는 사람들', 'AcneTrack은 발표된 연구와 공식 제품 설명서를 바탕으로 가이드와 도구를 만듭니다. 의사들이 콘텐츠 제작에 참여합니다.', '의료 자문단', '피부과 디플로마, 여드름과 피부 관리'],
};
for (const [l, [h, lead, role, zain]] of Object.entries(PPL)) Object.assign(EXTRA[l], { 'ppl.h': h, 'ppl.lead': lead, 'ppl.role': role, 'ppl.line.zain-maqbool': zain });
