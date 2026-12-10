// Contrôle qualité des contenus, lancé avant chaque build. Un échec bloque la publication.
// Règles : sources dans la liste fermée, promesses interdites, pas de tiret long, longueur et liens internes minimum.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'src/content';
const SOURCE_DOMAINS = [
  'aad.org', 'nice.org.uk', 'nhs.uk', 'cochranelibrary.com', 'cochrane.org', 'pubmed.ncbi.nlm.nih.gov', 'ncbi.nlm.nih.gov',
  'jaad.org', 'jamanetwork.com', 'bmj.com', 'thelancet.com', 'nejm.org', 'onlinelibrary.wiley.com', 'sciencedirect.com',
  'link.springer.com', 'nature.com', 'academic.oup.com', 'has-sante.fr', 'ansm.sante.fr', 'sfdermato.org', 'awmf.org',
  'register.awmf.org', 'bfarm.de', 'who.int', 'ema.europa.eu', 'fda.gov', 'cdc.gov', 'medlineplus.gov', 'dermnetnz.org', 'doi.org', 'library.scconline.org', 'dailymed.nlm.nih.gov', 'ecfr.gov', 'aafp.org', 'pdr.net',
];
const BANNED = {
  en: [/\bcures? (your )?acne\b/i, /\bguaranteed\b/i, /\bmiracle\b/i, /\bovernight cure\b/i, /\bget rid of acne forever\b/i, /\breplaces? (a|your) dermatologist\b/i, /\bclinically proven\b/i],
  fr: [/\bguérit l'acné\b/i, /\bgaranti/i, /\bmiracle\b/i, /\bpeau nette\b/i, /\bremplace (un|ton|votre) dermatologue\b/i, /\bcliniquement prouvé/i],
  de: [/\bheilt akne\b/i, /\bgarantiert\b/i, /\bwunder(mittel)?\b/i, /\bersetzt (den|die|einen|eine) haut[aä]rzt/i, /\bklinisch bewiesen\b/i],
};
// Un outil vaut par l'outil lui-même, la FAQ et ses données : son texte peut être plus court qu'un guide.
const MIN_WORDS = { guides: 900, tools: 400 }, MIN_INTERNAL_LINKS = 2;

const errors = [];
const files = (dir) => fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? files(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : []) : [];

for (const file of files(ROOT)) {
  const [, collection, lang] = path.relative(ROOT, file).split(path.sep).length === 3 ? ['', ...path.relative(ROOT, file).split(path.sep)] : [];
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fail = (msg) => errors.push(`${file}: ${msg}`);
  if (!m) { fail('en-tête (frontmatter) manquant'); continue; }
  const [, front, body] = m;
  const draft = /^draft:\s*true\s*$/m.test(front);
  const text = (front.replace(/^\s*#.*$/gm, '') + '\n' + body);

  if (/[—–]/.test(text)) fail('tiret long ou demi-cadratin interdit (utiliser virgule, point ou deux-points)');
  for (const re of BANNED[lang] || []) { const hit = text.match(re); if (hit && !/never claim|n'affirmons jamais|nie behaupten/i.test(text)) fail(`promesse interdite : « ${hit[0]} »`); }

  if (collection !== 'guides' && collection !== 'tools') continue;
  for (const [, url] of front.matchAll(/^\s*url:\s*"?([^"\s]+)"?\s*$/gm)) {
    const host = new URL(url).hostname.replace(/^www\./, '');
    if (!SOURCE_DOMAINS.some((d) => host === d || host.endsWith('.' + d))) fail(`source hors liste fermée : ${host}`);
  }
  if (draft) continue;
  const words = body.replace(/[#*|>\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  // Coréen et finnois agglutinent : moins de mots pour le même contenu.
  const min = Math.round(MIN_WORDS[collection] * (['ko', 'fi'].includes(lang) ? 0.7 : 1));
  if (words < min) fail(`trop court : ${words} mots (minimum ${min})`);
  const internal = [...body.matchAll(/\]\((\/[^)]*)\)/g)].length;
  if (internal < MIN_INTERNAL_LINKS) fail(`liens internes : ${internal} (minimum ${MIN_INTERNAL_LINKS})`);
  if (!/^faq:\s*\n\s+- q:/m.test(front)) fail('FAQ manquante');
  if (collection === 'guides' && !/^summary:\s*\n\s+- /m.test(front)) fail('« En bref » manquant (champ summary, 3 à 6 phrases)');
}

if (errors.length) { console.error('Contrôle qualité : ' + errors.length + ' problème(s)\n' + errors.map((e) => '  ✗ ' + e).join('\n')); process.exit(1); }
console.log('Contrôle qualité : ' + files(ROOT).length + ' fichier(s), rien à signaler.');
