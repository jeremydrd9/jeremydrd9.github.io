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
  pt: ['Por trás dos nossos guias', 'A AcneTrack cria os guias e as ferramentas a partir de estudos publicados e bulas oficiais. Profissionais de saúde e de cuidados com a pele contribuem para o nosso conteúdo.', 'Comitê médico'],
  nl: ['Achter onze gidsen', 'AcneTrack baseert zijn gidsen en tools op gepubliceerde studies en officiële bijsluiters. Professionals uit de zorg en huidverzorging dragen bij aan onze inhoud.', 'Medische adviesraad'],
  pl: ['Kto stoi za naszymi poradnikami', 'AcneTrack tworzy poradniki i narzędzia na podstawie opublikowanych badań i oficjalnych ulotek. Specjaliści od zdrowia i pielęgnacji skóry współtworzą nasze treści.', 'Rada medyczna'],
  sv: ['Bakom våra guider', 'AcneTrack bygger sina guider och verktyg på publicerade studier och officiella produktblad. Yrkesverksamma inom vård och hudvård bidrar till vårt innehåll.', 'Medicinsk expertpanel'],
  da: ['Bag vores guides', 'AcneTrack bygger sine guides og værktøjer på offentliggjorte studier og officielle indlægssedler. Fagfolk inden for sundhed og hudpleje bidrager til vores indhold.', 'Medicinsk ekspertpanel'],
  nb: ['Bak guidene våre', 'AcneTrack bygger guidene og verktøyene sine på publiserte studier og offisielle pakningsvedlegg. Fagfolk innen helse og hudpleie bidrar til innholdet vårt.', 'Medisinsk fagråd'],
  fi: ['Oppaidemme takana', 'AcneTrack laatii oppaansa ja työkalunsa julkaistujen tutkimusten ja virallisten pakkausselosteiden pohjalta. Terveyden ja ihonhoidon ammattilaiset osallistuvat sisältöjemme tekoon.', 'Lääketieteellinen asiantuntijaryhmä'],
  cs: ['Kdo stojí za našimi průvodci', 'AcneTrack tvoří průvodce a nástroje na základě publikovaných studií a oficiálních příbalových informací. Na obsahu se podílejí odborníci na zdraví a péči o pleť.', 'Lékařská rada'],
  ro: ['În spatele ghidurilor noastre', 'AcneTrack își construiește ghidurile și instrumentele pe baza studiilor publicate și a prospectelor oficiale. Profesioniști din sănătate și îngrijirea pielii contribuie la conținutul nostru.', 'Comitet medical'],
  el: ['Πίσω από τους οδηγούς μας', 'Το AcneTrack βασίζει τους οδηγούς και τα εργαλεία του σε δημοσιευμένες μελέτες και επίσημα φύλλα οδηγιών. Επαγγελματίες υγείας και περιποίησης δέρματος συμβάλλουν στο περιεχόμενό μας.', 'Ιατρική επιτροπή'],
  he: ['מאחורי המדריכים שלנו', 'AcneTrack בונה את המדריכים והכלים שלה על סמך מחקרים שפורסמו ועלונים רשמיים. אנשי מקצוע מתחומי הבריאות וטיפוח העור תורמים לתוכן שלנו.', 'הצוות הרפואי המייעץ'],
  ko: ['가이드를 만드는 사람들', 'AcneTrack은 발표된 연구와 공식 제품 설명서를 바탕으로 가이드와 도구를 만듭니다. 의료 및 스킨케어 전문가들이 콘텐츠 제작에 참여합니다.', '의료 자문단'],
};
for (const [l, [h, lead, role]] of Object.entries(PPL)) Object.assign(EXTRA[l], { 'ppl.h': h, 'ppl.lead': lead, 'ppl.role': role });

