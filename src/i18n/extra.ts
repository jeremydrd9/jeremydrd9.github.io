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

/* Bloc des médecins en bas des guides et outils : titre, phrase, rôle. */
const PPL: Record<string, [h: string, lead: string, role: string]> = {
  en: ['Behind our guides', 'AcneTrack builds its guides and tools from published studies and official labels. Health and skincare professionals contribute to our content.', 'Medical Board'],
  fr: ['Derrière nos guides', "AcneTrack construit ses guides et ses outils à partir d'études publiées et de notices officielles. Des professionnels de la santé et de la peau contribuent à nos contenus.", 'Comité médical'],
  de: ['Hinter unseren Ratgebern', 'AcneTrack erstellt seine Ratgeber und Tools auf Basis veröffentlichter Studien und offizieller Produktinformationen. Fachleute aus Medizin und Hautpflege wirken an unseren Inhalten mit.', 'Medizinischer Beirat'],
  es: ['Detrás de nuestras guías', 'AcneTrack elabora sus guías y herramientas a partir de estudios publicados y prospectos oficiales. Profesionales de la salud y del cuidado de la piel colaboran en nuestros contenidos.', 'Comité médico'],
  it: ['Dietro le nostre guide', 'AcneTrack crea guide e strumenti a partire da studi pubblicati e schede ufficiali. Professionisti della salute e della cura della pelle contribuiscono ai nostri contenuti.', 'Comitato medico'],
  pt: ['Por trás dos nossos guias', 'A AcneTrack cria os guias e as ferramentas a partir de estudos publicados e bulas oficiais. Profissionais de saúde e de cuidados com a pele contribuem para o nosso conteúdo.', 'Conselho médico'],
  nl: ['Achter onze gidsen', 'AcneTrack baseert zijn gidsen en tools op gepubliceerde studies en officiële bijsluiters. Professionals uit de zorg en huidverzorging dragen bij aan onze inhoud.', 'Medische raad'],
  pl: ['Kto stoi za naszymi poradnikami', 'AcneTrack tworzy poradniki i narzędzia na podstawie opublikowanych badań i oficjalnych ulotek. Specjaliści od zdrowia i pielęgnacji skóry współtworzą nasze treści.', 'Rada medyczna'],
  sv: ['Bakom våra guider', 'AcneTrack bygger sina guider och verktyg på publicerade studier och officiella produktblad. Yrkesverksamma inom vård och hudvård bidrar till vårt innehåll.', 'Medicinskt råd'],
  da: ['Bag vores guides', 'AcneTrack bygger sine guides og værktøjer på offentliggjorte studier og officielle indlægssedler. Fagfolk inden for sundhed og hudpleje bidrager til vores indhold.', 'Medicinsk råd'],
  nb: ['Bak guidene våre', 'AcneTrack bygger guidene og verktøyene sine på publiserte studier og offisielle pakningsvedlegg. Fagfolk innen helse og hudpleie bidrar til innholdet vårt.', 'Medisinsk råd'],
  fi: ['Oppaidemme takana', 'AcneTrack laatii oppaansa ja työkalunsa julkaistujen tutkimusten ja virallisten pakkausselosteiden pohjalta. Terveyden ja ihonhoidon ammattilaiset osallistuvat sisältöjemme tekoon.', 'Lääketieteellinen neuvosto'],
  cs: ['Kdo stojí za našimi průvodci', 'AcneTrack tvoří průvodce a nástroje na základě publikovaných studií a oficiálních příbalových informací. Na obsahu se podílejí odborníci na zdraví a péči o pleť.', 'Lékařská rada'],
  ro: ['În spatele ghidurilor noastre', 'AcneTrack își construiește ghidurile și instrumentele pe baza studiilor publicate și a prospectelor oficiale. Profesioniști din sănătate și îngrijirea pielii contribuie la conținutul nostru.', 'Consiliu medical'],
  el: ['Πίσω από τους οδηγούς μας', 'Το AcneTrack βασίζει τους οδηγούς και τα εργαλεία του σε δημοσιευμένες μελέτες και επίσημα φύλλα οδηγιών. Επαγγελματίες υγείας και περιποίησης δέρματος συμβάλλουν στο περιεχόμενό μας.', 'Ιατρικό συμβούλιο'],
  he: ['מאחורי המדריכים שלנו', 'AcneTrack בונה את המדריכים והכלים שלה על סמך מחקרים שפורסמו ועלונים רשמיים. אנשי מקצוע מתחומי הבריאות וטיפוח העור תורמים לתוכן שלנו.', 'הוועדה הרפואית'],
  ko: ['가이드를 만드는 사람들', 'AcneTrack은 발표된 연구와 공식 제품 설명서를 바탕으로 가이드와 도구를 만듭니다. 의료 및 스킨케어 전문가들이 콘텐츠 제작에 참여합니다.', '의료 자문단'],
};
for (const [l, [h, lead, role]] of Object.entries(PPL)) Object.assign(EXTRA[l], { 'ppl.h': h, 'ppl.lead': lead, 'ppl.role': role });

