import Link from 'next/link';
import Testimonials from './Testimonials';
import Icon from '@/components/ui/Icon';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';

/** Testimonials. */
export default function Words({ lang, t }: { lang: Lang; t: Dict }) {
  const h = t.home;
  const to = (href: string) => loc(lang, href);

  return (
    <section className="section section--paper words">
      <div className="wrap words__grid">
        <div className="words__intro">
          <p className="eyebrow" data-reveal>{h.wordsEyebrow}</p>
          <p className="words__big" data-reveal="2">{h.wordsTitle}</p>
          <div className="words__stars" aria-hidden="true" data-reveal="2">★★★★★</div>
          <p data-reveal="3">{h.wordsText}</p>
          <Link className="text-link" href={to('/testimonials/')} data-reveal="4">{h.wordsAll} <Icon name="arrow" /></Link>
        </div>
        <div data-reveal="2"><Testimonials quotes={t.testimonials} prev={h.wordsPrev} next={h.wordsNext} /></div>
      </div>
    </section>
  );
}
