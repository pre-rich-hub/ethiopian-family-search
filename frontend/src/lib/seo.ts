import type { Metadata } from 'next';
import type { Dict } from './dict';
import { alternates, languages, loc, type Lang } from './i18n';
import { site } from './site';

/*
 * Everything search engines and AI assistants read about a page: titles, descriptions, share images and
 * schema.org data. Only state facts that are also visible on the site.
 */

const DEFAULT_PHOTO = '/photos/ethiopian-family-search-3.jpg';
const abs = (path: string) => `${site.url}${path}`;
const localeOf = (lang: Lang) => languages.find((l) => l.code === lang)!.locale;

/** Share image (1200 × 630) of a page photo. public/photos/og has one for each photo in lib/photos.ts. */
const shareImage = (src?: string) => (src ?? DEFAULT_PHOTO).replace('/photos/', '/photos/og/');

type PageInfo = { lang: Lang; href: string; title: string; description: string; photo?: { src?: string; alt?: string }; published?: Date };

/** Title, description, translations and share card of a page. The site name is added when there is room for it. */
export function pageMeta({ lang, href, title, description, photo, published }: PageInfo): Metadata {
  const full = title.includes(site.name) || title.length > 45 ? title : `${title} | ${site.name}`;
  const base = {
    siteName: site.name,
    title: full,
    description,
    url: loc(lang, href),
    locale: localeOf(lang).replace('-', '_'),
    alternateLocale: languages.filter((l) => l.code !== lang).map((l) => l.locale.replace('-', '_')),
    images: [{ url: shareImage(photo?.src), width: 1200, height: 630, alt: photo?.alt || site.name }],
  };
  return {
    title: { absolute: full },
    description,
    alternates: alternates(lang, href),
    openGraph: published ? { ...base, type: 'article', publishedTime: published.toISOString() } : { ...base, type: 'website' },
    twitter: { card: 'summary_large_image' },
  };
}

const ORG = abs('/#organization');
const FOUNDER = abs('/#founder');
const WEBSITE = abs('/#website');

/** Who runs the site. Included on every page, so each one can be understood on its own. */
export const siteGraph = (lang: Lang, t: Dict) => [
  {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG,
    name: site.name,
    alternateName: 'EFS',
    url: abs('/'),
    description: t.seo.home.description,
    logo: { '@type': 'ImageObject', url: abs('/brand/efs-full.png') },
    image: abs(shareImage()),
    email: site.email,
    telephone: site.phone,
    foundingDate: '2009-02-15',
    founder: { '@id': FOUNDER },
    address: { '@type': 'PostalAddress', addressLocality: 'Addis Ababa', addressCountry: 'ET' },
    areaServed: { '@type': 'Country', name: 'Ethiopia' },
    knowsAbout: ['Ethiopian adoption', 'Birth family search', 'Family tracing in Ethiopia', 'Adoption reunion', 'Ethiopian naming customs', 'Ethiopian adoption records'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: site.email, telephone: site.phone, url: abs(loc(lang, '/contact/')), availableLanguage: ['English', 'Amharic'] },
    sameAs: [site.facebook, site.instagram],
  },
  {
    '@type': 'Person',
    '@id': FOUNDER,
    name: 'Sisay Tilahun',
    jobTitle: t.page.founder,
    image: abs('/photos/about-founder.jpg'),
    url: abs(loc(lang, '/about/about-the-founder/')),
    worksFor: { '@id': ORG },
  },
  { '@type': 'WebSite', '@id': WEBSITE, name: site.name, alternateName: 'EFS', url: abs('/'), inLanguage: languages.map((l) => l.code), publisher: { '@id': ORG } },
];

type PageGraph = PageInfo & {
  t: Dict;
  /** schema.org type of the page, e.g. ContactPage. */
  type?: string;
  /** Pages between the homepage and this one. */
  crumbs?: { href: string; label: string }[];
  /** Name in the breadcrumb, when it differs from the title. */
  name?: string;
  /** Extra properties for the page itself. */
  extra?: object;
};

/** The page and its place in the site. */
export function pageGraph({ lang, t, href, title, description, photo, type = 'WebPage', crumbs = [], name, extra }: PageGraph) {
  const url = abs(loc(lang, href));
  const trail = [{ href: loc(lang, '/'), label: t.common.home }, ...crumbs, { href: loc(lang, href), label: name ?? title }];
  return [
    {
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { '@id': WEBSITE },
      about: { '@id': ORG },
      primaryImageOfPage: { '@type': 'ImageObject', url: abs(shareImage(photo?.src)), width: 1200, height: 630 },
      ...(href !== '/' && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
      ...extra,
    },
    ...(href === '/' ? [] : [{
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: abs(c.href) })),
    }]),
  ];
}

export const founderId = { '@id': FOUNDER };

/** One of the services, offered by the organization. */
export const serviceNode = (lang: Lang, href: string, name: string, description: string) => ({
  '@type': 'Service',
  '@id': `${abs(loc(lang, href))}#service`,
  name,
  description,
  serviceType: name,
  url: abs(loc(lang, href)),
  provider: { '@id': ORG },
  areaServed: { '@type': 'Country', name: 'Ethiopia' },
});

export const faqEntity = (faq: { q: string; html: string }[]) =>
  faq.map(({ q, html }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: html } }));

export const itemList = (items: { href: string; label: string }[]) => ({
  '@type': 'ItemList',
  itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.label, url: abs(x.href) })),
});

export const postNode = (lang: Lang, href: string, post: { title: string; excerpt: string; date: Date; body: string }, photo?: string) => ({
  '@type': 'BlogPosting',
  '@id': `${abs(loc(lang, href))}#article`,
  headline: post.title,
  description: post.excerpt,
  image: abs(shareImage(photo)),
  datePublished: post.date.toISOString(),
  inLanguage: lang,
  wordCount: post.body.split(/\s+/).length,
  author: { '@id': ORG },
  publisher: { '@id': ORG },
  mainEntityOfPage: { '@id': `${abs(loc(lang, href))}#webpage` },
});
