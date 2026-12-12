// node --test pushrank/   (Node 22.6+ lit le TypeScript directement)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle, signature, houseRules, langOf, type Repo } from './lib.ts';

const SECRET = 'pushrank_test_secret';
const NOW = 1752835200;
const enc = new TextEncoder();

function memRepo() {
  const files = new Map<string, string | Uint8Array>();
  let commits = 0;
  const repo: Repo = {
    async list(dir) { return [...files.keys()].filter((p) => p.startsWith(dir + '/')).map((p) => p.slice(dir.length + 1)).filter((n) => !n.includes('/')); },
    async read(p) { const v = files.get(p); return typeof v === 'string' ? v : null; },
    async commit(_m, list) { commits++; for (const f of list) f.content === null ? files.delete(f.path) : files.set(f.path, f.content); },
  };
  return { repo, files, commits: () => commits };
}

async function send(env: any, body: object | string, opts: { key?: string; ts?: number; sig?: string } = {}) {
  const raw = typeof body === 'string' ? body : JSON.stringify(body);
  const ts = String(opts.ts ?? NOW);
  const sig = opts.sig ?? await signature(SECRET, ts, enc.encode(raw));
  const res = await handle(new Request('https://x.test/pushrank-webhook', { method: 'POST', body: raw, headers: {
    'content-type': 'application/json', 'x-pushrank-timestamp': ts, 'x-pushrank-signature': sig,
    ...(opts.key ? { 'x-pushrank-idempotency-key': opts.key, 'x-pushrank-event-id': opts.key } : {}) } }), env);
  return { status: res.status, body: await res.json() };
}

const env = (repo: Repo) => ({ secret: SECRET, site: 'https://acne-track.com', repo, now: () => NOW,
  fetchImage: async () => ({ bytes: new Uint8Array([1, 2, 3]), type: 'image/png' }) });

const article = { version: '2026-07', action: 'create', title: 'How to read an INCI list', content: '<p>Start with the first five ingredients — they make most of the product.</p><h2>Why</h2><p>Text</p><script type="application/ld+json">{"@type":"Article"}</script>',
  excerpt: 'Read an ingredient list.', slug: 'how-to-read-an-inci-list', language: 'en', status: 'publish', meta_title: 'How to read an INCI list',
  meta_description: 'A short guide.', focus_keyword: 'inci', featured_image_alt: 'A label', robots_config: { index: true, follow: true },
  category_ids: [], tag_ids: [], featured_image_url: 'https://cdn.pushrank.io/a.png', event_id: 'publish:cmf3x8k2p0001', timestamp: String(NOW) };

test('test vector from the contract', async () => {
  const raw = '{"version": "2026-07", "test": true, "source": "pushrank", "event_id": "evt_test_123", "timestamp": "1752835200"}';
  assert.equal(await signature(SECRET, '1752835200', enc.encode(raw)), 'sha256=f4e4030352294f4b9423c66b5eba5362063bad92c108b4b9b93b39fd6da29428');
});

test('connection test returns 2xx and writes nothing', async () => {
  const m = memRepo();
  const r = await send(env(m.repo), '{"version": "2026-07", "test": true, "source": "pushrank", "event_id": "evt_test_123", "timestamp": "1752835200"}', { key: 'evt_test_123' });
  assert.equal(r.status, 200);
  assert.equal(m.commits(), 0);
});

test('bad signature and stale timestamp are refused with 401', async () => {
  const m = memRepo();
  assert.equal((await send(env(m.repo), article, { key: 'publish:cmf3x8k2p0001', sig: 'sha256=' + '0'.repeat(64) })).status, 401);
  const staleTs = NOW - 301;
  const raw = JSON.stringify(article);
  const sig = await signature(SECRET, String(staleTs), enc.encode(raw));
  assert.equal((await send(env(m.repo), article, { key: 'publish:cmf3x8k2p0001', ts: staleTs, sig })).status, 401);
  assert.equal(m.commits(), 0);
});

