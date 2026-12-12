/* Réception des articles Pushrank (contrat webhook 2026-07).
   Le site est statique (GitHub Pages) : chaque article devient un fichier JSON du dépôt
   (src/content/blog/<id>.json) et son image un fichier de public/blog/. Le commit déclenche
   le build, l'article est en ligne 2 à 3 minutes plus tard.
   Ce fichier tourne dans Deno (Supabase Edge Function) et dans Node (tests) : Web Crypto et fetch uniquement. */

export const LANGS = ['en', 'fr', 'de', 'es', 'it', 'pt', 'nl', 'pl', 'sv', 'da', 'nb', 'fi', 'cs', 'ro', 'el', 'he', 'ko'];
export const BLOG_DIR = 'src/content/blog';
export const IMG_DIR = 'public/blog';
const MAX_AGE = 300;
const MAX_IMAGE = 5 * 1024 * 1024;

/* Promesses interdites (mêmes règles que scripts/check-content.mjs) : l'article est refusé, Pushrank affiche l'erreur. */
const BANNED: Record<string, RegExp[]> = {
  en: [/\bcures? (your )?acne\b/i, /\bguaranteed\b/i, /\bmiracle\b/i, /\bovernight cure\b/i, /\bget rid of acne forever\b/i, /\breplaces? (a|your) dermatologist\b/i, /\bclinically proven\b/i],
  fr: [/\bguérit l'acné\b/i, /\bgaranti/i, /\bmiracle\b/i, /\bpeau nette\b/i, /\bremplace (un|ton|votre) dermatologue\b/i, /\bcliniquement prouvé/i],
  de: [/\bheilt akne\b/i, /\bgarantiert\b/i, /\bwunder(mittel)?\b/i, /\bersetzt (den|die|einen|eine) haut[aä]rzt/i, /\bklinisch bewiesen\b/i],
};

export interface Repo {
  /** Noms des fichiers d'un dossier ([] s'il n'existe pas). */
  list(dir: string): Promise<string[]>;
  /** Contenu texte d'un fichier, null s'il n'existe pas. */
  read(path: string): Promise<string | null>;
  /** Un seul commit : contenu texte, octets, ou null pour supprimer. */
  commit(message: string, files: { path: string; content: string | Uint8Array | null }[]): Promise<void>;
}

export interface Env {
  secret: string;
  site: string; // https://acne-track.com
  repo: Repo;
  now?: () => number; // secondes
  fetchImage?: (url: string) => Promise<{ bytes: Uint8Array; type: string } | null>;
}

export interface Article {
  id: string; slug: string; lang: string;
  title: string; content: string; excerpt: string;
  metaTitle: string; metaDescription: string; focusKeyword: string;
  image: string | null; imageAlt: string;
  robots: { index?: boolean; follow?: boolean; noSnippet?: boolean; noArchive?: boolean };
  published: boolean; publishedAt: string; updatedAt: string;
  /** Clés d'idempotence déjà traitées (les 30 dernières) avec la réponse renvoyée. */
  events: { key: string; status: number; body: unknown }[];
}

const enc = new TextEncoder();
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export async function signature(secret: string, timestamp: string, raw: Uint8Array): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const head = enc.encode(timestamp + '.');
  const msg = new Uint8Array(head.length + raw.length);
  msg.set(head); msg.set(raw, head.length);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, msg));
  return 'sha256=' + Array.from(sig, (b) => b.toString(16).padStart(2, '0')).join('');
}

function safeEqual(a: string, b: string): boolean {
  const x = enc.encode(a), y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export async function verify(raw: Uint8Array, headers: Headers, secret: string, now: number): Promise<boolean> {
  const ts = headers.get('x-pushrank-timestamp'), received = headers.get('x-pushrank-signature');
  if (!secret || !ts || !received) return false;
  const age = Math.abs(now - Number(ts));
  if (!Number.isFinite(age) || age > MAX_AGE) return false;
  return safeEqual(await signature(secret, ts, raw), received);
}

export function langOf(tag: unknown): string {
  if (typeof tag !== 'string' || !tag) return 'en';
  const base = tag.toLowerCase().split(/[-_]/)[0];
  const l = base === 'no' || base === 'nn' ? 'nb' : base === 'iw' ? 'he' : base;
  return LANGS.includes(l) ? l : 'en';
}

export const slugify = (s: string) =>
  s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 120);

/** id stable d'un article : l'identifiant Pushrank de la clé « publish:<id> », sinon un hachage de la clé. */
export async function idFromKey(key: string): Promise<string> {
  const m = key.match(/^publish:([A-Za-z0-9_-]{4,80})$/);
  if (m) return m[1].toLowerCase().replace(/[^a-z0-9_-]/g, '');
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(key)));
  return Array.from(h.slice(0, 10), (b) => b.toString(16).padStart(2, '0')).join('');
}

export const articleUrl = (site: string, a: { lang: string; slug: string }) =>
  `${site}${a.lang === 'en' ? '' : '/' + a.lang}/blog/${a.slug}/`;

