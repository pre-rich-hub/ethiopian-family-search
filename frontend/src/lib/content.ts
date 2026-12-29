import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked } from 'marked';
import { getDict } from './dict';
import { languages, loc, type Lang } from './i18n';
import { sectionKeys, type SectionKey } from './site';

const ROOT = path.join(process.cwd(), 'content');

export type PageMeta = {
  title: string;
  /** Title for search results and browser tabs, when the page title alone says too little. */
  seoTitle?: string;
  nav: string;
  section: string;
  order: number;
  kicker?: string;
  lede?: string;
  description: string;
  stats?: boolean;
  signature?: boolean;
};
export type Page = PageMeta & { slug: string; href: string; body: string };
export type Post = {
  slug: string;
  title: string;
  date: Date;
  order: number;
  excerpt: string;
  /** Key in lib/photos.ts and the "photos" messages. */
  photo?: string;
  /** Pages to suggest at the end, as section/page. */
  related: string[];
  draft: boolean;
  body: string;
};

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const marked = new Marked({
  gfm: true,
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      const id = depth === 2 ? ` id="${slugify(text)}"` : '';
      return `<h${depth}${id}>${text}</h${depth}>\n`;
    },
  },
});

/** Markdown to HTML. Links to our own pages are pointed at the same language. */
export const renderMarkdown = (md: string, lang: Lang) =>
  marked.parse(md.replace(/\]\((\/[^)]*)\)/g, (_, href) => `](${loc(lang, href)})`), { async: false }) as string;

/** First paragraph of a page, shortened, for search results and cards. */
function summary(md: string) {
  const text = md.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !/^[#<>-]/.test(p)) ?? '';
  return text.length <= 160 ? text : `${text.slice(0, 155).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '')}…`;
}

/** Section headings (h2) of a page, for the "On this page" list. */
export const headingsOf = (md: string) =>
  [...md.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1].replace(/\*\*/g, '') }));

/** Questions and answers of the FAQ page, in page order. */
export const getFaq = (lang: Lang) =>
  [...(getPage(lang, 'our-standards', 'faq')?.body ?? '').matchAll(/<summary>(.+?)<\/summary>([\s\S]*?)<\/details>/g)].map((m) => ({ q: m[1].trim(), html: renderMarkdown(m[2].trim(), lang).trim() }));

const cache = new Map<Lang, Page[]>();
/** English pages are in content/pages, translations in content/<language>/pages (same file names). */
export function getPages(lang: Lang): Page[] {
  const cached = cache.get(lang);
  if (cached) return cached;
  const dir = path.join(ROOT, lang === 'en' ? 'pages' : `${lang}/pages`);
  const out: Page[] = [];
  for (const section of fs.readdirSync(dir)) {
    for (const file of fs.readdirSync(path.join(dir, section))) {
      if (!file.endsWith('.md')) continue;
      const { data, content } = matter(fs.readFileSync(path.join(dir, section, file), 'utf8'));
      const slug = file.replace(/\.md$/, '');
      const meta = data as PageMeta;
      out.push({ ...meta, description: meta.description ?? summary(content), slug, href: loc(lang, `/${meta.section}/${slug}/`), body: content });
    }
  }
  cache.set(lang, out);
  return out;
}

export const getPage = (lang: Lang, section: string, slug: string) =>
  getPages(lang).find((p) => p.section === section && p.slug === slug);

export type NavLink = { href: string; label: string; blurb: string };
export type NavGroup = { key: SectionKey; label: string; intro: string; href: string; links: NavLink[] };

export function getNav(lang: Lang): NavGroup[] {
  const pages = getPages(lang);
  const t = getDict(lang).sections;
  return sectionKeys.map((key) => ({
    key,
    ...t[key],
    href: loc(lang, `/${key}/`),
    links: pages
      .filter((p) => p.section === key)
      .sort((a, b) => a.order - b.order)
      .map((p) => ({ href: p.href, label: p.nav, blurb: p.kicker ?? p.description })),
  }));
}

const postCache = new Map<Lang, Post[]>();
/**
 * Blog posts, newest first (then by `order`). English is in content/blog and sets the date, photo and related pages.
 * A translation in content/<language>/blog (same file name) only has a title, excerpt and text; without one, the English is shown.
 */
export function getPosts(lang: Lang): Post[] {
  const cached = postCache.get(lang);
  if (cached) return cached;
  const dir = path.join(ROOT, 'blog');
  if (!fs.existsSync(dir)) return [];
  const posts = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), 'utf8'));
      const file = path.join(ROOT, lang, 'blog', f);
      const own = lang !== 'en' && fs.existsSync(file) ? matter(fs.readFileSync(file, 'utf8')) : undefined;
      return {
        slug: f.replace(/\.md$/, ''),
        title: own?.data.title ?? data.title,
        excerpt: own?.data.excerpt ?? data.excerpt,
        body: own?.content ?? content,
        date: new Date(data.date),
        order: data.order ?? 0,
        photo: data.photo,
        related: data.related ?? [],
        draft: !!data.draft,
      };
    })
    .filter((p) => !p.draft)
    .sort((a, b) => +b.date - +a.date || a.order - b.order);
  postCache.set(lang, posts);
  return posts;
}

export const formatDate = (d: Date, lang: Lang) => d.toLocaleDateString(languages.find((l) => l.code === lang)!.locale, { day: 'numeric', month: 'long', year: 'numeric' });
