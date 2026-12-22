/* Interface commune des outils d'ingrédients : formulaire, coller, recherche produit, verdict, lignes signalées,
   liste complète, partage par lien et dernières vérifications (gardées dans le navigateur, jamais envoyées). */
import { splitInci } from './inci';

export type Item = { name: string; note?: string; badge: string; cls: string; group?: string };
export type Pill = { n: number; label: string; cls: string };
/* Compteurs du verdict : un par niveau présent. */
export const pillEls = (pills: Pill[]) => pills.filter((p) => p.n > 0).map((p) => {
  const e = document.createElement('span'); e.className = 'rate ' + p.cls;
  const b = document.createElement('b'); b.textContent = String(p.n); e.append(b, p.label); return e;
});
export type Result = {
  state: 'high' | 'mid' | 'ok' | 'none';
  headline: string; sub: string; coverage?: string;
  flagged: Item[]; all: Item[]; allLabel: string;
  pills?: Pill[];
  event: Record<string, unknown>;
};
type Product = { s: string; b: string; n: string; i: string; img: string };
type Recent = { l: string; s?: string; i?: string };
type Source = 'typed' | 'paste' | 'example' | 'search' | 'recent' | 'link';

export function mountInciTool(id: string, tool: string, analyze: (input: string, S: Record<string, string>) => Result | null) {
  const root = document.getElementById(id)!;
  const S: Record<string, string> = JSON.parse(root.dataset.strings!);
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const input = $<HTMLTextAreaElement>('textarea');
  const out = $('.tool-out');
  const search = $<HTMLInputElement>('.tool-search input');
  const hits = $<HTMLUListElement>('.tool-hits');
  const smooth: ScrollBehavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const el = (tag: string, cls: string, text?: string) => { const e = document.createElement(tag); e.className = cls; if (text != null) e.textContent = text; return e; };
  /* Listes de marque souvent en capitales : « CETEARYL ALCOHOL » s'affiche « Cetearyl Alcohol ». */
  const nice = (s: string) => /[a-z]/.test(s) ? s : s.toLowerCase().replace(/(^|[\s(\/-])([a-z])/g, (_, a, b) => a + b.toUpperCase());
  const row = (i: Item) => {
    const li = el('li', 'ing' + (i.cls ? ' is-' + i.cls : '')), main = el('div', 'ing-main');
    main.append(el('strong', '', nice(i.name)));
    if (i.note) main.append(el('span', 'ing-note', i.note));
    li.append(main, el('span', 'rate ' + i.cls, i.badge));
    return li;
  };
  let product: Product | null = null;

  /* Zone de saisie : grandit avec le texte au lieu d'afficher une barre de défilement. */
  const grow = () => { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight + 2, 340) + 'px'; };

  /* Produits connus : chargés une seule fois, au premier besoin. */
  let products: Promise<Product[]> | null = null;
  const loadProducts = () => products ??= fetch('/data/products.json').then((r) => r.json()).catch(() => []);

  const RKEY = 'at_recent_' + tool;
  const recents = (): Recent[] => { try { return JSON.parse(localStorage.getItem(RKEY) || '[]'); } catch { return []; } };
  function remember(r: Recent) {
    const list = [r, ...recents().filter((x) => x.l !== r.l)].slice(0, 4);
    try { localStorage.setItem(RKEY, JSON.stringify(list)); } catch { /* navigation privée */ }
    drawRecents();
  }
  function drawRecents() {
    const list = recents(), box = $('.tool-recent');
    box.hidden = !list.length;
    box.querySelector('div')!.replaceChildren(...list.map((r) => {
      const b = el('button', 'tool-chip', r.l) as HTMLButtonElement; b.type = 'button';
      b.addEventListener('click', async () => {
        const p = r.s ? (await loadProducts()).find((x) => x.s === r.s) : null;
        if (p) choose(p, 'recent'); else if (r.i) { product = null; input.value = r.i; grow(); run('recent'); }
      });
      return b;
    }));
  }
  const shortLabel = (text: string) => {
    const rows = splitInci(text), main = rows.filter((r) => !/^(aqua|water|eau|glycerin|glycerine)\b/i.test(r.raw));
    const names = (main.length ? main : rows).slice(0, 2).map((r) => nice(r.raw)).join(', ');
    return names.length > 34 ? names.slice(0, 33).trimEnd() + '…' : names;
  };

  function run(source: Source = 'typed') {
    const r = analyze(input.value, S);
    if (!r) { input.focus(); input.setAttribute('placeholder', S.empty); return; }
    out.dataset.state = r.state;
    const app = $('.resapp');
    $('.resapp-h').textContent = r.state === 'high' || r.state === 'mid' ? app.dataset.flagged! : app.dataset.clear!;
    const forEl = $('.verdict-for');
    forEl.hidden = !product;
    if (product) forEl.textContent = `${product.b} ${product.n}`;
    /* Fiche produit (anglais seulement pour l'instant). */
    $('.verdict-acts .verdict-page')?.remove();
    if (product && root.dataset.pages) {
      const a = el('a', 'verdict-btn verdict-page', S.page) as HTMLAnchorElement; a.href = `/products/${product.s}/`;
      $('.verdict-acts').append(a);
    }
    $('.verdict-h').textContent = r.headline;
    $('.verdict-p').textContent = r.sub;
    $('.verdict-cov').textContent = r.coverage ?? '';
    $('.verdict-pills').replaceChildren(...pillEls(r.pills ?? []));
    const flags = $('.flags');
    flags.hidden = !r.flagged.length;
    /* Lignes signalées regroupées par niveau quand l'outil en donne un (acné fongique), sinon une seule liste. */
    const groups = new Map<string, Item[]>();
    for (const i of r.flagged) groups.set(i.group ?? '', [...(groups.get(i.group ?? '') ?? []), i]);
    $('.flag-groups').replaceChildren(...[...groups].map(([g, items]) => {
      const box = el('div', g ? 'flag-g is-grouped' : 'flag-g');
      if (g) {
        const h = el('p', 'flag-gh'); h.append(el('span', 'rate ' + items[0].cls, g), el('span', 'flag-n', String(items.length)));
        box.append(h);
      }
      const ul = el('ul', ''); ul.append(...items.map(row)); box.append(ul);
      return box;
    }));
    const all = $<HTMLDetailsElement>('.all-rows');
    all.open = !r.flagged.length && r.state !== 'none';
    all.querySelector('summary span')!.textContent = r.allLabel;
    all.querySelector('ul')!.replaceChildren(...r.all.map(row));
    out.hidden = false;
    $('[data-act="clear"]').hidden = false;
    hits.hidden = true; search.setAttribute('aria-expanded', 'false');
    history.replaceState(null, '', location.pathname + location.search + (product ? '#p=' + product.s : '#i=' + encodeURIComponent(input.value.trim())));
    if (source !== 'link') remember(product ? { l: `${product.b} ${product.n}`, s: product.s } : { l: shortLabel(input.value), i: input.value.trim() });
    requestAnimationFrame(() => out.scrollIntoView({ behavior: smooth, block: 'start' }));
    (window as any).posthog?.capture?.('tool_used', { tool, source, product: product?.s, ...r.event });
  }

  function choose(p: Product, source: Source) {
    product = p; input.value = p.i; grow();
    search.value = ''; hits.hidden = true;
    run(source);
  }

  /* Recherche par nom : tous les mots tapés doivent se trouver dans la marque ou le nom. */
  const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ');
  async function find() {
    const q = fold(search.value).trim().split(' ').filter(Boolean);
    if (!q.length) { hits.hidden = true; search.setAttribute('aria-expanded', 'false'); return; }
    const list = (await loadProducts()).filter((p) => { const h = fold(p.b + ' ' + p.n); return q.every((w) => h.includes(w)); }).slice(0, 6);
    hits.replaceChildren(...(list.length ? list.map((p) => {
      const li = el('li', ''), b = el('button', 'tool-hit') as HTMLButtonElement; b.type = 'button'; b.setAttribute('role', 'option');
      const img = document.createElement('img'); img.src = p.img; img.alt = ''; img.width = 44; img.height = 44; img.loading = 'lazy';
      const txt = el('span', 'tool-hit-t'); txt.append(el('small', '', p.b), el('span', '', p.n));
      b.append(img, txt); b.addEventListener('click', () => choose(p, 'search'));
      li.append(b); return li;
    }) : [el('li', 'tool-nohit', S.noMatch)]));
    hits.hidden = false; search.setAttribute('aria-expanded', 'true');
  }
  /* Sur téléphone, le clavier cache le bas de l'écran : le champ remonte en haut pour laisser voir les résultats. */
  search.addEventListener('focus', () => {
    loadProducts();
    if (innerWidth < 720) setTimeout(() => $('.tool-search').scrollIntoView({ behavior: smooth, block: 'start' }), 60);
  });
  search.addEventListener('input', find);
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); hits.querySelector<HTMLButtonElement>('.tool-hit')?.click(); }
    if (e.key === 'Escape') { hits.hidden = true; search.setAttribute('aria-expanded', 'false'); }
  });

  /* Coller : le bouton lit le presse-papiers (quand le navigateur le permet), et un collage de liste lance la vérification. */
  const paste = $<HTMLButtonElement>('[data-act="paste"]');
  if (navigator.clipboard?.readText) paste.hidden = false;
  paste.addEventListener('click', async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.trim()) { product = null; input.value = text; grow(); run('paste'); return; }
    } catch { /* refusé : on laisse coller à la main */ }
    input.focus();
  });
  input.addEventListener('paste', () => setTimeout(() => {
    product = null; grow();
    if (splitInci(input.value).length >= 3) run('paste');
  }, 0));
  input.addEventListener('input', () => { product = null; grow(); });

  $('form').addEventListener('submit', (e) => { e.preventDefault(); run('typed'); });
  $('[data-act="example"]').addEventListener('click', () => { product = null; input.value = root.dataset.example!; grow(); run('example'); });
  const reset = () => {
    input.value = ''; product = null; grow(); out.hidden = true; $('[data-act="clear"]').hidden = true;
    history.replaceState(null, '', location.pathname + location.search);
  };
  $('[data-act="clear"]').addEventListener('click', () => { reset(); input.focus(); });
  $('[data-act="again"]').addEventListener('click', () => {
    reset();
    $('.tool-box').scrollIntoView({ behavior: smooth, block: 'start' });
    setTimeout(() => input.focus({ preventScroll: true }), 350);
  });
  $('[data-act="share"]').addEventListener('click', async () => {
    const url = location.href, title = document.title;
    if (navigator.share) { try { await navigator.share({ title, url }); } catch { /* annulé */ } return; }
    try {
      await navigator.clipboard.writeText(url);
      const span = $('[data-act="share"] span'); span.textContent = S.copied;
      setTimeout(() => { span.textContent = S.share; }, 2000);
    } catch { /* rien */ }
  });

  drawRecents();
  /* Lien partagé : #p=<produit> ou #i=<liste>. */
  const fromHash = () => {
    const h = new URLSearchParams(location.hash.slice(1)), slug = h.get('p'), list = h.get('i');
    if (slug && slug !== product?.s) loadProducts().then((all) => { const p = all.find((x) => x.s === slug); if (p) choose(p, 'link'); });
    else if (list && list !== input.value.trim()) { product = null; input.value = list; grow(); run('link'); }
  };
  fromHash();
  addEventListener('hashchange', fromHash);
}

export const fill = (s: string, v: Record<string, string | number> = {}) => s.replace(/\{(\w)\}/g, (_, x) => String(v[x]));