test('create returns {id, url}, stores article and image, replay makes no duplicate', async () => {
  const m = memRepo();
  const r = await send(env(m.repo), article, { key: 'publish:cmf3x8k2p0001' });
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { id: 'cmf3x8k2p0001', url: 'https://acne-track.com/blog/how-to-read-an-inci-list/' });
  const saved = JSON.parse(m.files.get('src/content/blog/cmf3x8k2p0001.json') as string);
  assert.equal(saved.published, true);
  assert.equal(saved.image, '/blog/cmf3x8k2p0001.png');
  assert.ok(m.files.has('public/blog/cmf3x8k2p0001.png'));
  assert.ok(!/[—–]/.test(saved.content), 'long dash replaced');
  assert.ok(saved.content.includes('application/ld+json'));
  const again = await send(env(m.repo), article, { key: 'publish:cmf3x8k2p0001' });
  assert.deepEqual(again, r);
  assert.equal(m.commits(), 1);
});

test('slug used by another article gives 409', async () => {
  const m = memRepo();
  await send(env(m.repo), article, { key: 'publish:cmf3x8k2p0001' });
  const r = await send(env(m.repo), { ...article, title: 'Other' }, { key: 'publish:other00002' });
  assert.equal(r.status, 409);
  assert.deepEqual(r.body, { error: 'slug already exists' });
});

test('language puts the article under /<lang>/blog/', async () => {
  const m = memRepo();
  const r = await send(env(m.repo), { ...article, language: 'fr-FR', slug: 'lire-une-liste-inci' }, { key: 'publish:frfr00003' });
  assert.equal(r.body.url, 'https://acne-track.com/fr/blog/lire-une-liste-inci/');
});

test('update edits in place, unknown id gives 404, unpublish hides it, update republishes', async () => {
  const m = memRepo();
  await send(env(m.repo), article, { key: 'publish:cmf3x8k2p0001' });
  const u = await send(env(m.repo), { ...article, action: 'update', remote_post_id: 'cmf3x8k2p0001', title: 'New title' }, { key: 'evt-u1' });
  assert.equal(u.status, 200);
  assert.equal(JSON.parse(m.files.get('src/content/blog/cmf3x8k2p0001.json') as string).title, 'New title');
  assert.equal((await send(env(m.repo), { ...article, action: 'update', remote_post_id: 'nope' }, { key: 'evt-u2' })).status, 404);
  const un = await send(env(m.repo), { version: '2026-07', action: 'unpublish', remote_post_id: 'cmf3x8k2p0001' }, { key: 'evt-un' });
  assert.equal(un.status, 200);
  assert.equal(JSON.parse(m.files.get('src/content/blog/cmf3x8k2p0001.json') as string).published, false);
  const before = m.commits();
  assert.equal((await send(env(m.repo), { version: '2026-07', action: 'unpublish', remote_post_id: 'cmf3x8k2p0001' }, { key: 'evt-un' })).status, 200);
  assert.equal(m.commits(), before, 'replayed unpublish changes nothing');
  await send(env(m.repo), { ...article, action: 'update', remote_post_id: 'cmf3x8k2p0001' }, { key: 'evt-u3' });
  assert.equal(JSON.parse(m.files.get('src/content/blog/cmf3x8k2p0001.json') as string).published, true);
});

test('forbidden claims are refused, missing fields give 400', async () => {
  const m = memRepo();
  assert.equal((await send(env(m.repo), { ...article, content: '<p>This serum cures acne.</p>' }, { key: 'publish:bad00004' })).status, 422);
  assert.equal((await send(env(m.repo), { ...article, language: 'fr', content: '<p>Pour une peau nette.</p>' }, { key: 'publish:bad00005' })).status, 422);
  assert.equal((await send(env(m.repo), { ...article, title: '' }, { key: 'publish:bad00006' })).status, 400);
  assert.equal(m.commits(), 0);
});

test('helpers', () => {
  assert.equal(houseRules('Ages 12–18 — mostly', 'en').text, 'Ages 12-18, mostly');
  assert.equal(langOf('pt-BR'), 'pt');
  assert.equal(langOf('no'), 'nb');
  assert.equal(langOf(undefined), 'en');
  assert.equal(langOf('ja'), 'en');
});
