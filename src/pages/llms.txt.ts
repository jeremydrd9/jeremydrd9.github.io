import type { APIRoute } from 'astro';
import { SITE } from '../consts';
import { entryLang, entryUrl, published } from '../lib/content';
import { TOPICS, find, rating, topicUrl } from '../programmatic/ingredients';
import { LISTS, listUrl } from '../programmatic/lists';
import { PAIRS, pairLabel, pairUrl } from '../programmatic/pairs';

/* llms.txt : plan du site lisible par les assistants IA (anglais, avec renvoi vers les versions fr et de). */
export const GET: APIRoute = async () => {
  const en = <T extends { id: string }>(all: T[]) => all.filter((e) => entryLang(e) === 'en');
  const tools = en(await published('tools')), guides = en((await published('guides')).filter((g) => !g.data.draft));
  const line = (title: string, url: string, desc: string) => `- [${title}](${SITE + url}): ${desc}`;
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const out = [
    '# AcneTrack',
    '',
    '> AcneTrack is an iOS and Android app that scans your face, asks a few questions, shows the likely causes of your acne and builds a morning and evening routine. This site hosts free tools and guides about acne and skincare. Every health claim cites a published study, an official product label or a medical guideline, and pages say so when no study exists.',
    '',
    'Content is available in English (root), French (/fr/) and German (/de/). AcneTrack is not a medical device and does not replace a dermatologist.',
    '',
    '## Free tools',
    ...tools.map((x) => line(x.data.h1 ?? x.data.title, entryUrl('tools', x), x.data.description)),
    '',
    '## Guides',
    ...guides.map((g) => line(g.data.h1 ?? g.data.title, entryUrl('guides', g), g.data.description)),
    '',
    '## Is it acne or something else?',
    ...en(await published('is-it-acne')).map((x) => line(x.data.h1 ?? x.data.title, entryUrl('is-it-acne', x), x.data.description)),
    '',
    '## Is this ingredient comedogenic?',
    ...TOPICS.map((x) => line(`Is ${x.en.n} comedogenic?`, topicUrl(x, 'en'), `${cap(x.en.n)} is rated ${rating(find(x.id))} for pore clogging in published rabbit ear tests.`)),
    '',
    '## Can you use these actives together?',
    ...PAIRS.map((p) => line(cap(pairLabel(p, 'en')), pairUrl(p, 'en'), 'What published studies and product labels show about using both in one routine.')),
    '',
    '## Product lists by ingredient check',
    ...LISTS.map((l) => line(l.h1, listUrl(l), `${l.total} popular ${l.noun} checked, with the ingredient behind each result.`)),
    '',
    '## App',
    line('AcneTrack on the App Store', '', 'https://apps.apple.com/us/app/acnetrack-your-acne-journey/id6743371480').replace(`(${SITE})`, '(https://apps.apple.com/us/app/acnetrack-your-acne-journey/id6743371480)').replace(/: https.*$/, ': iPhone app.'),
    '- [AcneTrack on Google Play](https://play.google.com/store/apps/details?id=com.acnetrack.app): Android app.',
    '',
  ];
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