/** Règles maison : pas de tiret long (remplacé), pas de promesse interdite (refus). */
export function houseRules(text: string, lang: string): { text: string; error?: string } {
  const fixed = text
    .replace(/(\d)\s*[–—]\s*(\d)/g, '$1-$2')
    .replace(/\s+[—–]\s+/g, ', ')
    .replace(/[—–]/g, ', ');
  const plain = fixed.replace(/<[^>]+>/g, ' ');
  for (const re of BANNED[lang] || []) {
    const hit = plain.match(re);
    if (hit) return { text: fixed, error: `forbidden claim on acne-track.com: "${hit[0]}"` };
  }
  return { text: fixed };
}

const extOf = (type: string) => ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' } as Record<string, string>)[type.split(';')[0].trim()];

export async function defaultFetchImage(url: string) {
  try {
    const r = await fetch(url, { redirect: 'follow' });
    const type = r.headers.get('content-type') || '';
    if (!r.ok || !extOf(type)) return null;
    const bytes = new Uint8Array(await r.arrayBuffer());
    return bytes.length && bytes.length <= MAX_IMAGE ? { bytes, type } : null;
  } catch { return null; }
}

async function readArticle(repo: Repo, id: string): Promise<Article | null> {
  const raw = await repo.read(`${BLOG_DIR}/${id}.json`);
  return raw ? JSON.parse(raw) as Article : null;
}

async function allArticles(repo: Repo): Promise<Article[]> {
  const names = (await repo.list(BLOG_DIR)).filter((n) => n.endsWith('.json'));
  const out = await Promise.all(names.map((n) => repo.read(`${BLOG_DIR}/${n}`)));
  return out.filter((x): x is string => !!x).map((x) => JSON.parse(x));
}

const remember = (a: Article, key: string, status: number, body: unknown) => {
  a.events = [...(a.events || []).filter((e) => e.key !== key), { key, status, body }].slice(-30);
};

export async function handle(req: Request, env: Env): Promise<Response> {
  if (req.method !== 'POST') return json(405, { error: 'method not allowed' });
  const raw = new Uint8Array(await req.arrayBuffer());
  const now = env.now ? env.now() : Date.now() / 1000;
  if (!(await verify(raw, req.headers, env.secret, now))) return json(401, { error: 'invalid signature' });

  let p: any;
  try { p = JSON.parse(new TextDecoder().decode(raw)); } catch { return json(400, { error: 'invalid json' }); }
  if (!p || typeof p !== 'object') return json(400, { error: 'invalid body' });
  if (p.test === true && !p.action) return json(200, { ok: true });

  const key = req.headers.get('x-pushrank-idempotency-key') || req.headers.get('x-pushrank-event-id') || p.event_id;
  if (!key) return json(400, { error: 'missing idempotency key' });
  const { repo, site } = env;
  const fetchImage = env.fetchImage || defaultFetchImage;

  try {
    if (p.action === 'create' || p.action === 'update') {
      let current: Article | null = null;
      if (p.action === 'create') {
        const id = await idFromKey(key);
        current = await readArticle(repo, id);
        if (current) {
          // Même clé = même article Pushrank : on renvoie la réponse déjà donnée, sans rien changer.
          const seen = current.events?.find((e) => e.key === key);
          return json(seen?.status ?? 200, seen?.body ?? { id: current.id, url: articleUrl(site, current) });
        }
        current = { id, events: [] } as unknown as Article;
      } else {
        const id = String(p.remote_post_id ?? '').toLowerCase();
        if (!/^[a-z0-9_-]{1,80}$/.test(id)) return json(404, { error: 'unknown remote_post_id' });
        current = await readArticle(repo, id);
        if (!current) return json(404, { error: 'unknown remote_post_id' });
        const seen = current.events?.find((e) => e.key === key);
        if (seen) return json(seen.status, seen.body);
      }

      for (const f of ['title', 'content', 'slug']) if (typeof p[f] !== 'string' || !p[f].trim()) return json(400, { error: `missing ${f}` });
      const lang = langOf(p.language);
      const slug = slugify(p.slug);
      if (!slug) return json(400, { error: 'invalid slug' });

      const others = (await allArticles(repo)).filter((a) => a.id !== current!.id);
      if (others.some((a) => a.lang === lang && a.slug === slug)) return json(409, { error: 'slug already exists' });

      const fields: Record<string, string> = {
        title: p.title, content: p.content, excerpt: p.excerpt || '', metaTitle: p.meta_title || p.title,
        metaDescription: p.meta_description || p.excerpt || '', imageAlt: p.featured_image_alt || p.title,
      };
      for (const [k, v] of Object.entries(fields)) {
        const r = houseRules(String(v), lang);
        if (r.error) return json(422, { error: r.error });
        fields[k] = r.text;
      }

      const files: { path: string; content: string | Uint8Array | null }[] = [];
      let image = current.image ?? null;
      if (typeof p.featured_image_url === 'string' && p.featured_image_url.startsWith('https://')) {
        const img = await fetchImage(p.featured_image_url);
        if (img) {
          const next = `/blog/${current.id}.${extOf(img.type)}`;
          if (image && image !== next) files.push({ path: 'public' + image, content: null });
          files.push({ path: 'public' + next, content: img.bytes });
          image = next;
        }
      }

      const stamp = new Date(now * 1000).toISOString();
      const article: Article = {
        id: current.id, slug, lang,
        title: fields.title.trim(), content: fields.content, excerpt: fields.excerpt.trim(),
        metaTitle: fields.metaTitle.trim(), metaDescription: fields.metaDescription.trim(), focusKeyword: p.focus_keyword || '',
        image, imageAlt: fields.imageAlt.trim(),
        robots: p.robots_config && typeof p.robots_config === 'object' ? p.robots_config : {},
        published: true, publishedAt: current.publishedAt || stamp, updatedAt: stamp,
        events: current.events || [],
      };
      const body = { id: article.id, url: articleUrl(site, article) };
      remember(article, key, 200, body);
      files.push({ path: `${BLOG_DIR}/${article.id}.json`, content: JSON.stringify(article, null, 2) + '\n' });
      await repo.commit(`blog(pushrank): ${p.action} ${lang}/${slug}`, files);
      return json(200, body);
    }

    if (p.action === 'unpublish' || p.action === 'delete') {
      const id = String(p.remote_post_id ?? '').toLowerCase();
      const current = /^[a-z0-9_-]{1,80}$/.test(id) ? await readArticle(repo, id) : null;
      if (!current) return p.action === 'delete' ? json(200, { ok: true }) : json(404, { error: 'unknown remote_post_id' });
      const seen = current.events?.find((e) => e.key === key);
      if (seen) return json(seen.status, seen.body);
      // delete est traité comme unpublish : on garde l'enregistrement.
      current.published = false;
      current.updatedAt = new Date(now * 1000).toISOString();
      const body = { id: current.id, ok: true };
      remember(current, key, 200, body);
      await repo.commit(`blog(pushrank): unpublish ${current.lang}/${current.slug}`, [
        { path: `${BLOG_DIR}/${current.id}.json`, content: JSON.stringify(current, null, 2) + '\n' },
      ]);
      return json(200, body);
    }

    return json(400, { error: 'unknown action' });
  } catch (e) {
    console.error('pushrank webhook error', e);
    return json(503, { error: 'temporary failure, retry' });
  }
}

