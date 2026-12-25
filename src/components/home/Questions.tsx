import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Rich from '@/components/ui/Rich';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';

/** The questions many adoptees ask. */
export default function Questions({ lang, t }: { lang: Lang; t: Dict }) {
  const h = t.home;
  const to = (href: string) => loc(lang, href);

  return (
    <section className="section questions">
      <div className="wrap questions__grid">
        <div className="questions__intro">
          <p className="eyebrow" data-reveal>{h.questions.eyebrow}</p>
          <h2 data-reveal="2"><Rich text={h.questions.title} /></h2>
          <p className="lead" data-reveal="2">{h.questions.text}</p>
          <p data-reveal="3">{h.questions.note}</p>
          <div className="actions" data-reveal="3">
            <Link className="btn btn--amber" href={to('/how-it-works/start-a-search/#request')}>{h.questions.cta} <Icon name="arrow" /></Link>
          </div>
        </div>
        <ul className="questions__list">
          {h.questions.list.map((q) => <li key={q} data-reveal>{q}</li>)}
        </ul>
      </div>
    </section>
  );
}
