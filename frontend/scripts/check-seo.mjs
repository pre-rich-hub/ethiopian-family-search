// Checks every built page in out/ for search and AI readiness. Usage: npm run build:static && npm run check:seo
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://ethiopianfamilysearch.com';
const LANGS = ['en', 'fr', 'de', 'it', 'es'];
const problems = [];
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i')); return m && decode(m[1]); };
const words = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const fileOf = (url) => { const p = decodeURI(new URL(url, SITE).pathname); return `out${p}${p.endsWith('/') ? 'index.html' : ''}`; };

const pages = readdirSync('out', { recursive: true })
  .filter((f) => f.endsWith('index.html') && !/^(404|_not-found)\//.test(f))
  .map((f) => {
    const path = `/${f.replace(/index\.html$/, '')}`;
    return { path, lang: LANGS.slice(1).find((l) => path.startsWith(`/${l}/`)) ?? 'en', html: readFileSync(`out/${f}`, 'utf8') };
  });
const seen = { title: new Map(), description: new Map() };
const links = new Map(pages.map((p) => [p.path, new Set([...p.html.matchAll(/<link[^>]*hreflang[^>]*>/gi)].map((m) => `${attr(m[0], 'hreflang')} ${attr(m[0], 'href')}`))]));
const types = {};
let faqs = 0;

for (const { path, lang, html } of pages) {
  const bad = (msg) => problems.push(`${path}: ${msg}`);
  const url = SITE + path;
  const meta = (key) => { const m = [...html.matchAll(/<meta [^>]*>/g)].find((x) => attr(x[0], 'name') === key || attr(x[0], 'property') === key); return m && attr(m[0], 'content'); };
  const head = { title: decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? ''), description: meta('description') ?? '' };
  for (const k of ['title', 'description']) {
    const key = `${lang} ${head[k]}`;
    if (!head[k]) bad(`no ${k}`);
    else if (seen[k].has(key)) bad(`same ${k} as ${seen[k].get(key)}`);
    seen[k].set(key, path);
  }
  if (head.title.length > 110) bad(`title is ${head.title.length} characters`);
  if (head.description.length < 50 || head.description.length > 165) bad(`description is ${head.description.length} characters`);
  if (/…$/.test(head.description)) bad('description is cut off');
  if (!html.includes(`<html lang="${lang}"`)) bad('wrong page language');
  if (/noindex/.test(meta('robots') ?? '')) bad('hidden from search');
  if (attr(html.match(/<link rel="canonical"[^>]*>/)?.[0] ?? '', 'href') !== url) bad('wrong canonical address');

  const versions = [...links.get(path)].map((x) => x.split(' '));
  if (versions.length !== LANGS.length + 1) bad(`${versions.length} language links`);
  for (const [, href] of versions) if (!links.get(new URL(href).pathname)?.has(`${lang} ${url}`)) bad(`${href} does not link back`);

  for (const k of ['og:title', 'og:description', 'og:url', 'og:site_name', 'og:locale', 'og:type', 'twitter:card', 'twitter:image']) if (!meta(k)) bad(`no ${k}`);
  if (meta('og:url') !== url) bad('wrong og:url');
  const image = meta('og:image');
  if (!image || !existsSync(fileOf(image))) bad(`share image missing: ${image}`);

  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  if (levels.filter((l) => l === 1).length !== 1) bad('needs exactly one h1');
  const main = [...(html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '').matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  main.forEach((l, i) => { if (i && l > main[i - 1] + 1) bad(`heading jumps from h${main[i - 1]} to h${l}`); });
  for (const [tag] of html.matchAll(/<img [^>]*>/g)) if (attr(tag, 'alt') === null) bad('image without alt');
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) if (!existsSync(fileOf(href))) bad(`broken link ${href}`);

  const nodes = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) {
    try { nodes.push(...JSON.parse(json)['@graph']); } catch { bad('structured data is not valid JSON'); }
  }
  const ids = new Set(nodes.map((n) => n['@id']));
  const refs = (v) => {
    if (!v || typeof v !== 'object') return;
    if (v['@id'] && Object.keys(v).length === 1 && !ids.has(v['@id'])) bad(`structured data points to missing ${v['@id']}`);
    for (const [k, x] of Object.entries(v)) {
      if (x === undefined || x === null || x === '') bad(`empty ${k} in structured data`);
      if (['url', 'item', 'image', 'logo'].includes(k) && typeof x === 'string' && x.startsWith(SITE) && !existsSync(fileOf(x))) bad(`structured data links to missing ${x}`);
      refs(x);
    }
  };
  refs(nodes);
  const has = (type) => nodes.filter((n) => [n['@type']].flat().includes(type));
  for (const n of nodes) for (const x of [n['@type']].flat()) types[x] = (types[x] ?? 0) + 1;
  for (const need of ['Organization', 'Person', 'WebSite']) if (has(need).length !== 1) bad(`needs one ${need}`);
  if (path !== `/${lang === 'en' ? '' : `${lang}/`}` && !has('BreadcrumbList').length) bad('no breadcrumb data');
  if (/\/blog\/[^/]+\/$/.test(path) && !has('BlogPosting').length) bad('no article data');
  if (/\/services\/[^/]+\/$/.test(path) && !has('Service').length) bad('no service data');
  if (path.endsWith('/faq/')) {
    const visible = words(html.match(/<main[\s\S]*<\/main>/)[0]);
    const list = has('FAQPage')[0]?.mainEntity ?? [];
    if (list.length !== html.match(/<main[\s\S]*<\/main>/)[0].split('<summary>').length - 1) bad('FAQ data does not match the page');
    for (const q of list) if (!visible.includes(words(q.name)) || !visible.includes(words(q.acceptedAnswer.text))) bad(`answer not visible: ${q.name}`);
    faqs += list.length;
  }
}

const sitemap = new Set([...readFileSync('out/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
for (const p of pages) if (!sitemap.has(SITE + p.path)) problems.push(`${p.path}: not in the sitemap`);
for (const u of sitemap) if (!existsSync(fileOf(u))) problems.push(`sitemap: ${u} does not exist`);
for (const f of ['llms.txt', 'llms-full.txt']) {
  for (const [, u] of readFileSync(`out/${f}`, 'utf8').matchAll(/\]\((https?:[^)#]+)/g)) if (u.startsWith(SITE) && !existsSync(fileOf(u))) problems.push(`${f}: ${u} does not exist`);
}
console.log(`${pages.length} pages, ${sitemap.size} in the sitemap, ${faqs} questions, structured data:`, types);
console.log(problems.length ? `${problems.length} problems:\n${problems.slice(0, 40).join('\n')}` : 'No problems found.');
process.exit(problems.length ? 1 : 0);
