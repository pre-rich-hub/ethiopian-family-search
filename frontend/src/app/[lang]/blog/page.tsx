import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/layout/PageHero';
import CtaBand from '@/components/layout/CtaBand';
import JsonLd from '@/components/ui/JsonLd';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import Rich from '@/components/ui/Rich';
import { fromParams } from '@/lib/dict';
import { loc } from '@/lib/i18n';
import { itemList, pageGraph, pageMeta } from '@/lib/seo';
import { formatDate, getPosts } from '@/lib/content';
import { heroPhoto } from '@/lib/photos';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = await fromParams(params);
  return pageMeta({ lang, href: '/blog/', ...t.seo.blog });
}

// Names are in messages/<language>.json, in the same order.
const starters = ['/how-it-works/the-search-process/', '/how-it-works/what-to-expect/', '/our-standards/faq/', '/about/our-journey/'];

export default async function BlogPage({ params }: Props) {
  const { lang, t } = await fromParams(params);
  const b = t.blog;
  const posts = getPosts(lang);
  return (
    <>
      <JsonLd
        graph={pageGraph({
          lang, t, href: '/blog/', ...t.seo.blog, type: 'CollectionPage', name: t.header.blog,
          extra: { mainEntity: itemList(posts.map((p) => ({ href: loc(lang, `/blog/${p.slug}/`), label: p.title }))) },
        })}
      />
      <PageHero
        lang={lang}
        t={t}
        title={b.title}
        eyebrow={t.header.blog}
        lede={b.lede}
        photo={{ label: t.photos['privacy-and-confidentiality'].label, src: '/photos/img-8449.jpg', alt: '' }}
      />
      <section className="section">
        <div className="wrap">
          {posts.length ? (
            <ul className="cards">
              {posts.map((p, i) => {
                const photo = p.photo ? heroPhoto(t, p.photo) : undefined;
                return (
                  <li key={p.slug} data-reveal={String((i % 3) + 1)}>
                    <Link href={loc(lang, `/blog/${p.slug}/`)} className="tcard card">
                      <div className="tcard__media">{photo?.src ? <Photo {...photo} /> : <div className="photo" />}</div>
                      <div className="tcard__body">
                        <time className="tcard__kind" dateTime={p.date.toISOString()}>{formatDate(p.date, lang)}</time>
                        <h2 className="tcard__title">{p.title}</h2>
                        <p>{p.excerpt}</p>
                        <div className="tcard__foot">
                          <span />
                          <span className="more">{t.page.readMore} <i><Icon name="arrow" /></i></span>
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="empty">
              <p className="eyebrow eyebrow--center">{b.soon}</p>
              <h2><Rich text={b.emptyTitle} /></h2>
              <p>{b.emptyText}</p>
              <ul>
                {starters.map((href, i) => (
                  <li key={href}>
                    <Link href={loc(lang, href)}>
                      <span>{b.starters[i]}</span>
                      <Icon name="arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