/* ---- Dépôt GitHub (API REST, jeton à grain fin limité au dépôt du site, droit Contents en écriture) ---- */

const b64 = (bytes: Uint8Array) => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
};

export function githubRepo(token: string, repo: string, branch: string): Repo {
  const api = async (path: string, init: RequestInit = {}) => {
    const r = await fetch(`https://api.github.com/repos/${repo}${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'acnetrack-pushrank-webhook', ...(init.body ? { 'Content-Type': 'application/json' } : {}) },
    });
    return r;
  };
  const ok = async (r: Response) => { if (!r.ok) throw new Error(`github ${r.status}: ${await r.text()}`); return r.json(); };
  return {
    async list(dir) {
      const r = await api(`/contents/${dir}?ref=${branch}`);
      if (r.status === 404) return [];
      const items = await ok(r);
      return Array.isArray(items) ? items.filter((i: any) => i.type === 'file').map((i: any) => i.name) : [];
    },
    async read(path) {
      const r = await api(`/contents/${path}?ref=${branch}`);
      if (r.status === 404) return null;
      const item = await ok(r);
      const bin = atob(String(item.content).replace(/\n/g, ''));
      return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    },
    async commit(message, files) {
      for (let attempt = 0; attempt < 3; attempt++) {
        const ref = await ok(await api(`/git/ref/heads/${branch}`));
        const parent = await ok(await api(`/git/commits/${ref.object.sha}`));
        const tree = await Promise.all(files.map(async (f) => {
          if (f.content === null) return { path: f.path, mode: '100644', type: 'blob', sha: null };
          const blob = await ok(await api('/git/blobs', { method: 'POST', body: JSON.stringify(
            typeof f.content === 'string' ? { content: f.content, encoding: 'utf-8' } : { content: b64(f.content), encoding: 'base64' }) }));
          return { path: f.path, mode: '100644', type: 'blob', sha: blob.sha };
        }));
        const newTree = await ok(await api('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: parent.tree.sha, tree }) }));
        const commit = await ok(await api('/git/commits', { method: 'POST', body: JSON.stringify({ message, tree: newTree.sha, parents: [ref.object.sha] }) }));
        const upd = await api(`/git/refs/heads/${branch}`, { method: 'PATCH', body: JSON.stringify({ sha: commit.sha, force: false }) });
        if (upd.ok) return;
        if (upd.status !== 422) await ok(upd); // autre erreur : on la remonte
        // 422 : quelqu'un a poussé entre-temps, on recommence sur la nouvelle tête.
      }
      throw new Error('github: branch moved 3 times, giving up');
    },
  };
}
