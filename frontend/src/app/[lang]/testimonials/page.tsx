import type { Metadata } from 'next';
import PageHero from '@/components/layout/PageHero';
import CtaBand from '@/components/layout/CtaBand';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import { fromParams } from '@/lib/dict';
import { loc } from '@/lib/i18n';
import { pageGraph, pageMeta } from '@/lib/seo';
import { initial } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = await fromParams(params);
  return pageMeta({ lang, href: '/testimonials/', ...t.seo.testimonials });
}

export default async function TestimonialsPage({ params }: Props) {
  const { lang, t: d } = await fromParams(params);
  const p = d.testimonialsPage;
  return (
    <>
      <JsonLd graph={pageGraph({ lang, t: d, href: '/testimonials/', ...d.seo.testimonials, name: d.header.testimonials, crumbs: [{ href: loc(lang, '/about/'), label: d.sections.about.label }] })} />
      <PageHero
        lang={lang}
        t={d}
        title={p.title}
        eyebrow={d.header.testimonials}
        lede={`${p.lede} ${p.translated}`.trim()}
        crumbs={[{ href: loc(lang, '/about/'), label: d.sections.about.label }]}
        photo={{ label: d.home.slides[0].caption, src: '/photos/ethiopian-family-search-3.jpg', alt: '' }}
        size="short"
      />
      <section className="section">
        <div className="wrap quotes">
          {d.testimonials.map((t, i) => (
            <figure key={i} className={`quote card${i === 0 ? ' quote--lead' : ''}`} lang={'lang' in t ? t.lang : undefined} data-reveal={String((i % 3) + 1)}>
              <span className="quote__stars" aria-hidden="true">★★★★★</span>
              <blockquote><p>{t.quote}</p></blockquote>
              <figcaption>
                <span className="review__avatar" aria-hidden="true">{initial(t.name)}</span>
                <span><strong>{t.name}</strong><small>{t.country}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="section section--sand share">
        <div className="wrap share__inner">
          <p className="eyebrow eyebrow--center">{p.shareEyebrow}</p>
          <h2><Rich text={p.shareTitle} /></h2>
          <p>
            <Rich text={p.shareText} links={{ contact: loc(lang, '/contact/') }} />
          </p>
        </div>
      </section>
      <CtaBand lang={lang} t={d} />
    </>
  );
}
