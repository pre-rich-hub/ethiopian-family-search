import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/layout/PageHero';
import CtaBand from '@/components/layout/CtaBand';
import JsonLd from '@/components/ui/JsonLd';
import Icon from '@/components/ui/Icon';
import Toc from '@/components/article/Toc';
import { fromParams } from '@/lib/dict';
import { loc } from '@/lib/i18n';
import { pageGraph, pageMeta, postNode } from '@/lib/seo';
import { formatDate, getPage, getPosts, headingsOf, renderMarkdown } from '@/lib/content';
import { heroPhoto } from '@/lib/photos';

type Params = { lang: string; slug: string };
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  const posts = getPosts('en');
  // A static dynamic route needs at least one path; the placeholder shows the 404 page.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: '_none' }];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, slug, t } = await fromParams(params);
  const post = getPosts(lang).find((p) => p.slug === slug);
  if (!post) return {};
  return pageMeta({ lang, href: `/blog/${slug}/`, title: post.title, description: post.excerpt, photo: post.photo ? heroPhoto(t, post.photo) : undefined, published: post.date });
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { lang, slug, t } = await fromParams(params);
  const posts = getPosts(lang);
  const i = posts.findIndex((p) => p.slug === slug);
  const post = posts[i];
  if (!post) notFound();
  const prev = posts[i - 1];
  const next = posts[i + 1];
  const photo = post.photo ? heroPhoto(t, post.photo) : undefined;
  const related = post.related.map((r) => getPage(lang, ...(r.split('/') as [string, string]))).filter((p) => !!p);

  return (
    <>
      <JsonLd
        graph={[
          ...pageGraph({ lang, t, href: `/blog/${slug}/`, title: post.title, description: post.excerpt, photo, crumbs: [{ href: loc(lang, '/blog/'), label: t.header.blog }] }),
          postNode(lang, `/blog/${slug}/`, post, photo?.src),
        ]}
      />
      <PageHero lang={lang} t={t} title={post.title} eyebrow={formatDate(post.date, lang)} lede={post.excerpt} crumbs={[{ href: loc(lang, '/blog/'), label: t.header.blog }]} photo={photo} />
      <div className="wrap layout layout--post">
        <article className="article">
          <div className="prose" data-prose dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body, lang) }} />

          {related.length > 0 && (
            <nav className="related" aria-label={t.blog.related}>
              <p className="related__title">{t.blog.related}</p>
              <ul>
                {related.map((p) => <li key={p.href}><Link href={p.href}>{p.nav} <Icon name="arrow" /></Link></li>)}
              </ul>
            </nav>
          )}

          <nav className="pager" aria-label={t.blog.more}>
            {prev ? (
              <Link href={loc(lang, `/blog/${prev.slug}/`)} className="pager__card">
                <span className="pager__dir"><Icon name="arrow-left" /> {t.page.previous}</span>
                <span className="pager__label">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={loc(lang, `/blog/${next.slug}/`)} className="pager__card pager__card--next">
                <span className="pager__dir">{t.page.next} <Icon name="arrow" /></span>
                <span className="pager__label">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="rail">
          <Toc items={headingsOf(post.body)} title={t.page.onThisPage} />
        </aside>
      </div>
      <CtaBand lang={lang} t={t} photo={photo?.src} />
    </>
  );
}
