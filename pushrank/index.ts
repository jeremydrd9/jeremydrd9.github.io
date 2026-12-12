// Supabase Edge Function « pushrank-webhook » (projet acne-track, verify_jwt désactivé : la signature HMAC fait foi).
// Secrets à régler dans Supabase > Edge Functions > Secrets :
//   PUSHRANK_WEBHOOK_SECRET  la clé générée dans Pushrank
//   PUSHRANK_GITHUB_TOKEN    jeton GitHub à grain fin, dépôt jeremydrd9/jeremydrd9.github.io seul, Contents en écriture
import { githubRepo, handle } from './lib.ts';

const REPO = 'jeremydrd9/jeremydrd9.github.io';

Deno.serve((req) => handle(req, {
  secret: Deno.env.get('PUSHRANK_WEBHOOK_SECRET') ?? '',
  site: 'https://acne-track.com',
  repo: githubRepo(Deno.env.get('PUSHRANK_GITHUB_TOKEN') ?? '', REPO, 'main'),
}));
