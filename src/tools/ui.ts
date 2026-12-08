/* Interface commune des outils d'ingrédients : formulaire, verdict, lignes signalées, liste complète. */
export type Item = { name: string; note?: string; badge: string; cls: string };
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

export function mountInciTool(id: string, tool: string, analyze: (input: string, S: Record<string, string>) => Result | null) {
  const root = document.getElementById(id)!;
  const S: Record<string, string> = JSON.parse(root.dataset.strings!);
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const input = $<HTMLTextAreaElement>('textarea');
  const out = $('.tool-out');
  const el = (tag: string, cls: string, text?: string) => { const e = document.createElement(tag); e.className = cls; if (text != null) e.textContent = text; return e; };
  const row = (i: Item) => {
    const li = el('li', 'ing'), main = el('div', 'ing-main');
    main.append(el('strong', '', i.name));
    if (i.note) main.append(el('span', 'ing-note', i.note));
    li.append(main, el('span', 'rate ' + i.cls, i.badge));
    return li;
  };
  function run() {
    const r = analyze(input.value, S);
    if (!r) { input.focus(); input.setAttribute('placeholder', S.empty); return; }
    out.dataset.state = r.state;
    $('.verdict-h').textContent = r.headline;
    $('.verdict-p').textContent = r.sub;
    $('.verdict-cov').textContent = r.coverage ?? '';
    $('.verdict-pills').replaceChildren(...pillEls(r.pills ?? []));
    const flags = $('.flags');
    flags.hidden = !r.flagged.length;
    flags.querySelector('ul')!.replaceChildren(...r.flagged.map(row));
    const all = $<HTMLDetailsElement>('.all-rows');
    all.open = !r.flagged.length && r.state !== 'none';
    all.querySelector('summary span')!.textContent = r.allLabel;
    all.querySelector('ul')!.replaceChildren(...r.all.map(row));
    out.hidden = false;
    $('[data-act="clear"]').hidden = false;
    out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    (window as any).posthog?.capture?.('tool_used', { tool, ...r.event });
  }
  $('form').addEventListener('submit', (e) => { e.preventDefault(); run(); });
  $('[data-act="example"]').addEventListener('click', () => { input.value = root.dataset.example!; run(); });
  $('[data-act="clear"]').addEventListener('click', (e) => { input.value = ''; out.hidden = true; (e.currentTarget as HTMLElement).hidden = true; input.focus(); });
}

export const fill = (s: string, v: Record<string, string | number> = {}) => s.replace(/\{(\w)\}/g, (_, x) => String(v[x]));
