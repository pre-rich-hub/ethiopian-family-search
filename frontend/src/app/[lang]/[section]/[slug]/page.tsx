import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/layout/PageHero';
import CtaBand from '@/components/layout/CtaBand';
import Stats from '@/components/ui/Stats';
import SearchForm from '@/components/forms/SearchForm';
import Icon from '@/components/ui/Icon';
import Rich from '@/components/ui/Rich';
import Toc from '@/components/article/Toc';
import FaqFilter from '@/components/article/FaqFilter';
import CommonQuestions from '@/components/article/CommonQuestions';
import HeritageGallery from '@/components/article/HeritageGallery';
import JsonLd from '@/components/ui/JsonLd';
import { getFaq, getNav, getPage, getPages, headingsOf, renderMarkdown } from '@/lib/content';
import { site } from '@/lib/site';
import { heroPhoto } from '@/lib/photos';
import { fromParams } from '@/lib/dict';
import { fill, loc } from '@/lib/i18n';
import { faqEntity, founderId, pageGraph, pageMeta, serviceNode } from '@/lib/seo';

type Params = { lang: string; section: string; slug: string };
export const dynamicParams = false;

export function generateStaticParams() {
  return getPages('en').map((p) => ({ section: p.section, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, section, slug, t } = await fromParams(params);
  const page = getPage(lang, section, slug);
  if (!page) return {};
  return pageMeta({ lang, href: `/${section}/${slug}/`, title: page.seoTitle ?? page.title, description: page.description, photo: heroPhoto(t, slug) });
}

// schema.org type of pages that have a more exact one than WebPage.
const types: Record<string, string> = { faq: 'FAQPage', 'who-we-are': 'AboutPage', 'about-the-founder': 'ProfilePage' };
const variants: Record<string, string> = { 'the-search-process': 'prose--steps', 'our-journey': 'prose--timeline' };

export default async function ContentPage({ params }: { params: Promise<Params> }) {
  const { lang, section: sectionKey, slug, t } = await fromParams(params);
  const page = getPage(lang, sectionKey, slug);
  if (!page) notFound();

  const section = getNav(lang).find((s) => s.key === page.section)!;
  const idx = section.links.findIndex((l) => l.href === page.href);
  const prev = section.links[idx - 1];
  const next = section.links[idx + 1];
  const html = renderMarkdown(page.body, lang);
  const headings = headingsOf(page.body);
  const isFaq = slug === 'faq';
  const isStart = slug === 'start-a-search';
  const href = `/${page.section}/${slug}/`;
  const isService = page.section === 'services';

  return (
    <>
      <JsonLd
        graph={[
          ...pageGraph({
            lang, t, href, title: page.seoTitle ?? page.title, description: page.description, photo: heroPhoto(t, slug), type: types[slug], name: page.nav,
            crumbs: [{ href: section.href, label: section.label }],
            extra: isFaq ? { mainEntity: faqEntity(getFaq(lang)) } : slug === 'about-the-founder' ? { mainEntity: founderId } : isService ? { mainEntity: { '@id': `${site.url}${loc(lang, href)}#service` } } : undefined,
          }),
          ...(isService ? [serviceNode(lang, href, page.title, page.description)] : []),
        ]}
      />
      <PageHero
        lang={lang}
        t={t}
        title={page.title}
        eyebrow={section.label}
        kicker={page.kicker}
        lede={page.lede}
        crumbs={[{ href: section.href, label: section.label }]}
        photo={heroPhoto(t, slug)}
      >
        {isStart && (
          <a className="btn btn--amber" href="#request">
            {t.page.toForm} <Icon name="down" />
          </a>
        )}
      </PageHero>

      {page.stats && (
        <section className="section statsband">
          <div className="wrap">
            <h2 className="visually-hidden">{t.page.impactGlance}</h2>
            <Stats stats={t.stats} />
          </div>
        </section>
      )}

      <div className="wrap layout">
        <aside className="side">
          <nav aria-label={fill(t.page.sectionPages, { section: section.label })} className="side__nav">
            <p className="side__title"><Link href={section.href}>{section.label}</Link></p>
            <ul>
              {section.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={l.href === page.href ? 'page' : undefined}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="article">
          {isFaq && <FaqFilter t={t.faq} contact={loc(lang, '/contact/')} />}
          <div className={`prose ${variants[slug] ?? ''}`} data-prose dangerouslySetInnerHTML={{ __html: html }} />

          <CommonQuestions slug={slug} lang={lang} t={t} />

          {page.signature && (
            <div className="signature">
              <p className="signature__name">Sisay Tilahun</p>
              <p>{t.page.founder}</p>
              <p>{fill(t.common.established, { date: t.common.founded })}</p>
            </div>
          )}

          <nav className="pager" aria-label={t.page.more}>
            {prev ? (
              <Link href={prev.href} className="pager__card">
                <span className="pager__dir"><Icon name="arrow-left" /> {t.page.previous}</span>
                <span className="pager__label">{prev.label}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={next.href} className="pager__card pager__card--next">
                <span className="pager__dir">{t.page.next} <Icon name="arrow" /></span>
                <span className="pager__label">{next.label}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="rail">
          <Toc items={isFaq ? [] : headings} title={t.page.onThisPage} />
          <div className="rail__card">
            <p className="rail__title">{t.page.railTitle}</p>
            <p>{t.page.railText}</p>
            <Link className="btn btn--amber btn--sm" href={loc(lang, '/how-it-works/start-a-search/#request')}>{t.common.startSearch}</Link>
            <a href={site.whatsapp}><Icon name="whatsapp" /> WhatsApp</a>
            <a href={`mailto:${site.email}`}><Icon name="mail" /> {t.common.email}</a>
          </div>
        </aside>
      </div>

      {slug === 'heritage-trips' && <HeritageGallery t={t.heritageGallery} />}

      {isStart && (
        <section className="section section--sand request" id="request">
          <div className="wrap request__inner">
            <div className="request__intro">
              <p className="eyebrow">{t.page.requestEyebrow}</p>
              <h2><Rich text={t.page.requestTitle} /></h2>
              <p>{t.page.requestText}</p>
              <ul className="ticks">
                {t.page.ticks.map((x) => <li key={x}><Icon name="check" /> {x}</li>)}
              </ul>
              <p className="request__alt">
                <Rich text={fill(t.page.requestAlt, { email: site.email })} links={{ whatsapp: site.whatsapp, mail: `mailto:${site.email}` }} />
              </p>
            </div>
            <SearchForm lang={lang} t={{ ...t.searchForm, badEmail: t.contactForm.badEmail }} common={t.common} />
          </div>
        </section>
      )}

      {!isStart && <CtaBand lang={lang} t={t} photo={heroPhoto(t, slug)?.src} />}
    </>
  );
}
