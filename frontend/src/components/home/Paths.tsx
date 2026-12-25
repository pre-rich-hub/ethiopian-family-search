import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import Rich from '@/components/ui/Rich';
import type { Dict } from '@/lib/dict';
import { loc, type Lang } from '@/lib/i18n';

const paths = [
  { href: '/for-families/adoptees/', src: '/photos/heritage-trip.jpg' },
  { href: '/for-families/adoptive-families/', src: '/photos/adoptee-heritage-trips-3.jpg', position: '53% 50%' },
  { href: '/for-families/biological-families/', src: '/photos/birth-family-search-4.jpg', position: '30% 50%' },
];

/** Three paths. */
export default function Paths({ lang, t }: { lang: Lang; t: Dict }) {
  const h = t.home;
  const to = (href: string) => loc(lang, href);

  return (
    <section className="section paths" id="paths">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow" data-reveal>{h.pathsEyebrow}</p>
            <h2 data-reveal="2"><Rich text={h.pathsTitle} /></h2>
          </div>
          <p data-reveal="3">{h.pathsText}</p>
        </div>
        <ul className="paths__list">
          {paths.map((p, i) => (
            <li key={p.href} data-reveal={String(i + 1)}>
              <Link href={to(p.href)} className="pcard">
                <Photo label="" src={p.src} position={p.position} alt={h.paths[i].alt} className="pcard__photo" />
                <div className="pcard__body">
                  <span className="pcard__tag">0{i + 1} · {h.paths[i].tag}</span>
                  <h3>{h.paths[i].who}</h3>
                  <p>{h.paths[i].text}</p>
                  <span className="text-link">{h.discover} <Icon name="arrow" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
