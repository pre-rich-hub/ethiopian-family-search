import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Rich from '@/components/ui/Rich';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';
import { site } from '@/lib/site';
import { srcSetFor } from '@/lib/photos';

type Props = { lang: Lang; t: Dict; photo?: string; closing?: Dict['home']['closing'] };

/** Closing invitation: a rounded photo card, shown at the end of most pages. The homepage passes its own text in `closing`. */
export default function CtaBand({ lang, t, photo = '/photos/ethiopian-family-search-3.jpg', closing }: Props) {
  return (
    <section className="cta">
      <div className="wrap">
        <div className="cta__card" data-reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="cta__bg" src={photo} srcSet={srcSetFor(photo)} sizes="(min-width: 1320px) 1320px, 100vw" alt="" loading="lazy" decoding="async" />
          <div className="cta__inner">
            <p className="eyebrow eyebrow--light">{t.cta.eyebrow}</p>
            <h2><Rich text={closing?.title ?? t.cta.title} /></h2>
            <p className="cta__text">{closing?.text ?? t.cta.text}</p>
            <div className="actions cta__actions">
              <Link className="btn btn--amber" href={loc(lang, '/how-it-works/start-a-search/#request')}>
                {closing?.start ?? t.common.requestReview} <Icon name="up-right" />
              </Link>
              {closing ? (
                <Link className="btn btn--glass" href={loc(lang, '/contact/')}>{closing.contact}</Link>
              ) : (
                <a className="btn btn--glass" href={site.whatsapp}>
                  <Icon name="whatsapp" /> {t.common.whatsappMessage}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
