import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/layout/PageHero';
import CtaBand from '@/components/layout/CtaBand';
import JsonLd from '@/components/ui/JsonLd';
import Photo from '@/components/ui/Photo';
import Icon from '@/components/ui/Icon';
import { getNav } from '@/lib/content';
import { fromParams } from '@/lib/dict';
import { fill } from '@/lib/i18n';
import { itemList, pageGraph, pageMeta } from '@/lib/seo';
import { sectionKeys } from '@/lib/site';
import { heroPhoto } from '@/lib/photos';

type Params = { lang: string; section: string };
export const dynamicParams = false;
export const generateStaticParams = () => sectionKeys.map((section) => ({ section }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, section, t } = await fromParams(params);
  const s = getNav(lang).find((x) => x.key === section);
  return s ? pageMeta({ lang, href: `/${s.key}/`, ...t.seo[s.key], photo: heroPhoto(t, slugOf(s.links[0].href)) }) : {};
}

const slugOf = (href: string) => href.split('/').filter(Boolean).pop()!;

export default async function SectionPage({ params }: { params: Promise<Params> }) {
  const { lang, section, t } = await fromParams(params);
  const s = getNav(lang).find((n) => n.key === section);
  if (!s) notFound();
  const cover = heroPhoto(t, slugOf(s.links[0].href));

  return (
    <>
      <JsonLd graph={pageGraph({ lang, t, href: `/${s.key}/`, ...t.seo[s.key], photo: cover, type: 'CollectionPage', name: s.label, extra: { mainEntity: itemList(s.links) } })} />
      <PageHero lang={lang} t={t} title={s.label} eyebrow={fill(t.page.pages, { n: s.links.length })} lede={s.intro} photo={cover} />
      <section className="section">
        <div className="wrap">
          <ul className="cards">
            {s.links.map((l, i) => {
              const photo = heroPhoto(t, slugOf(l.href));
              return (
                <li key={l.href} data-reveal={String((i % 3) + 1)}>
                  <Link href={l.href} className="tcard card">
                    <div className="tcard__media">
                      {photo?.src ? <Photo {...photo} /> : <div className="photo" />}
                      <span className="chip tcard__chip">{String(i + 1).padStart(2, '0')} / {String(s.links.length).padStart(2, '0')}</span>
                    </div>
                    <div className="tcard__body">
                      <span className="tcard__kind">{s.label}</span>
                      <h2 className="tcard__title">{l.label}</h2>
                      <p>{l.blurb}</p>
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
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
