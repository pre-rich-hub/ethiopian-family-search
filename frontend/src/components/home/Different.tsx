import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import Rich from '@/components/ui/Rich';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';

/** Every search is different. */
export default function Different({ lang, t }: { lang: Lang; t: Dict }) {
  const h = t.home;
  const to = (href: string) => loc(lang, href);

  return (
    <section className="section different">
      <div className="wrap different__grid">
        <Photo src="/photos/img-2150.jpg" alt={t.photos['our-journey'].alt} label="" className="different__photo" sizes="(min-width: 1000px) 50vw, (max-width: 700px) 55vw, 100vw" />
        <div>
          <p className="eyebrow" data-reveal>{h.different.eyebrow}</p>
          <h2 data-reveal="2"><Rich text={h.different.title} /></h2>
          <p className="lead" data-reveal="2">{h.different.lead}</p>
          <p data-reveal="3">{h.different.text}</p>
          <Link className="text-link" href={to('/how-it-works/what-to-expect/')} data-reveal="3">{h.different.link} <Icon name="arrow" /></Link>
        </div>
      </div>
    </section>
  );
}