/* Bloc médecins, version du 17 déc 2026 : chiffre réel de l'app (plus de 300 000 scans). Phrase Skinive retirée le 18 déc (Jérémy). */
const PPL2: Record<string, [h: string, lead: string]> = {
  en: ['The science behind AcneTrack', 'More than 300,000 face scans have been run in the AcneTrack app. Our guides and free tools are built from published studies and official product labels, and health and skincare professionals contribute to our content.'],
  fr: ['La science derrière AcneTrack', "Plus de 300 000 scans de visage ont été réalisés dans l'app AcneTrack. Nos guides et nos outils gratuits s'appuient sur des études publiées et des notices officielles, et des professionnels de la santé et de la peau contribuent à nos contenus."],
  de: ['Die Wissenschaft hinter AcneTrack', 'In der AcneTrack-App wurden bereits über 300.000 Gesichtsscans durchgeführt. Unsere Ratgeber und kostenlosen Tools beruhen auf veröffentlichten Studien und offiziellen Produktinformationen, und Fachleute aus Medizin und Hautpflege wirken an unseren Inhalten mit.'],
  es: ['La ciencia detrás de AcneTrack', 'En la app AcneTrack ya se han hecho más de 300.000 escaneos faciales. Nuestras guías y herramientas gratuitas se basan en estudios publicados y prospectos oficiales, y profesionales de la salud y del cuidado de la piel colaboran en nuestros contenidos.'],
  it: ['La scienza dietro AcneTrack', "Nell'app AcneTrack sono già state fatte più di 300.000 scansioni del viso. Le nostre guide e i nostri strumenti gratuiti si basano su studi pubblicati e schede ufficiali, e professionisti della salute e della cura della pelle contribuiscono ai nostri contenuti."],
  pt: ['A ciência por trás da AcneTrack', 'Já foram feitos mais de 300.000 escaneamentos faciais no app AcneTrack. Nossos guias e ferramentas gratuitas se baseiam em estudos publicados e bulas oficiais, e profissionais de saúde e de cuidados com a pele contribuem para o nosso conteúdo.'],
  nl: ['De wetenschap achter AcneTrack', 'In de AcneTrack-app zijn al meer dan 300.000 gezichtsscans gedaan. Onze gidsen en gratis tools zijn gebaseerd op gepubliceerde studies en officiële bijsluiters, en professionals uit de zorg en huidverzorging dragen bij aan onze inhoud.'],
  pl: ['Nauka stojąca za AcneTrack', 'W aplikacji AcneTrack wykonano już ponad 300 000 skanów twarzy. Nasze poradniki i darmowe narzędzia opierają się na opublikowanych badaniach i oficjalnych ulotkach, a specjaliści od zdrowia i pielęgnacji skóry współtworzą nasze treści.'],
  sv: ['Vetenskapen bakom AcneTrack', 'Över 300 000 ansiktsskanningar har redan gjorts i AcneTrack-appen. Våra guider och gratisverktyg bygger på publicerade studier och officiella produktblad, och yrkesverksamma inom vård och hudvård bidrar till vårt innehåll.'],
  da: ['Videnskaben bag AcneTrack', 'Der er allerede lavet over 300.000 ansigtsscanninger i AcneTrack-appen. Vores guides og gratis værktøjer bygger på offentliggjorte studier og officielle indlægssedler, og fagfolk inden for sundhed og hudpleje bidrager til vores indhold.'],
  nb: ['Vitenskapen bak AcneTrack', 'Det er allerede gjort over 300 000 ansiktsskanninger i AcneTrack-appen. Guidene og gratisverktøyene våre bygger på publiserte studier og offisielle pakningsvedlegg, og fagfolk innen helse og hudpleie bidrar til innholdet vårt.'],
  fi: ['AcneTrackin taustalla oleva tiede', 'AcneTrack-sovelluksessa on tehty jo yli 300 000 kasvoskannausta. Oppaamme ja ilmaiset työkalumme perustuvat julkaistuihin tutkimuksiin ja virallisiin pakkausselosteisiin, ja terveyden ja ihonhoidon ammattilaiset osallistuvat sisältöjemme tekoon.'],
  cs: ['Věda za AcneTrack', 'V aplikaci AcneTrack už proběhlo přes 300 000 skenů obličeje. Naši průvodci a bezplatné nástroje vycházejí z publikovaných studií a oficiálních příbalových informací a na obsahu se podílejí odborníci na zdraví a péči o pleť.'],
  ro: ['Știința din spatele AcneTrack', 'În aplicația AcneTrack s-au făcut deja peste 300.000 de scanări ale feței. Ghidurile și instrumentele noastre gratuite se bazează pe studii publicate și prospecte oficiale, iar profesioniști din sănătate și îngrijirea pielii contribuie la conținutul nostru.'],
  el: ['Η επιστήμη πίσω από το AcneTrack', 'Στην εφαρμογή AcneTrack έχουν γίνει ήδη πάνω από 300.000 σαρώσεις προσώπου. Οι οδηγοί και τα δωρεάν εργαλεία μας βασίζονται σε δημοσιευμένες μελέτες και επίσημα φύλλα οδηγιών, και επαγγελματίες υγείας και περιποίησης δέρματος συμβάλλουν στο περιεχόμενό μας.'],
  he: ['המדע מאחורי AcneTrack', 'באפליקציית AcneTrack כבר בוצעו יותר מ־300,000 סריקות פנים. המדריכים והכלים החינמיים שלנו מבוססים על מחקרים שפורסמו ועל עלונים רשמיים, ואנשי מקצוע מתחומי הבריאות וטיפוח העור תורמים לתוכן שלנו.'],
  ko: ['AcneTrack을 뒷받침하는 과학', 'AcneTrack 앱에서 이미 30만 건이 넘는 얼굴 스캔이 이루어졌습니다. 가이드와 무료 도구는 발표된 연구와 공식 제품 설명서를 바탕으로 만들며, 의료 및 스킨케어 전문가들이 콘텐츠 제작에 참여합니다.'],
};
for (const [l, [h, lead]] of Object.entries(PPL2)) Object.assign(EXTRA[l], { 'ppl.h': h, 'ppl.lead': lead });

