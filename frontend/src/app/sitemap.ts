import type { MetadataRoute } from 'next';
import { getPages, getPosts } from '@/lib/content';
import { languages, loc } from '@/lib/i18n';
import { heroPhoto } from '@/lib/photos';
import { sectionKeys, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const image = (key?: string) => {
    const src = key && heroPhoto({ photos: {} }, key)?.src;
    return src ? [`${site.url}${src}`] : undefined;
  };
  const entries: { path: string; images?: string[]; lastModified?: Date }[] = [
    { path: '/' },
    ...sectionKeys.map((key) => ({ path: `/${key}/` })),
    ...getPages('en').map((p) => ({ path: p.href, images: image(p.slug) })),
    ...getPosts('en').map((p) => ({ path: `/blog/${p.slug}/`, images: image(p.photo), lastModified: p.date })),
    { path: '/contact/' },
    { path: '/testimonials/' },
    { path: '/blog/' },
  ];
  // One entry per page and language, each listing its translations.
  return entries.flatMap(({ path, ...rest }) => {
    const versions = Object.fromEntries(languages.map((l) => [l.code, `${site.url}${loc(l.code, path)}`]));
    return Object.values(versions).map((url) => ({ url, ...rest, alternates: { languages: { ...versions, 'x-default': versions.en } } }));
  });
}
