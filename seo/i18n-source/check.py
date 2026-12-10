"""Usage: python3 -I seo/i18n-source/check.py <lang>   (run from the repo root). Exit 0 = OK."""
import json, re, sys, glob, os
lang = sys.argv[1]; errs = []
en = json.load(open('seo/i18n-source/en.json'))
p = f'src/i18n/tools/{lang}.json'
try: d = json.load(open(p))
except Exception as e: print('JSON', e); sys.exit(1)
ph = lambda s: sorted(re.findall(r'\{[a-z]+\}', s))
for sec, keys in en.items():
    if sec not in d: errs.append(f'missing section {sec}'); continue
    for k, v in keys.items():
        if k not in d[sec]: errs.append(f'{sec}.{k} missing'); continue
        t = d[sec][k]
        if not isinstance(t, str) or not t.strip(): errs.append(f'{sec}.{k} empty')
        elif ph(t) != ph(v): errs.append(f'{sec}.{k} placeholders {ph(t)} != {ph(v)}')
        if re.search('[—–]', str(t)): errs.append(f'{sec}.{k} has a long dash')
        if len(re.findall(r'<[a-z/]', str(t))) != len(re.findall(r'<[a-z/]', v)): errs.append(f'{sec}.{k} HTML tags differ')
    for k in d[sec]:
        if k not in keys: errs.append(f'{sec}.{k} is not a source key')
def fm(path):
    s = open(path, encoding='utf-8').read()
    m = re.match(r'---\n(.*?)\n---\n(.*)', s, re.S)
    return (m.group(1), m.group(2)) if m else ('', '')
def field(f, k):
    m = re.search(r'(?m)^%s: "?(.*?)"?$' % k, f); return m.group(1) if m else None
src = {}
for f in glob.glob('src/content/tools/en/*.md'):
    a, b = fm(f); src[field(a, 'key')] = (a, b)
mine = glob.glob(f'src/content/tools/{lang}/*.md')
if len(mine) != len(src): errs.append(f'{len(mine)} tool pages, expected {len(src)}')
for f in mine:
    a, b = fm(f); k = field(a, 'key')
    if k not in src: errs.append(f'{f}: unknown key {k}'); continue
    ea, eb = src[k]
    for name in ['tool', 'published']:
        if field(a, name) != field(ea, name): errs.append(f'{f}: {name} differs from English')
    t, de, card = field(a, 'title') or '', field(a, 'description') or '', field(a, 'card') or ''
    if not (10 <= len(t) <= 65): errs.append(f'{f}: title {len(t)} chars (max 65)')
    if not (70 <= len(de) <= 165): errs.append(f'{f}: description {len(de)} chars (70-165)')
    if not (10 <= len(card) <= 140): errs.append(f'{f}: card {len(card)} chars (max 140)')
    if sorted(re.findall(r'url: "(.*?)"', a)) != sorted(re.findall(r'url: "(.*?)"', ea)): errs.append(f'{f}: source urls differ from English')
    if a.count('  - q:') != ea.count('  - q:'): errs.append(f'{f}: FAQ count differs')
    if b.count('\n## ') != eb.count('\n## '): errs.append(f'{f}: number of H2 sections differs ({b.count(chr(10)+"## ")} vs {eb.count(chr(10)+"## ")})')
    if sorted(re.findall(r'\d+(?:[.,]\d+)?\s?%', b.replace(',', '.'))) != sorted(re.findall(r'\d+(?:[.,]\d+)?\s?%', eb.replace(',', '.'))): errs.append(f'{f}: percentages differ from English')
    if re.search('[—–]', a + b): errs.append(f'{f}: long dash')
    if not re.match(r'^[a-z0-9-]+$', os.path.basename(f)[:-3]): errs.append(f'{f}: slug must be lowercase ascii, digits, hyphens')
    if len(b) < 0.6 * len(eb) and lang not in ('ko', 'he'): errs.append(f'{f}: body much shorter than English')
print('\n'.join(errs) if errs else 'OK'); sys.exit(1 if errs else 0)
