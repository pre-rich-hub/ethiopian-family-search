import type { MetadataRoute } from 'next';
import { getPages, getPosts } from '@/lib/content';
import { languages, loc } from '@/lib/i18n';
import { sectionKeys, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    ...sectionKeys.map((key) => `/${key}/`),
    ...getPages('en').map((p) => p.href),
    ...getPosts('en').map((p) => `/blog/${p.slug}/`),
    '/contact/',
    '/testimonials/',
    '/blog/',
  ];
  // One entry per page and language, each listing its translations.
  return paths.flatMap((p) => {
    const versions = Object.fromEntries(languages.map((l) => [l.code, `${site.url}${loc(l.code, p)}`]));
    return Object.values(versions).map((url) => ({ url, alternates: { languages: versions } }));
  });
}
