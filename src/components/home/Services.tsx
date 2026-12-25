import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import Rich from '@/components/ui/Rich';
import { getNav } from '@/lib/content';
import type { Dict } from '@/lib/dict';
import { fill, loc, type Lang } from '@/lib/i18n';
import { heroPhoto } from '@/lib/photos';

/** Services as cards. */
export default function Services({ lang, t }: { lang: Lang; t: Dict }) {
  const h = t.home;
  const to = (href: string) => loc(lang, href);
  const services = getNav(lang).find((s) => s.key === 'services')!.links;

  return (
    <section className="section section--sand services">
      <div className="wrap">
        <div className="section-head section-head--center">
          <p className="eyebrow" data-reveal>{h.servicesEyebrow}</p>
          <h2 data-reveal="2"><Rich text={h.servicesTitle} /></h2>
          <p data-reveal="3">{t.sections.services.intro}</p>
          <div data-reveal="3"><Link className="btn btn--outline btn--sm" href={to('/services/')}>{h.viewServices} <Icon name="up-right" /></Link></div>
        </div>
        <ul className="cards">
          {services.map((s, i) => {
            const photo = heroPhoto(t, s.href.split('/').filter(Boolean).pop()!);
            return (
              <li key={s.href} data-reveal={String((i % 3) + 1)}>
                <Link href={s.href} className="tcard card">
                  <div className="tcard__media">
                    {photo?.src && <Photo {...photo} />}
                    <span className="chip tcard__chip"><Icon name="compass" /> {fill(h.service, { n: i + 1 })}</span>
                  </div>
                  <div className="tcard__body">
                    <span className="tcard__kind">{h.ourServices}</span>
                    <h3>{s.label}</h3>
                    <p>{s.blurb}</p>
                    <div className="tcard__foot">
                      <span className="tcard__note">{t.page.railTitle}</span>
                      <span className="more">{h.explore} <i><Icon name="arrow" /></i></span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
          <li data-reveal="3">
            <div className="tcard tcard--dark">
              <span className="badge-icon"><Icon name="compass" /></span>
              <h3>{h.unsureTitle}</h3>
              <p>{h.unsureText}</p>
              <div className="actions">
                <Link className="btn btn--amber" href={to('/how-it-works/start-a-search/#request')}>{h.askReview}</Link>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