/* Par personne : métier et titre, puis domaines. Malaika a un BSc in Dermatology Technology, pas dermatologue ni médecin ; « technologue en dermatologie » est un calque, ne pas l'employer ; Zain est médecin avec un Diploma in Dermatology. */
const WHO: Record<string, [zJob: string, zFocus: string, mJob: string, mFocus: string]> = {
  en: ['Medical doctor, Diploma in Dermatology', 'Acne, hormonal acne, acne scars, skin health', 'Skincare specialist', 'Cosmetic dermatology, aesthetic treatments, cosmetic chemistry'],
  fr: ['Médecin, diplômé en dermatologie', "Acné, acné hormonale, cicatrices d'acné, santé de la peau", 'Spécialiste des soins de la peau', 'Dermatologie cosmétique, soins esthétiques, chimie cosmétique'],
  de: ['Arzt mit Zusatzdiplom in Dermatologie', 'Akne, hormonelle Akne, Aknenarben, Hautgesundheit', 'Hautpflege-Expertin', 'Kosmetische Dermatologie, ästhetische Behandlungen, Kosmetikchemie'],
  es: ['Médico con diplomado en dermatología', 'Acné, acné hormonal, cicatrices de acné, salud de la piel', 'Especialista en cuidado de la piel', 'Dermatología cosmética, tratamientos estéticos, química cosmética'],
  it: ['Medico con diploma in dermatologia', 'Acne, acne ormonale, cicatrici da acne, salute della pelle', 'Specialista nella cura della pelle', 'Dermatologia cosmetica, trattamenti estetici, chimica cosmetica'],
  pt: ['Médico com diploma em dermatologia', 'Acne, acne hormonal, cicatrizes de acne, saúde da pele', 'Especialista em cuidados com a pele', 'Dermatologia cosmética, tratamentos estéticos, química cosmética'],
  nl: ['Arts met diploma dermatologie', 'Acne, hormonale acne, acnelittekens, huidgezondheid', 'Specialist in huidverzorging', 'Cosmetische dermatologie, esthetische behandelingen, cosmetische chemie'],
  pl: ['Lekarz z dyplomem z dermatologii', 'Trądzik, trądzik hormonalny, blizny potrądzikowe, zdrowie skóry', 'Specjalistka ds. pielęgnacji skóry', 'Dermatologia kosmetyczna, zabiegi estetyczne, chemia kosmetyczna'],
  sv: ['Läkare med diplom i dermatologi', 'Akne, hormonell akne, akneärr, hudhälsa', 'Hudvårdsspecialist', 'Kosmetisk dermatologi, estetiska behandlingar, kosmetisk kemi'],
  da: ['Læge med diplom i dermatologi', 'Akne, hormonel akne, aknear, hudsundhed', 'Hudplejespecialist', 'Kosmetisk dermatologi, æstetiske behandlinger, kosmetisk kemi'],
  nb: ['Lege med diplom i dermatologi', 'Akne, hormonell akne, aknearr, hudhelse', 'Hudpleiespesialist', 'Kosmetisk dermatologi, estetiske behandlinger, kosmetisk kjemi'],
  fi: ['Lääkäri, dermatologian diplomi', 'Akne, hormonaalinen akne, aknearvet, ihon terveys', 'Ihonhoidon asiantuntija', 'Kosmeettinen dermatologia, esteettiset hoidot, kosmetiikkakemia'],
  cs: ['Lékař s diplomem z dermatologie', 'Akné, hormonální akné, jizvy po akné, zdraví pleti', 'Specialistka na péči o pleť', 'Kosmetická dermatologie, estetická ošetření, kosmetická chemie'],
  ro: ['Medic cu diplomă în dermatologie', 'Acnee, acnee hormonală, cicatrici de acnee, sănătatea pielii', 'Specialistă în îngrijirea pielii', 'Dermatologie cosmetică, tratamente estetice, chimie cosmetică'],
  el: ['Γιατρός με δίπλωμα δερματολογίας', 'Ακμή, ορμονική ακμή, ουλές ακμής, υγεία του δέρματος', 'Ειδικός στην περιποίηση δέρματος', 'Κοσμητική δερματολογία, αισθητικές θεραπείες, χημεία καλλυντικών'],
  he: ['רופא, בעל דיפלומה בדרמטולוגיה', 'אקנה, אקנה הורמונלי, צלקות אקנה, בריאות העור', 'מומחית לטיפוח העור', 'דרמטולוגיה קוסמטית, טיפולים אסתטיים, כימיה קוסמטית'],
  ko: ['의사, 피부과학 디플로마', '여드름, 호르몬성 여드름, 여드름 흉터, 피부 건강', '스킨케어 전문가', '미용 피부과학, 에스테틱 케어, 화장품 화학'],
};
for (const [l, [zJob, zFocus, mJob, mFocus]] of Object.entries(WHO)) Object.assign(EXTRA[l], {
  'ppl.job.zain-maqbool': zJob, 'ppl.focus.zain-maqbool': zFocus, 'ppl.job.malaika-afzal': mJob, 'ppl.focus.malaika-afzal': mFocus,
});

