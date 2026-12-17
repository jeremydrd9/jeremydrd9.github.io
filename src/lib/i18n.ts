import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import type { Lang } from '../consts';
import { EXTRA } from '../i18n/extra';
import { UI } from '../i18n/ui';

/* Les traductions historiques (src/i18n/i18n.js, i18n-pages.js) sont écrites pour le navigateur
   (window.ACNETRACK_I18N). On les exécute ici dans un bac à sable pour les lire au build. */
type Dict = Record<string, string>;
let cache: Record<string, Dict> | null = null;

export function legacyDicts(): Record<string, Dict> {
  if (cache) return cache;
  const sandbox: any = { window: {} };
  vm.createContext(sandbox);
  for (const f of ['i18n.js', 'i18n-pages.js']) {
    vm.runInContext(fs.readFileSync(path.resolve('src/i18n', f), 'utf8'), sandbox);
  }
  cache = sandbox.window.ACNETRACK_I18N || {};
  // Langues ajoutées le 10 déc 2026 : un fichier JSON par langue (src/i18n/site/<langue>.json)
  const dir = path.resolve('src/i18n/site');
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    if (f.endsWith('.json')) cache![f.slice(0, -5)] = { ...(cache![f.slice(0, -5)] || {}), ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) };
  }
  return cache!;
}

/** Texte d'interface : d'abord les nouvelles chaînes (ui.ts), puis les traductions historiques, puis l'anglais. */
export function t(lang: Lang, key: string, fallback = ''): string {
  return EXTRA[lang]?.[key] ?? UI[lang]?.[key] ?? legacyDicts()[lang]?.[key] ?? UI.en[key] ?? fallback;
}