/* Par personne : métier et titre, puis domaines. Malaika est technologue (BSc Dermatology Technology), pas dermatologue ni médecin ; Zain est médecin avec un Diploma in Dermatology. */
const WHO: Record<string, [zJob: string, zFocus: string, mJob: string, mFocus: string]> = {
  en: ['Medical doctor, Diploma in Dermatology', 'Acne, hormonal acne, acne scars, skin health', 'Dermatology technologist', 'Cosmetic dermatology, daily skin care, cosmetic chemistry'],
  fr: ['Médecin, diplômé en dermatologie', "Acné, acné hormonale, cicatrices d'acné, santé de la peau", 'Technologue en dermatologie', 'Dermatologie cosmétique, soins quotidiens, chimie cosmétique'],
  de: ['Arzt, Diplom in Dermatologie', 'Akne, hormonelle Akne, Aknenarben, Hautgesundheit', 'Dermatologie-Technologin', 'Kosmetische Dermatologie, tägliche Hautpflege, Kosmetikchemie'],
  es: ['Médico, diploma en dermatología', 'Acné, acné hormonal, cicatrices de acné, salud de la piel', 'Tecnóloga en dermatología', 'Dermatología cosmética, cuidado diario, química cosmética'],
  it: ['Medico, diploma in dermatologia', 'Acne, acne ormonale, cicatrici da acne, salute della pelle', 'Tecnologa in dermatologia', 'Dermatologia cosmetica, cura quotidiana, chimica cosmetica'],
  pt: ['Médico, diploma em dermatologia', 'Acne, acne hormonal, cicatrizes de acne, saúde da pele', 'Tecnóloga em dermatologia', 'Dermatologia cosmética, cuidados diários, química cosmética'],
  nl: ['Arts, diploma dermatologie', 'Acne, hormonale acne, acnelittekens, huidgezondheid', 'Dermatologisch technoloog', 'Cosmetische dermatologie, dagelijkse huidverzorging, cosmetische chemie'],
  pl: ['Lekarz, dyplom z dermatologii', 'Trądzik, trądzik hormonalny, blizny potrądzikowe, zdrowie skóry', 'Technolożka dermatologii', 'Dermatologia kosmetyczna, codzienna pielęgnacja, chemia kosmetyczna'],
  sv: ['Läkare, diplom i dermatologi', 'Akne, hormonell akne, akneärr, hudhälsa', 'Dermatologiteknolog', 'Kosmetisk dermatologi, daglig hudvård, kosmetisk kemi'],
  da: ['Læge, diplom i dermatologi', 'Akne, hormonel akne, aknear, hudsundhed', 'Dermatologiteknolog', 'Kosmetisk dermatologi, daglig hudpleje, kosmetisk kemi'],
  nb: ['Lege, diplom i dermatologi', 'Akne, hormonell akne, aknearr, hudhelse', 'Dermatologiteknolog', 'Kosmetisk dermatologi, daglig hudpleie, kosmetisk kjemi'],
  fi: ['Lääkäri, ihotautien diplomi', 'Akne, hormonaalinen akne, aknearvet, ihon terveys', 'Dermatologian teknologi', 'Kosmeettinen dermatologia, päivittäinen ihonhoito, kosmetiikkakemia'],
  cs: ['Lékař, diplom z dermatologie', 'Akné, hormonální akné, jizvy po akné, zdraví pleti', 'Dermatologická technoložka', 'Kosmetická dermatologie, každodenní péče, kosmetická chemie'],
  ro: ['Medic, diplomă în dermatologie', 'Acnee, acnee hormonală, cicatrici de acnee, sănătatea pielii', 'Tehnolog în dermatologie', 'Dermatologie cosmetică, îngrijire zilnică, chimie cosmetică'],
  el: ['Γιατρός, δίπλωμα δερματολογίας', 'Ακμή, ορμονική ακμή, ουλές ακμής, υγεία του δέρματος', 'Τεχνολόγος δερματολογίας', 'Αισθητική δερματολογία, καθημερινή περιποίηση, χημεία καλλυντικών'],
  he: ['רופא, דיפלומה ברפואת עור', 'אקנה, אקנה הורמונלי, צלקות אקנה, בריאות העור', 'טכנולוגית דרמטולוגיה', 'דרמטולוגיה קוסמטית, טיפוח יומיומי, כימיה קוסמטית'],
  ko: ['의사, 피부과 디플로마', '여드름, 호르몬성 여드름, 여드름 흉터, 피부 건강', '피부과학 테크놀로지스트', '미용 피부과학, 데일리 스킨케어, 화장품 화학'],
};
for (const [l, [zJob, zFocus, mJob, mFocus]] of Object.entries(WHO)) Object.assign(EXTRA[l], {
  'ppl.job.zain-maqbool': zJob, 'ppl.focus.zain-maqbool': zFocus, 'ppl.job.malaika-afzal': mJob, 'ppl.focus.malaika-afzal': mFocus,
});