/* Pages de confiance : libellés du pied de page. Le lien ne s'affiche que dans les langues où la page existe. */
Object.assign(EXTRA.en, { 'foot.editorial': 'Editorial policy', 'foot.method': 'How we rate' });
Object.assign(EXTRA.fr, { 'foot.editorial': 'Politique éditoriale', 'foot.method': 'Notre méthode de notation' });
Object.assign(EXTRA.de, { 'foot.editorial': 'Redaktionelle Richtlinien', 'foot.method': 'So bewerten wir' });
Object.assign(EXTRA.es, { 'foot.editorial': 'Política editorial', 'foot.method': 'Cómo calificamos' });
Object.assign(EXTRA.it, { 'foot.editorial': 'Politica editoriale', 'foot.method': 'Come valutiamo' });
Object.assign(EXTRA.pt, { 'foot.editorial': 'Política editorial', 'foot.method': 'Como avaliamos' });
Object.assign(EXTRA.nl, { 'foot.editorial': 'Redactioneel beleid', 'foot.method': 'Zo beoordelen we' });
Object.assign(EXTRA.pl, { 'foot.editorial': 'Zasady redakcyjne', 'foot.method': 'Jak oceniamy produkty' });
Object.assign(EXTRA.sv, { 'foot.editorial': 'Redaktionell policy', 'foot.method': 'Så sätter vi betyg' });
Object.assign(EXTRA.da, { 'foot.editorial': 'Redaktionelle retningslinjer', 'foot.method': 'Sådan vurderer vi' });
Object.assign(EXTRA.nb, { 'foot.editorial': 'Redaksjonelle retningslinjer', 'foot.method': 'Slik vurderer vi' });
Object.assign(EXTRA.fi, { 'foot.editorial': 'Toimitukselliset periaatteet', 'foot.method': 'Näin arvioimme' });
Object.assign(EXTRA.cs, { 'foot.editorial': 'Redakční zásady', 'foot.method': 'Jak hodnotíme' });
Object.assign(EXTRA.ro, { 'foot.editorial': 'Politica editorială', 'foot.method': 'Cum evaluăm' });
Object.assign(EXTRA.el, { 'foot.editorial': 'Συντακτική πολιτική', 'foot.method': 'Πώς βαθμολογούμε' });
Object.assign(EXTRA.he, { 'foot.editorial': 'מדיניות העריכה', 'foot.method': 'איך אנחנו מדרגים' });
Object.assign(EXTRA.ko, { 'foot.editorial': '편집 원칙', 'foot.method': '평가 방법' });
